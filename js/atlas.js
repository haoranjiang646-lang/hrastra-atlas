(() => {
  'use strict'
  const $=selector=>document.querySelector(selector)
  const nav=$('#portals'), map=$('#map'), canvas=$('#flight'), folio=$('#folio')
  const directory=$('#index'), indexLinks=$('#index nav'), sound=$('#sound')
  const {art, chart, chime}=window.Illuminate
  const {draw,clear}=window.AtlasFlight
  const systemMotion=matchMedia('(prefers-reduced-motion: reduce)')
  const localHost=location.protocol==='http:' && ['127.0.0.1','localhost'].includes(location.hostname)
  const links=new Map(), nodes=new Map(), prefetched=new Set()
  const read=k=>{try{return localStorage.getItem('hrastra.'+k)==='on'}catch{return false}}
  const save=(k,v)=>{try{localStorage.setItem('hrastra.'+k,v?'on':'off')}catch{}}
  let quiet=read('quiet'), audio=read('audio'), active='', trip=null, request=0
  let keyNav=false, suppressWake='', lastX=NaN, lastY=NaN
  const limited=()=>quiet||systemMotion.matches||!canvas.getContext('2d')
  const rect=el=>el.getBoundingClientRect()
  function options(){
    sound.setAttribute('aria-pressed',audio)
    sound.querySelector('span').textContent=audio?'音效开':'音效关'
    document.documentElement.classList.toggle('reduced',limited())
    $('#reduce').setAttribute('aria-pressed',limited())
    $('#reduce').textContent=systemMotion.matches?'已遵循系统减少动态效果':'简化动效'
    $('#reduce').disabled=systemMotion.matches
  }
  options()
  sound.onclick=()=>{audio=!audio;options();save('audio',audio);if(audio)chime('music')}
  $('#reduce').onclick=()=>{quiet=!quiet;options();save('quiet',quiet)}
  systemMotion.addEventListener('change',options)
  $('#directory').onclick=()=>directory.showModal()
  $('#close').onclick=()=>directory.close()
  directory.onclick=e=>{if(e.target===directory)directory.close()}
  function warm(link){
    if(link.id==='thought')window.AtlasFlight?.prime?.('thought')
    if(link.id==='music' && !link.bridge)window.AtlasLake.prime()
    if(link.id==='cinema' && !link.bridge)window.AtlasCinema.prime()
    if(link.id==='games' && !link.bridge)window.AtlasGames?.prime()
    if((!link.local&&!link.bridge) || prefetched.has(link.id))return
    prefetched.add(link.id)
    const el=document.createElement('link')
    el.rel=link.local?'prefetch':'preconnect';el.href=link.href
    if(link.local)el.as='document'
    document.head.append(el)
  }
  function wake(a){
    if(trip||active)return
    for(const p of nodes.values())if(p!==a)leave(p)
    a.classList.add('awake')
    warm(links.get(a.dataset.id))
  }
  function leave(a){if(!a.classList.contains('flying'))a.classList.remove('awake')}
  function sleepAll(){for(const p of nodes.values())leave(p)}
  addEventListener('keydown',e=>{
    if(['Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))keyNav=true
  },true)
  addEventListener('pointerdown',e=>{
    keyNav=false
    if(e.pointerType!=='touch'){
      lastX=e.clientX;lastY=e.clientY
      const over=e.target?.closest?.('.portal')
      for(const p of nodes.values())if(p!==over)leave(p)
    }
  },true)
  document.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return
    keyNav=false;lastX=e.clientX;lastY=e.clientY
    if(trip||active)return
    const over=e.target?.closest?.('.portal')
    if(suppressWake && over?.dataset.id!==suppressWake)suppressWake=''
    for(const p of nodes.values()){
      if(p!==over && p.classList.contains('awake')){
        if(document.activeElement===p)p.blur()
        leave(p)
      }
    }
  },{passive:true})
  document.documentElement.addEventListener('pointerleave',()=>{suppressWake='';sleepAll()})
  addEventListener('blur',()=>{suppressWake='';sleepAll()})
  document.addEventListener('visibilitychange',()=>{if(document.hidden){suppressWake='';sleepAll()}})
  addEventListener('pointerup',e=>{
    if(e.pointerType==='touch'||trip||active)return
    const over=e.target?.closest?.('.portal')
    for(const p of nodes.values())if(p!==over && !p.matches(':hover'))leave(p)
  })
  function addEntry(spec){
    const link={...spec}
    if(link.localExhibit && localHost && link.href==='https://void.hrastra.cc/'){
      link.href='/void/';link.local=true
    }
    const subPreview=link.bridge&&location.hostname==='localhost'&&new URL(link.href,location.href).hostname.endsWith('.localhost')
    if(link.href!=='#/'+link.id && !link.local && !subPreview && new URL(link.href,location.href).origin!==location.origin && new URL(link.href,location.href).protocol!=='https:') throw Error('Invalid atlas URL')
    links.set(link.id,link)
    const a=document.createElement('a'), item=document.createElement('a')
    a.className='portal'
    a.draggable=false
    a.ondragstart=e=>e.preventDefault()
    for(const target of [a,item]){
      target.href=link.href;target.dataset.id=link.id
      target.setAttribute('aria-label',link.name+' · '+link.motif)
      target.addEventListener('click',activate)
    }
    const tag=document.createElement('span'),title=document.createElement('strong'),sub=document.createElement('small')
    tag.className='tag';title.textContent=link.name;sub.textContent=link.latin;sub.lang='la'
    tag.append(title,sub);a.append(art(link.id),tag)
    a.onpointerenter=e=>{
      if(e.pointerType==='touch')return
      if(suppressWake===a.dataset.id)return
      wake(a)
    }
    a.onpointerleave=e=>{
      if(e.pointerType==='touch')return
      if(suppressWake===a.dataset.id)suppressWake=''
      if(document.activeElement===a && !keyNav)a.blur()
      leave(a)
    }
    a.onpointerdown=()=>{keyNav=false;suppressWake='';wake(a)}
    a.onpointercancel=()=>leave(a)
    a.onfocus=()=>{if(keyNav && a.matches(':focus-visible'))wake(a)}
    a.onblur=()=>leave(a)
    const text=document.createElement('em')
    text.textContent=link.latin;item.append(link.name,text)
    item.onfocus=()=>warm(link);item.onpointerenter=()=>warm(link)
    indexLinks.append(item);nav.append(a);nodes.set(link.id,a)
  }
  window.ATLAS_LINKS.forEach(addEntry)
  const route=()=>{
    const id=location.hash.slice(2)
    return location.hash.startsWith('#/') && links.has(id) && links.get(id).href==='#/'+id?id:''
  }
  function show(id){
    if(active==='thought'&&id!=='thought')$('#atlas-painting')?.remove()
    if(active==='cinema' && id!=='cinema')window.AtlasCinema.remove()
    if(active==='music' && id!=='music')window.AtlasLake.remove()
    if(active==='games' && id!=='games')window.AtlasGames?.remove()
    active=id
    map.hidden=!!id;folio.hidden=!id
    if(id){
      const link=links.get(id)
      folio.dataset.id=id
      if(id==='cinema')window.AtlasCinema.mount(folio,{quiet:limited(),audio})
      else if(id==='music')window.AtlasLake.mount(folio,{quiet:limited()})
      else if(id==='games')window.AtlasGames?.mount(folio,{quiet:limited()})
      else if(id==='thought'){
        if(!$('#atlas-painting')){
          const frame=document.createElement('iframe')
          frame.id='atlas-painting';frame.title='画中世界';frame.allow='autoplay'
          if(window.ATLAS_FLOW)frame.srcdoc=window.ATLAS_FLOW
          else frame.src=location.protocol==='file:'?'painting/flow/dist/index.html':'/painting/'
          frame.onload=()=>{
            try{
              const doc=frame.contentDocument
              if(trip&&!trip.reverse&&trip.id==='thought')doc?.body?.classList.add('atlas-entering')
              if(limited()&&doc?.querySelector('#motion[aria-pressed=true]'))doc.querySelector('#motion').click()
              doc?.addEventListener('keydown',e=>{
                if(e.key==='Escape'&&!doc.querySelector('dialog[open]')&&!doc.body.classList.contains('hide'))back()
              },true)
            }catch{}
          }
          folio.append(frame)
        }
      }else $('.plate').replaceChildren(art(id,true))
      $('#folio-title').textContent=link.name
      $('#folio-name').textContent=link.motif
      $('#folio-latin').textContent=link.latin
      $('#folio-note').textContent=link.line
      document.title=link.name+' · HRASTRA'
    }else{
      document.title='HRASTRA · 星图';chart()
    }
  }
  function restoreCenter(id){
    // Measure without changing focus while the destination is visible.
    const hidden=map.hidden
    if(hidden){map.style.visibility='hidden';map.hidden=false}
    map.style.transform=''
    const r=rect(nodes.get(id))
    map.hidden=hidden;map.style.visibility=''
    return {x:r.left+r.width/2,y:r.top+r.height/2,d:r.width}
  }
  function paint(t){
    if(!active && t.id==='cinema'){
      const dev=nodes.get('cinema')
      const k=Math.max(0,Math.min(1,(t.p-.04)/.61))
      const z=1+1.8*k*k
      const dx=(innerWidth*.5-t.x)*k,dy=(innerHeight*.5-t.y)*k
      map.style.transform='translate('+(t.x*(1-z)+dx)+'px,'+(t.y*(1-z)+dy)+'px) scale('+z+')'
      dev.style.setProperty('--press',1+.34*k)
      const lens=rect(dev.querySelector('.projector-lens'))
      draw(canvas,t.id,t.p,lens.left+lens.width/2,lens.top+lens.height/2,t.reverse)
      return
    }else if(!active && t.id==='thought'){
      const k=Math.max(0,Math.min(1,(t.p-.01)/.28))
      const zoom=1+.34*k*k
      const dx=(innerWidth/2-t.x)*k*k*.38,dy=(innerHeight/2-t.y)*k*k*.38
      map.style.transform='translate('+(t.x*(1-zoom)+dx)+'px,'+(t.y*(1-zoom)+dy)+'px) scale('+zoom+')'
      const portal=nodes.get(t.id)
      portal.style.setProperty('--press',1+.22*k*k)
      portal.style.opacity=Math.max(0,1-Math.max(0,(t.p-.03)/.065))
    }else if(!active){
      const k=Math.max(0,Math.min(1,(t.p-.06)/.6))
      const zoom=1+1.8*k*k
      // Keep the paper at least as wide as the viewport during the camera pan.
      const dx=(innerWidth/2-t.x)*k*k,dy=(innerHeight/2-t.y)*k*k
      map.style.transform='translate('+(t.x*(1-zoom)+dx)+'px,'+(t.y*(1-zoom)+dy)+'px) scale('+zoom+')'
      nodes.get(t.id).style.setProperty('--press',1+.85*k*k)
    }
    draw(canvas,t.id,t.p,t.x,t.y,t.reverse)
  }
  function clean(){
    cancelAnimationFrame(request);trip?.stopSound?.();trip=null
    try{$('#atlas-painting')?.contentDocument?.body?.classList.remove('atlas-entering')}catch{}
    canvas.style.backgroundColor=''
    map.style.transform='';document.body.classList.remove('travelling')
    if(canvas.getContext('2d'))clear(canvas)
    for(const a of nodes.values()){
      a.classList.remove('awake','flying')
      a.style.removeProperty('--press')
      a.style.removeProperty('opacity')
    }
    map.inert=folio.inert=false
  }
  function settle(id,origin){
    clean()
    show(id)
    if(id)((id==='music'||id==='cinema'||id==='games'?$('.back'):$('#folio-title'))).focus({preventScroll:true})
    else if(origin){
      const a=nodes.get(origin)
      const r=rect(a)
      const parked=a.matches(':hover')||(Number.isFinite(lastX)&&lastX>=r.left-24&&lastX<=r.right+24&&lastY>=r.top-24&&lastY<=r.bottom+80)
      suppressWake=parked?origin:''
      if(keyNav){a.focus({preventScroll:true});leave(a)}
      else if(document.activeElement && document.activeElement!==document.body){
        document.activeElement.blur?.()
      }
    }
    $('#status').textContent=document.title
  }
  function depart(link){
    history.replaceState({...history.state,atlasLeaving:link.id},'',location.href)
    location.assign(link.href+(link.bridge?(audio&&link.id==='cinema'?'#atlas-sound':'#atlas-in'):''))
    // Recover if an extension or the visitor cancels the navigation.
    const pending=trip
    setTimeout(()=>{
      if(trip===pending && !document.hidden){
        history.replaceState({atlasHome:true},'',location.href)
        settle('',link.id)
      }
    },3800)
  }
  function tick(now){
    const t=trip
    if(!t)return
    const seam=.68
    if(!t.external && !t.reverse && t.id==='thought'){
      const holdP=.72, wakeStart=.78
      if(!t.held){
        const k=Math.max(0,(now-t.start)/t.duration)
        t.p=Math.min(seam,t.from+k)
        paint(t)
        if(t.p>=seam){
          if(!active)show(t.id)
          t.held=now;t.holdStart=now;t.p=holdP
        }
        request=requestAnimationFrame(tick);return
      }
      if(!t.dropping){
        let ready=false
        try{
          const doc=$('#atlas-painting')?.contentDocument
          const sea=doc?.querySelector('#sea')
          const fb=doc?.querySelector('#fallback')
          const hasWebgl=sea?.dataset.ready==='true'&&(Number(sea.dataset.landmarks||0)>=2||now-t.holdStart>950)
          ready=hasWebgl||(fb&&!fb.hidden)
        }catch{ready=true}
        const waited=now-t.holdStart
        if((ready && waited>=240) || waited>=1550){
          t.dropping=now
          try{
            const win=$('#atlas-painting')?.contentWindow
            win?.dispatchEvent(new CustomEvent('atlas-painting-dropin'))
          }catch{}
        }
        paint(t)
        request=requestAnimationFrame(tick);return
      }
      const wakeK=Math.min(1,(now-t.dropping)/420)
      t.p=wakeStart+(1-wakeStart)*wakeK
      paint(t)
      if(wakeK>=1)settle(t.id,t.id)
      else request=requestAnimationFrame(tick)
      return
    }
    const k=Math.max(0,(now-t.start)/t.duration)
    t.p=t.reverse?Math.max(0,t.from-k):Math.min(t.external ? seam : 1,t.from+k)
    if(t.external && t.p>=seam){
      paint(t);depart(links.get(t.id));return
    }
    if(t.reverse && active && t.p<=seam)show('')
    if(!t.reverse && !active && t.p>=seam)show(t.id)
    paint(t)
    if(t.p===(t.reverse?0:1))settle(t.reverse?'':t.id,t.id)
    else request=requestAnimationFrame(tick)
  }
  function fly(id,reverse=false,external=false,from=reverse?1:0){
    if(trip)clean()
    if(directory.open)directory.close()
    if(limited()){
      if(external){const dest=links.get(id);location.assign(dest.href+(dest.bridge?'#atlas-quiet':''));return}
      settle(reverse?'':id,id);return
    }
    const center=restoreCenter(id)
    if(id==='thought')window.AtlasFlight?.prime?.('thought')
    if(id==='music' && !external && !reverse)window.AtlasLake.prime()
    if(id==='cinema' && !external && !reverse)window.AtlasCinema.prime()
    if(id==='games' && !external && !reverse)window.AtlasGames?.prime()
    trip={id,reverse,external,...center,from,p:from,start:performance.now(),duration:reverse?(id==='thought'?1280:1040):(id==='cinema'?880:id==='music'?1510:id==='thought'?1880:1250)}
    if(!reverse&&id==='cinema'&&audio)trip.stopSound=window.AtlasCinema.motor(.66)
    nodes.get(id).classList.add('flying')
    map.inert=folio.inert=true
    document.body.classList.add('travelling')
    paint(trip)
    request=requestAnimationFrame(tick)
  }
  function activate(e){
    if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    if(trip)return
    const link=links.get(e.currentTarget.dataset.id)
    if(audio && (link.id!=='cinema'||limited()))chime(link.id)
    const external=!link.href.startsWith('#/')
    if(!external)history.pushState({atlasPage:link.id,viaMap:true},'',link.href)
    fly(link.id,false,external)
  }
  function sync(){
    const id=route()
    if(directory.open)directory.close()
    if(trip){
      if(trip.external)return
      if(trip.id===id&&!trip.reverse || !id&&trip.reverse)return
      if(!id||id===trip.id){fly(trip.id,!id,false,trip.p);return}
    }
    if(id===active)return
    if(!id&&active)fly(active,true)
    else if(id&&!active)fly(id)
    else settle(id)
  }
  function back(){
    if(trip){
      if(!trip.reverse && !trip.external)history.back()
      else if(!trip.reverse && trip.id==='cinema')settle('',trip.id)
      return
    }
    if(!active)return
    if(history.state?.viaMap)history.back()
    else{history.replaceState({atlasHome:true},'',location.pathname+location.search);sync()}
  }
  $('.back').onclick=back
  addEventListener('popstate',sync)
  addEventListener('hashchange',sync)
  addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!directory.open&&!document.querySelector('dialog[open]'))back()
  })
  const returnId=location.hash.match(/^#atlas-out-([a-z]+)$/)?.[1]
  if(nodes.has(returnId)){
    history.replaceState({atlasLeaving:returnId},'',location.pathname+location.search)
  }
  if(nodes.has(history.state?.atlasLeaving)&&!limited()){
    document.body.classList.add('travelling')
    const id=history.state.atlasLeaving
    draw(canvas,id, .68,undefined,undefined,true)
  }
  addEventListener('pageshow',()=>{
    const last=history.state?.atlasLeaving
    if(!nodes.has(last))return
    history.replaceState({atlasHome:true},'',location.href)
    clean();show('');fly(last,true,false,.68)
  })
  addEventListener('pagehide',()=>{if(trip){trip.stopSound?.();cancelAnimationFrame(request)}})
  addEventListener('resize',()=>{
    if(trip)Object.assign(trip,restoreCenter(trip.id))
    if(!active&&!trip)chart()
  })
  show(route())
})()
