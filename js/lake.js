/* HRASTRA · 月光湖畔. All geometry is expressed in CSS pixels. */
;(()=>{
  'use strict'
  const {min,max,sin,cos,pow,exp,PI,floor}=Math
  const mix=(a,b,t)=>a+(b-a)*t
  const clamp=t=>max(0,min(1,t))
  function smooth(a,b,t){const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
  const fract=x=>x-floor(x), rand=i=>fract(sin(i*538.83+9.735)*71234.59)
  const art={
    wide:{url:'assets/moonlake.webp',w:1672,h:941,keys:[552,502,928,505],foot:[765,664],moon:[1143,119],horizon:483},
    tall:{url:'assets/moonlake-tall.webp',w:910,h:1729,keys:[239,864,532,868],foot:[396,994],moon:[645,457],horizon:805}
  }
  const layout=()=>innerWidth/innerHeight<1.05?'tall':'wide'
  function prime(key=layout()){
    const a=art[key]
    if(a.promise)return a.promise
    const img=new Image()
    img.src=a.url
    a.promise=img.decode().then(()=>{a.im=img;return true},()=>{a.promise=null;return false})
    return a.promise
  }
  function glow(c,x,y,r,color,ys=1){
    c.save();c.translate(x,y);c.scale(1,ys)
    const g=c.createRadialGradient(0,0,0,0,0,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
    c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()
  }
  function arc(c,x,y,r,scale,alpha,phase=0){
    c.save()
    c.globalAlpha*=clamp(alpha)
    c.strokeStyle='#ffe6a4'
    c.lineWidth=.8
    c.beginPath()
    c.ellipse(x,y,r,r*scale,0,.27+phase,PI-.18+phase)
    c.stroke()
    c.beginPath()
    c.ellipse(x,y,r,r*scale,0,PI+.45+phase,PI*2-.6+phase)
    c.stroke()
    c.restore()
  }
  function dust(c,x,y,r,a){
    c.globalAlpha=clamp(a);c.fillStyle='#ffedb7'
    c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()
  }
  function view(w,h,key){
    const a=art[key],tall=key==='tall'
    const z=max(min(w,h*1.99)/a.w,h/a.h)
    const x=(w-a.w*z)/2,y=(h-a.h*z)*(tall?.48:.35)
    const mx=x+a.moon[0]*z,my=y+a.moon[1]*z
    const fx=x+a.foot[0]*z,fy=y+a.foot[1]*z
    const water=y+a.horizon*z
    const size=min(min(w,h)*.086,96)
    const primary=max(40,min(105,size*1.08+(tall?18:0)))
    const lampY=h*(tall?.797:h<520?.81:.84)
    const slots=[
      {x:w*.5,y:lampY,d:primary},
      {x:w*(tall?.194:.226),y:lampY-h*(tall?.078:.043),d:primary*.8},
      {x:w*(tall?.806:.79),y:lampY-h*(tall?.083:.068),d:primary*.75}
    ]
    return {w,h,key,a,tall,z,x,y,mx,my,fx,fy,water,slots}
  }
  function backdrop(c,g,t){
    const {w,h,x,y,z,a,water,mx,my}=g
    c.fillStyle='#061523';c.fillRect(0,0,w,h)
    if(a.im){
      const iw=z*a.w,ih=z*a.h
      c.drawImage(a.im,x,y,iw,ih)
      if(x>0){
        c.save();c.scale(-1,1)
        c.drawImage(a.im,-x,y,iw,ih)
        c.drawImage(a.im,-w+x-iw,y,iw,ih)
        c.restore()
        for(const side of [0,1]){
          const b=side?w:0,dx=(side?-1:1)*(x+w*.07)
          const edge=c.createLinearGradient(b,0,b+dx,0)
          edge.addColorStop(0,'#020e1ae6');edge.addColorStop(1,'#020e1a00')
          c.fillStyle=edge;c.fillRect(b,0,dx,h)
        }
      }
    }else{
      glow(c,mx,my,h*.18,'#ffe39ebb')
      c.fillStyle='#ffefbc';c.beginPath();c.arc(mx,my,h*.055,0,PI*2);c.fill()
      c.fillStyle='#113039';c.fillRect(0,water,w,h-water)
    }
    // The lake is sampled only below the feet. Each narrow horizontal glint
    // has its own depth, phase and speed. The piano and the mountain stay fixed.
    const base=g.fy+16*z
    if(a.im&&base<h){
      c.save();c.globalAlpha=.42
      for(let i=0;i<70;i++){
        const v=i/70,sc=pow(v,1.24)
        const yy=base+(h-base)*sc
        const hh=max(1,(h-base)*(.004+.011*v))
        const dx=(1+v*4.4)*(sin(178*sc-t*.92)+.43*cos(257*sc+t*1.26))
        const sy=(yy-y+(.25+v)*sin(55*sc+t*.84))/z
        c.drawImage(a.im,0,sy,a.w,hh/z,x+dx,yy,a.w*z,hh)
      }
      c.restore()
    }
    const shade=c.createLinearGradient(0,h*.68,0,h)
    shade.addColorStop(0,'#020f1a00');shade.addColorStop(.64,'#04131e3d');shade.addColorStop(1,'#010a14d9')
    c.fillStyle=shade;c.fillRect(0,h*.68,w,h*.32)
    c.save()
    for(let i=0;i<95;i++){
      const fx=rand(i),fy=rand(87+i)
      const yy=fy*water*.74
      const tw=sin(i+t*(.47+rand(148+i)))
      const alpha=pow(.5+.5*tw,4)
      if(i%9===0&&alpha>.45){
        c.globalAlpha=alpha*.5
        glow(c,w*fx,yy,6,'#ffda859a')
      }
      dust(c,w*fx,yy,.42+rand(i+6)*.88,alpha*.78)
    }
    for(let i=0;i<112;i++){
      const j=rand(i+534),v=rand(i+765)
      const xx=mx+(g.tall?.112:.043)*w+(.05+.09*j)*w*(v-.5)
      const yy=water+4+j*(h-water-8)
      c.globalAlpha=.51*pow(.5+.5*sin(i*421+t*(.92+v)),5)*(1-smooth(.7,1,j))
      c.fillStyle='#fff6cd'
      c.fillRect(xx+3*sin(i+t),yy,2+13*j,.58+1.3*j)
    }
    c.restore()
  }
  // Reconstruct the 88-key bed on its photographed trapezoid. White key
  // fronts descend into shadow. The black caps sit on a separate action.
  const black=n=>[1,3,6,8,10].includes(n%12)
  function keyboard(c,g,notes,t){
    if(!notes.length)return
    const {a,x,y,z}=g,[x1,y1,x2,y2]=a.keys
    const base=x+x1*z,top=y+y1*z,step=(x2-x1)*z/52
    const depth=max(2.4,8*z)
    const events=new Map(notes.map(n=>[n.midi,n.level]))
    c.save()
    c.translate(base,top);c.transform(1,(y2-y1)/(x2-x1),0,1,0,0)
    let count=0
    const caps=[]
    for(let n=21;n<=108;n++){
      const k=events.get(n)||0
      if(black(n)){caps.push([step*count,k]);continue}
      const xx=count++*step,dy=depth*.36*min(1,k*2.7)
      c.fillStyle='#26170d';c.fillRect(xx,0,step,depth*1.18)
      c.fillStyle=k>.08?'#99672c':'#c29e7e';c.fillRect(xx,depth*.46+dy,step*.93,depth*.55-dy*.74)
      c.fillStyle=k>.08?'#ffcf66':'#fff3d8';c.fillRect(xx+.2,0,step*.94,depth*.48+dy)
      if(k>.05)caps.push([xx+step*.5,k,true])
    }
    for(const [xx,k,white] of caps){
      if(white)continue
      c.fillStyle=k>.1?'#946129':'#1f1511';c.fillRect(xx-step*.31,-depth*.56,step*.65,depth*(.75+.22*k))
    }
    for(const [xx,k] of caps){
      if(k<.045)continue
      c.globalAlpha=min(1,1.65*k)
      glow(c,xx,depth*.12,step*4,'#ffb435ef',.63)
      glow(c,xx,depth*.16,step*1.3,'#ffffc3')
      const age=1-min(1,k*1.3)
      dust(c,xx+sin(xx+t)*age*8,-age*step*7,1.4,k)
    }
    c.restore()
  }
  function scenery(c,g,t,notes,active,mode,arrival,effects){
    const {w,h,tall,fx,fy,water}=g
    const energy=notes.reduce((q,n)=>max(q,n.level),0)
    if(mode===1||mode===2){
      c.fillStyle=mode===1?'#83bbfb22':'#fc93451c';c.fillRect(0,0,w,h)
    }
    c.save()
    const falling=mode===1
    for(let i=0;i<(falling?125:mode===2?58:22);i++){
      const seed=rand(203+i),p=rand(470+i)
      const xx=w*seed+sin(i+t*.22)*15
      const yy=falling?fract(p+.026*t*(.7+seed))*h:water+h*(.46*p-.08)+sin(i+t*.54)*7
      const a=.47+.43*cos(i+t*.64+seed)
      if(!falling&&i%3===0){c.globalAlpha=a;glow(c,xx,yy,7,'#ffac49a8')}
      dust(c,xx,yy,(falling?1.5:.93)*(.6+seed),a)
    }
    c.restore()
    const size=min(134,tall?w*.165:w*.073,h*.14)
    for(let i=0;i<2;i++){
      const s=i?-1:1,v=t*.045+i*1.45
      const xx=w*(i?.837:.145)+s*w*.045*sin(v)
      const yy=tall?fy+h*(i?.053:.023)+cos(v)*6:water+(h-water)*(i?.235:.31)+cos(v)*7
      const width=size*(i?.82:1)
      window.LakeFigures.swan(c,xx,yy,width,s,t+i*.73,i)
    }
    keyboard(c,g,notes,t)
    if(active){
      glow(c,fx,fy,h*(.052+.06*energy),'#ffc05160',.24)
      for(let i=0;i<4;i++){
        const a=fract(t*.32+i*.25)
        arc(c,fx,fy,16+min(w*.36,h*.51)*a,.16,(1-a)*(.21+energy*.2),sin(t*.25+i))
      }
    }
    for(const e of effects){
      const k=(t-e.t)/2
      if(k<0||k>1)continue
      for(let j=0;j<3;j++)arc(c,e.x,e.y,(1-(1-k)**2)*h*(.12+j*.026),.22,.55*(1-k),j)
    }
    if(arrival){
      const {lamp:l,k}=arrival
      const at=a=>{
        const m=sin(PI*a)
        return [mix(l.x,fx,a)+(l.x<=fx?1:-1)*h*.053*m,mix(l.y,fy,a)-m*h*.024]
      }
      for(let i=60;i>=0;i--){
        const p=k-i*.007
        if(p<0)continue
        const [xx,yy]=at(p),power=1-i/61
        c.save();c.globalAlpha=power
        glow(c,xx,yy,21,'#ffad3357',.35)
        dust(c,xx+(rand(i)-.5)*i*.28,yy+(rand(i+50)-.5)*i*.15,power*2+.35,power)
        c.restore()
      }
      const [xx,yy]=at(k)
      glow(c,xx,yy,37,'#ffb634ef',.35);glow(c,xx,yy,10,'#fff8d2')
    }
  }
  function localAudio(file,fail){
    const url=URL.createObjectURL(file)
    const el=new Audio()
    el.preload='metadata';el.src=url
    el.onerror=fail
    return {
      get time(){return el.currentTime},
      get duration(){return Number.isFinite(el.duration)?el.duration:0},
      get playing(){return !el.paused&&!el.ended},
      play(){return el.play()},
      pause(){el.pause()},
      volume(v){el.volume=v},
      seek(t){if(el.readyState>0)el.currentTime=t},
      notes(){return []},
      dispose(){el.onerror=null;el.pause();el.removeAttribute('src');el.load();URL.revokeObjectURL(url)}
    }
  }
  let cleanup
  const clock=t=>floor(t/60)+':'+String(floor(t%60)).padStart(2,'0')
  function mount(host,{quiet=false}={}){
    if(cleanup)return
    const box=document.createElement('section')
    box.className='lake'
    box.setAttribute('aria-label','月光湖畔音乐馆')
    box.innerHTML=`
      <canvas id="lake-stage" data-state="loading" aria-hidden="true"></canvas>
      <div class="lake-name"><i aria-hidden="true"></i><h1>月光湖畔</h1><i aria-hidden="true"></i></div>
      <button id="lake-hide" type="button" aria-label="只看湖景" title="只看湖景" aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/><path d="M7 13q2-2 5 0t5 0M7 16q2-2 5 0t5 0"/></svg>
      </button>
      <div class="lake-lights" aria-label="浮灯选曲"></div>
      <div class="lake-caption"><button type="button" id="lake-begin"><span>月光停泊处</span><em>点灯试奏</em></button></div>
      <div class="lake-player" hidden>
        <div class="lake-track"><span></span><button type="button" id="lake-forget" hidden>取下</button></div>
        <div class="lake-transport">
          <button type="button" id="lake-play" aria-label="暂停"></button>
          <time id="lake-now">0:00</time>
          <input type="range" min="0" max="1" value="0" step=".01" id="lake-seek" aria-label="播放进度">
          <time id="lake-end">0:00</time>
          <button type="button" id="lake-repeat" aria-label="单曲循环" title="单曲循环" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M4 11V9a3 3 0 0 1 3-3h12l-3-3m0 6 3-3M20 13v2a3 3 0 0 1-3 3H5l3 3m0-6-3 3"/></svg></button>
          <button type="button" id="lake-stop" aria-label="结束播放" title="结束播放"><svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="1"/></svg></button>
        </div>
      </div>
      <p id="lake-msg" role="status"></p>
      <dialog id="lake-card" aria-labelledby="lake-card-title">
        <button id="lake-close" type="button" aria-label="关闭" autofocus>×</button>
        <div class="lake-no"></div>
        <h2 id="lake-card-title">空浮灯</h2>
        <p>还没有收录作品。可以选一首本机音乐，在湖边听听。</p>
        <button type="button" id="lake-pick">选择本机音频</button>
        <input type="file" accept="audio/*,.mp3,.wav,.m4a,.flac,.ogg" hidden>
        <small>仅在本机试听，刷新后清空。</small>
      </dialog>`
    host.append(box)
    const q=sel=>box.querySelector(sel),screen=q('#lake-stage')
    const c=screen.getContext('2d',{alpha:false})
    const ctrl=new AbortController(),opt={signal:ctrl.signal}
    const system=matchMedia('(prefers-reduced-motion: reduce)'),still=()=>quiet||system.matches
    const lamps=[],files=[null,null,null],motions=[],swells=[]
    const card=q('#lake-card'),file=q('[type=file]'),player=q('.lake-player')
    const pause=q('#lake-play'),range=q('#lake-seek'),stop=q('#lake-stop'),repeat=q('#lake-repeat'),hide=q('#lake-hide')
    let g,loadID=0,first=true,origin=0,t=0,frame=0,last=0,slot=-1,source=null,over=-1,fromLamp=0,choose=1,repeatOn=false,notice
    let closed=false,seeking=false,resume=false,hidden=false,playing=false
    function say(s){
      clearTimeout(notice)
      q('#lake-msg').textContent=s
      notice=setTimeout(()=>q('#lake-msg').textContent='',4100)
    }
    function title(i){return !i?'月光停泊处':files[i]?.name.replace(/\.[^.]+$/,'')||'空浮灯'}
    function label(i){
      const text=title(i)
      lamps[i].setAttribute('aria-label','浮灯 0'+(i+1)+' · '+text)
      lamps[i].querySelector('span').textContent=i&&!files[i]?'留白 · 0'+(i+1):text
      lamps[i].classList.toggle('empty',i>0&&!files[i])
    }
    function mark(value){
      playing=value
      host.dataset.playing=String(value)
      const name=value?'暂停':'继续播放'
      pause.setAttribute('aria-label',name);pause.title=name
      pause.classList.toggle('is-playing',value)
      lamps.forEach((b,i)=>b.setAttribute('aria-pressed',String(value&&slot===i)))
    }
    function sync(){
      if(!source)return
      const d=source.duration||0,pos=seeking?+range.value:source.time
      range.max=d||1
      if(!seeking)range.value=pos
      range.style.setProperty('--filled',(100*pos/(d||1))+'%')
      q('#lake-now').textContent=clock(pos)
      q('#lake-end').textContent=clock(d)
      range.setAttribute('aria-valuetext',clock(pos)+' / '+clock(d))
    }
    function finish(focus=false){
      const previous=slot
      source?.dispose();source=null;slot=-1;seeking=resume=false
      mark(false);player.hidden=true
      q('.lake-caption').hidden=false;wake()
      if(focus)lamps[max(0,previous)].focus({preventScroll:true})
    }
    function failed(current){
      if(current!==source||closed)return
      const previous=slot
      finish()
      if(previous>0){files[previous]=null;label(previous)}
      say('暂时无法播放，请重试或换一份音频。')
    }
    async function start(delay=0){
      const current=source
      if(!current)return
      mark(true);wake()
      try{await current.play(delay)}catch{failed(current)}
    }
    function toggle(){
      if(!source)return
      fromLamp=-100
      if(playing){source.pause();mark(false);sync();wake()}
      else start()
    }
    function light(i){
      if(slot===i){toggle();return}
      finish()
      slot=i
      const current=i?localAudio(files[i],()=>failed(current)):window.MoonScore.create()
      source=current
      q('.lake-track span').textContent=title(i)
      q('#lake-forget').hidden=!i
      q('.lake-caption').hidden=true
      player.hidden=false
      fromLamp=t
      const delay=still()||i?0:.63
      start(delay);sync()
      wake()
    }
    function select(i){
      if(i===0||files[i])light(i)
      else{
        choose=i
        q('.lake-no').textContent='0'+(i+1)+'   ·   '+(i===1?'初雪':'流萤')
        card.showModal()
      }
    }
    for(let i=0;i<3;i++){
      const b=document.createElement('button');b.type='button';b.className='lake-lamp';b.dataset.slot='0'+(i+1)
      b.innerHTML='<span aria-hidden="true"></span>'
      const focus=()=>{over=i;wake()},blur=()=>{if(over===i)over=-1;wake()}
      b.onfocus=focus;b.onblur=blur;b.onpointerenter=focus;b.onpointerleave=blur;b.onclick=()=>select(i)
      q('.lake-lights').append(b);lamps.push(b);label(i)
    }
    q('#lake-close').onclick=()=>card.close()
    card.onclick=e=>{if(e.target===card)card.close()}
    q('#lake-pick').onclick=()=>{file.value='';file.click()}
    file.onchange=()=>{
      const f=file.files[0]
      if(!f||closed)return
      card.close();files[choose]=f;file.value=''
      label(choose);light(choose)
    }
    q('#lake-forget').onclick=()=>{
      const i=slot;if(i<1)return
      finish(true);files[i]=null;label(i)
    }
    q('#lake-begin').onclick=()=>select(0)
    stop.onclick=()=>finish(true);pause.onclick=toggle
    repeat.onclick=()=>{repeatOn=!repeatOn;repeat.setAttribute('aria-pressed',String(repeatOn))}
    range.oninput=()=>{
      if(!source)return
      if(!seeking){resume=playing;source.pause();seeking=true}
      sync()
    }
    range.onchange=()=>{
      if(!source)return
      const should=seeking?resume:playing
      source.pause();source.seek(+range.value);seeking=false
      if(should)start()
      sync();wake()
    }
    range.onpointercancel=()=>{if(seeking)range.onchange()}
    function minimal(value){
      hidden=value;host.classList.toggle('landscape-only',value)
      hide.setAttribute('aria-pressed',String(value));hide.title=value?'显示控制':'只看湖景'
      hide.setAttribute('aria-label',hide.title)
      q('.lake-lights').inert=player.inert=hidden
      if(value)say('轻触湖面即可恢复')
      else say('')
    }
    hide.onclick=()=>minimal(!hidden)
    screen.onclick=e=>{
      if(hidden){minimal(false);return}
      if(e.clientY>g.water&&!still()){
        swells.push({x:e.clientX,y:e.clientY,t});if(swells.length>6)swells.shift()
      }
    }
    window.addEventListener('keydown',e=>{
      if(closed||host.hidden)return
      if(e.key==='Escape'&&(hidden||card.open)){
        e.preventDefault();e.stopImmediatePropagation()
        if(card.open)card.close();else minimal(false)
      }else if(e.code==='Space'&&source&&(e.target===document.body||hidden)){
        e.preventDefault();toggle()
      }
    },{...opt,capture:true})
    function fit(){
      const w=innerWidth,h=innerHeight,key=layout(),changed=!g||key!==g.key
      const d=min(1.8,devicePixelRatio||1,Math.sqrt(5400000/(w*h)))
      screen.width=Math.round(w*d);screen.height=Math.round(h*d)
      c.setTransform(screen.width/w,0,0,screen.height/h,0,0)
      g=view(w,h,key)
      g.slots.forEach(({x,y,d},i)=>{
        const b=lamps[i]
        b.style.left=x+'px';b.style.top=(y-d*.29)+'px'
        b.style.width=max(48,d*1.45)+'px';b.style.height=max(46,d*1.22)+'px'
      })
      if(changed){
        const token=++loadID
        const done=ok=>{
          if(closed||token!==loadID)return
          origin=performance.now()
          screen.dataset.state=ok?'ready':'fallback'
          if(!ok)say('湖景暂时未加载，浮灯可以照常试听。')
          if(first){first=false;box.classList.add('entered')}
          wake()
        }
        prime(key).then(done)
      }
      wake()
    }
    function wake(){
      if(!frame&&!closed&&!document.hidden)frame=requestAnimationFrame(tick)
    }
    function tick(now){
      frame=0
      if(closed||document.hidden)return
      if(first){backdrop(c,g,t);return}
      const stillFrame=still(),elapsed=last?max(0,now-last):0
      if(last&&elapsed<(stillFrame?85:31)){wake();return}
      last=now;t+=min(.13,elapsed*.001)
      const at=stillFrame?0:t
      if(source&&playing&&!seeking&&!source.playing&&source.duration&&source.time>=source.duration-.05){
        if(repeatOn){source.seek(0);start()}else{mark(false);fromLamp=-100}
      }
      if(source)sync()
      const p=stillFrame?1:smooth(0,1650,now-origin)
      const {w,h,slots}=g
      const k=1+.11*(1-p)
      c.save();c.translate(w*(1-k)*.5,h*(1-k)*.64);c.scale(k,k)
      backdrop(c,g,at)
      const arrival=slot>=0&&!stillFrame&&t-fromLamp<.76?{lamp:slots[slot],k:smooth(0,.76,t-fromLamp)}:null
      while(swells.length&&t-swells[0].t>2)swells.shift()
      const notes=playing&&source?source.notes():[]
      scenery(c,g,at,notes,playing&&!seeking,slot,arrival,swells)
      for(let i=0;i<3;i++){
        const l=slots[i],focus=i===over||i===slot
        const strength=focus?1:((i===0||files[i]) ? .65:0)
        motions[i]=mix(motions[i]||0,strength,stillFrame?1:.2)
        c.save();c.globalAlpha=i===0||files[i]||focus?1:.77
        window.LakeFigures.lamp(c,l.x+(stillFrame?0:sin(at*.43+i*4)*3),l.y,l.d*(1+.09*motions[i]),at, motions[i])
        c.restore()
      }
      c.restore()
      if(p<1){
        c.fillStyle='rgba(3,19,29,'+(1-p)*.82+')';c.fillRect(0,0,w,h)
        arc(c,w*.5,h*.58,(.2+p*.67)*max(w,h),.33,(1-p)*.61,p*.15)
      }
      if(!stillFrame||playing)wake()
    }
    mark(false)
    addEventListener('resize',fit,opt)
    system.addEventListener('change',wake,opt)
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()},opt)
    addEventListener('pagehide',()=>{if(source){source.pause();mark(false)}},opt)
    addEventListener('pageshow',wake,opt)
    fit()
    cleanup=()=>{
      closed=true;ctrl.abort();cancelAnimationFrame(frame);clearTimeout(notice)
      source?.dispose();if(card.open)card.close()
      host.classList.remove('landscape-only');delete host.dataset.playing
      box.remove();cleanup=null
    }
  }
  window.AtlasLake={mount,prime,remove(){cleanup?.()}}
})()
