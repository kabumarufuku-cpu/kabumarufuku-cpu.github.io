(() => {
  const find = s => document.querySelector(s)
  const all = s => [...document.querySelectorAll(s)]
  // 画面に近づいた見本だけを読み込む。JS無効時は同じ画像がそのまま表示される。
  const mount = box => {
    const source=box.querySelector('noscript')
    if(!source)return
    const fragment=document.createElement('template')
    fragment.innerHTML=source.textContent
    fragment.content.querySelectorAll('img[data-full]').forEach(image=>{image.src=image.dataset.full})
    box.replaceChildren(fragment.content)
  }
  const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      mount(entry.target)
      observer.unobserve(entry.target)
    }
  },{rootMargin:'200px'}) : null
  all('.thumb .ph').forEach(box=>observer?observer.observe(box):mount(box))
  addEventListener('beforeprint',()=>all('.thumb .ph').forEach(mount))
  const menu = find('.menu')
  if (menu) {
    menu.hidden = false
    const set = open => {
      menu.setAttribute('aria-expanded', String(open))
      menu.textContent = open ? '閉じる' : 'メニュー'
      find('.hd').classList.toggle('expanded',open)
    }
    menu.onclick = () => set(menu.getAttribute('aria-expanded') !== 'true')
    find('#nav').onclick = () => set(false)
    addEventListener('keydown', e => { if (e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){set(false);menu.focus()} })
  }
  const contents = find('#contents')
  if (contents) {
    const titles = all('article h2')
    if(titles.length>1){
      const label=document.createElement('b')
      label.textContent='この記事の目次'
      contents.append(label)
      titles.forEach((title,i)=>{
        title.id='part-'+(i+1)
        const link=document.createElement('a')
        link.href='#'+title.id
        link.textContent=title.textContent
        contents.append(link)
      })
      contents.hidden=false
    }
  }
  if(!find('.showcase'))return
  const filters=all('[data-filter]')
  find('.filters').hidden=false
  function choose(kind){
    filters.forEach(f=>f.setAttribute('aria-pressed',String(f.dataset.filter===kind)))
    all('[data-kind]').forEach(group=>{
      const off=kind!=='all' && group.dataset.kind!==kind
      group.hidden=off
      find('#sample-'+group.dataset.kind).hidden=off
    })
  }
  filters.forEach(f=>f.onclick=()=>choose(f.dataset.filter))
  function reveal(hash){
    if (!['#sample','#sample-lp','#sample-hp','#flower-demo'].includes(hash)) return
    choose(hash==='#sample'?'all':hash==='#sample-lp'?'lp':'hp')
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a')
    if(a && a.pathname===location.pathname)reveal(a.hash)
  })
  addEventListener('hashchange',()=>reveal(location.hash))
  reveal(location.hash)
  const frames=[
    ['miseru-lp-coffee','hana-to-yohaku','珈琲室 ユゲノワ','花と余白'],
    ['/works/museum/5.webp','/works/museum/1.webp','美術館風デザイン・正面玄関','美術館風デザイン・絵画の回廊'],
    ['hp-restaurant','lp-cosme','炭火と季節料理 熾梨','水玻'],
    ['lp-cafe','miseru-lp-magazine','読書喫茶 栞庭','美容室 ルネト'],
    ['miseru-lp-bread','emo-hp','麦こまど焙房','夜便喫茶']
  ]
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  const toggle=find('#autoplay'), screens=all('.showcase img')
  let playing=!still.matches, current=0, serial=0, timer
  find('.playback').hidden=false
  function clock(){
    clearTimeout(timer)
    const video=find('.pair video')
    if(video){if(playing&&!document.hidden)video.play().catch(()=>{});else video.pause()}
    toggle.setAttribute('aria-label',playing?'自動再生を停止':'自動再生を開始')
    toggle.textContent=playing?'Ⅱ':'▶'
    if(playing&&!document.hidden)timer=setTimeout(()=>show(1),current===1?10300:7600)
  }
  async function show(dir){
    const token=++serial
    const next=(current+dir+frames.length)%frames.length
    const row=frames[next]
    const fresh=screens.map((_,i)=>{
      const img=new Image()
      img.src=row[i].startsWith('/')?row[i]:'/assets/screens/'+row[i]+(i?'-sp':'')+'.webp'
      return img
    })
    try {await Promise.all(fresh.map(i=>i.decode()))}catch{clock();return}
    if(token!==serial)return
    screens.forEach((img,i)=>{
      if(!still.matches){
        const old=img.cloneNode()
        old.alt=''
        old.className='outgoing'
        img.after(old)
        old.animate([{opacity:1},{opacity:0}],{duration:900,easing:'ease-in-out'}).finished.then(()=>old.remove())
      }
      img.src=fresh[i].src
      img.alt=row[2+i]+(i?'のスマートフォン表示':'のパソコン表示')
    })
    const pair=find('.showcase .pair')
    pair.querySelector('.museum-preview')?.remove()
    pair.querySelector('video')?.remove()
    if(row[0]==='/works/museum/5.webp'){
      const link=document.createElement('a')
      link.className='museum-preview'
      link.href='/works/museum/'
      link.innerHTML='<span>PALAIS LUMIÈRE</span><b>美術館風デザインを体験する</b>'
      if(!still.matches){
        const preview=document.createElement('video')
        preview.muted=true;preview.autoplay=true;preview.playsInline=true
        preview.src='/works/museum/preview.mp4?v=pov4'
        preview.title='美術館の廊下を歩くプレビュー'
        preview.tabIndex=-1
        preview.style.cssText='position:absolute;inset:0;border:0;width:100%;height:100%;object-fit:cover;pointer-events:none'
        pair.querySelector('.wide').append(preview)
      }
      pair.append(link)
    }
    current=next
    clock()
  }
  toggle.onclick=()=>{serial++;playing=!playing;clock()}
  find('#next').onclick=()=>show(1)
  find('#prev').onclick=()=>show(-1)
  still.onchange=()=>{if(still.matches){serial++;playing=false;clock()}}
  document.addEventListener('visibilitychange',clock)
  clock()
})()
