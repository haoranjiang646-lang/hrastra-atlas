/* Six fixed film positions. A reel is a programme entry, never a network probe. */
;(()=>{
  'use strict'
  function mount(host,{screen,still,run}){
    const panel=document.createElement('div')
    panel.className='booth-program'
    panel.innerHTML=`
      <div id="reel-shelves" role="group" aria-label="胶卷架">
        <div class="reel-bank" role="group" aria-label="左侧胶卷"></div>
        <div class="reel-bank" role="group" aria-label="右侧胶卷"></div>
      </div>
      <div class="booth-keys">
        <button type="button" id="reel-toggle" aria-expanded="false" aria-controls="reel-shelves">胶卷架</button>
        <button type="button" id="reel-start" aria-label="开始播放 · 试映片头">试映片头</button>
      </div>
      <dialog id="reel-card" aria-labelledby="reel-title">
        <div class="reel-note">
          <button type="button" id="reel-dismiss" aria-label="合上片卡" autofocus>×</button>
          <div id="reel-number"></div>
          <h2 id="reel-title"></h2>
          <p id="reel-vacancy" hidden>空片位</p>
          <dl><dt>创作时间</dt><dd id="reel-date"></dd><dt>剧本梗概</dt><dd id="reel-story"></dd></dl>
          <button type="button" id="reel-play">开始播放</button>
        </div>
      </dialog>
      <div class="projection-frame" hidden>
        <div class="projection-status" role="status" hidden></div>
        <button type="button" id="reel-exit" aria-label="退出放映，返回影厅" title="返回影厅 (Esc)">‹ <span>返回影厅</span></button>
      </div>`
    host.append(panel)
    host.dataset.view='room'
    const get=q=>panel.querySelector(q)
    const card=get('#reel-card'), toggle=get('#reel-toggle'), shelves=get('#reel-shelves')
    const start=get('#reel-start'),play=get('#reel-play'),exit=get('#reel-exit')
    const frame=get('.projection-frame'),status=get('.projection-status')
    const banks=panel.querySelectorAll('.reel-bank')
    const controller=new AbortController(),{signal}=controller
    const mobile=matchMedia('(max-width: 960px), (max-height: 550px), (orientation:portrait)')
    let video=null,selected=null,focusTarget=null,timer
    let from=0, position=0, target=0, since=0
    function rack(open){
      panel.classList.toggle('rack-open',open)
      toggle.setAttribute('aria-expanded',String(open))
      shelves.inert=mobile.matches&&!open
    }
    rack(false)
    mobile.addEventListener('change',()=>rack(false),{signal})
    toggle.onclick=e=>{
      const open=!panel.classList.contains('rack-open')
      rack(open)
      if(open&&e.detail===0)shelves.querySelector('button')?.focus({preventScroll:true})
    }
    get('#reel-dismiss').onclick=()=>card.close()
    card.onclick=e=>{if(e.target===card)card.close()}
    for(const [i,item] of window.AtlasProgram.entries()){
      const slot=document.createElement('button')
      slot.type='button'
      slot.className='reel-slot'
      slot.dataset.slot=item.id
      slot.classList.toggle('has-print',!!item.src)
      slot.title='胶卷 '+item.id+' · '+(item.title||(item.src?'未命名':'空片位'))
      slot.setAttribute('aria-label',slot.title)
      slot.setAttribute('aria-haspopup','dialog')
      slot.innerHTML='<i aria-hidden="true"></i><span></span>'
      slot.lastElementChild.textContent=item.id
      slot.onclick=()=>{
        selected=item
        focusTarget=slot
        get('#reel-number').textContent='FILM  ·  '+item.id
        get('#reel-title').textContent=item.title||(item.src?'未命名':'空片位')
        get('#reel-vacancy').hidden=!!item.src||!item.title
        get('#reel-date').textContent=item.created||'—'
        get('#reel-story').textContent=item.synopsis||'—'
        play.hidden=!item.src
        card.showModal()
        card.scrollTop=0
      }
      banks[i<3?0:1].append(slot)
    }
    function reveal(){
      frame.classList.remove('dim-controls')
      clearTimeout(timer)
      if(video)timer=setTimeout(()=>frame.classList.add('dim-controls'),2400)
    }
    for(const type of ['pointermove','pointerdown','focusin','keydown'])frame.addEventListener(type,reveal,{signal})
    function unload(){
      clearTimeout(timer)
      if(video){
        video.onplaying=video.onerror=video.onwaiting=video.onpause=null
        video.pause()
        video.removeAttribute('src')
        video.load()
        video.remove()
        video=null
      }
      status.hidden=true
    }
    function message(text){
      status.textContent=text
      status.hidden=!text
    }
    function load(item){
      const v=video=document.createElement('video')
      v.controls=true
      v.playsInline=true
      v.setAttribute('aria-label',item.title||'胶卷 '+item.id)
      frame.prepend(v)
      message('正在装片…')
      v.onplaying=()=>message('')
      v.onwaiting=()=>message('缓冲中…')
      v.onpause=()=>message('')
      v.onerror=()=>message('这卷影片暂时无法播放')
      v.src=item.src
      // Keep the play call within the original user gesture, including on iOS.
      v.play().catch(()=>{
        if(video===v)message(v.error?'这卷影片暂时无法播放':'轻触播放器开始放映')
      })
    }
    function move(forward){
      since=performance.now()
      from=position
      target=Number(forward)
      shelves.inert=true
      start.inert=toggle.inert=true
      host.dataset.view=forward?'advancing':'returning'
      screen.inert=true
      frame.hidden=!video
      if(!video)frame.removeAttribute('style')
      run()
    }
    function begin(item){
      if(host.dataset.view!=='room')return
      if(card.open)card.close()
      if(!item)focusTarget=start
      else if(mobile.matches)focusTarget=toggle
      rack(false)
      if(item)load(item)
      move(true)
    }
    function leave(){
      if(!target)return
      unload()
      move(false)
    }
    play.onclick=()=>{if(selected?.src)begin(selected)}
    start.onclick=()=>begin(null)
    exit.onclick=leave
    function keys(e){
      if(e.key!=='Escape'||document.fullscreenElement||host.hidden)return
      if(e.repeat){e.stopImmediatePropagation();return}
      if(target)leave()
      else if(card.open)card.close()
      else if(panel.classList.contains('rack-open')){rack(false);toggle.focus()}
      else if(position===0)return
      e.preventDefault()
      e.stopImmediatePropagation()
    }
    window.addEventListener('keydown',keys,{capture:true,signal})
    window.addEventListener('pagehide',()=>video?.pause(),{signal})
    return {
      get moving(){return host.dataset.view==='advancing'||host.dataset.view==='returning'},
      get covered(){return !!video&&host.dataset.view==='playing'},
      align(x,y,w,h){
        if(!video)return
        if(!this.moving){frame.removeAttribute('style');return}
        frame.style.inset=y+'px '+(innerWidth-x-w)+'px '+(innerHeight-y-h)+'px '+x+'px'
      },
      advance(now){
        if(!this.moving)return position
        const length=(target?820:590)*Math.abs(target-from)
        const k=still()||length===0?1:Math.min(1,Math.max(0,(now-since)/length))
        position=from+(target-from)*k*k*(3-2*k)
        if(k===1){
          position=target
          host.dataset.view=target?'playing':'room'
          screen.inert=!!target
          frame.hidden=!target
          if(target){
            reveal()
            ;(video||exit).focus({preventScroll:true})
          }else{
            rack(false)
            toggle.inert=start.inert=false
            const el=mobile.matches&&focusTarget!==start?toggle:focusTarget===toggle?start:focusTarget
            el?.focus({preventScroll:true})
          }
        }
        return position
      },
      dispose(){
        controller.abort()
        unload()
        if(card.open)card.close()
        panel.remove()
        delete host.dataset.view
      }
    }
  }
  window.AtlasReels={mount}
})()
