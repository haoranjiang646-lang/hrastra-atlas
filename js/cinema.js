/* The auditorium is projected from measured screen corners on the far wall.
 * The camera dollies through individual rows in front of that plane. */
;(()=>{
  'use strict'
  const {max,min,PI,exp,cos,sin,hypot,pow}=Math
  const sat=t=>max(0,min(1,t)), mix=(x,y,t)=>x+(y-x)*t
  const smooth=(a,b,v)=>{const k=sat((v-a)/(b-a));return k*k*(3-2*k)}
  const hash=n=>{const a=sin(71.6*n+7)*45536.2;return a-Math.floor(a)}
  const layout=()=>innerWidth/innerHeight<1.035?'tall':'wide'
  const src={wide:'assets/auditorium.webp',tall:'assets/auditorium-tall.webp',ocean:'assets/nocturne.webp',portrait:'assets/nocturne-tall.webp'}
  const rooms={
    wide:{w:1672,h:941,x:404,y:206,sw:862,sh:411,bulbs:[[193,354],[1479,354]]},
    tall:{w:941,h:1672,x:204,y:590,sw:533,sh:299,bulbs:[[102,704],[839,704],[471,261]]}
  }
  const cache={}, images={}
  function load(id){
    if(!cache[id]){
      const im=new Image()
      im.decoding='async'
      im.src=src[id]
      cache[id]=im.decode().then(()=>{images[id]=im;return true},()=>{delete cache[id];return false})
    }
    return cache[id]
  }
  function prime(key=layout()){
    if(key==='tall')load('portrait')
    return Promise.all([load(key),load('ocean')])
  }
  function motor(duration=1.8){
    const AC=window.AudioContext||window.webkitAudioContext
    if(!AC)return
    let ctx
    try{
      ctx=new AC()
      if(ctx.state==='suspended')ctx.resume().catch(()=>{})
      const sr=24000,buf=ctx.createBuffer(1,Math.round(duration*sr),sr),d=buf.getChannelData(0)
      let phase=0,low=0
      for(let i=0;i<d.length;i++){
        const t=i/sr,noise=Math.random()*2-1
        low+=(noise-low)*.22
        phase+=mix(10,24,smooth(0,.31,t))/sr
        const a=phase%1,b=(phase+.59)%1
        const teeth=exp(-a*20)+.51*exp(-b*30)
        const env=smooth(0,.018,t)*(1-smooth(duration*.65,duration,t))
        d[i]=env*(.076*teeth*(low+noise*.35+sin(a*59)*.62)+low*.015+.009*sin(phase*PI*6))
      }
      const source=ctx.createBufferSource(),amp=ctx.createGain()
      source.buffer=buf;source.connect(amp).connect(ctx.destination)
      source.onended=()=>{if(ctx.state!=='closed')ctx.close().catch(()=>{})}
      source.start()
      return ()=>{if(ctx.state!=='closed'){amp.gain.setTargetAtTime(0,ctx.currentTime,.008);source.stop(ctx.currentTime+.05)}}
    }catch{ctx?.close().catch(()=>{})}
  }
  function glow(c,x,y,r,colour,sy=1){
    c.save();c.translate(x,y);c.scale(1,sy)
    const a=c.createRadialGradient(0,0,0,0,0,r)
    a.addColorStop(0,colour);a.addColorStop(1,colour.slice(0,7)+'00')
    c.fillStyle=a;c.fillRect(-r,-r,r*2,r*2);c.restore()
  }
  function spark(c,x,y,r,angle=0){
    c.save();c.translate(x,y);c.rotate(angle)
    c.beginPath()
    for(let i=0;i<8;i++){
      const a=i*PI/4,rad=i%2 ? .23*r:r
      c.lineTo(cos(a)*rad,sin(a)*rad)
    }
    c.closePath();c.fill();c.restore()
  }
  function gate(c,w,h,time,power=1){
    const g=c.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,hypot(w,h)*.67)
    ;['#fff5d6','#ead4a9','#ad865a','#39281e'].forEach((colour,i)=>g.addColorStop(i/3,colour))
    c.save();c.globalAlpha=power*(.975+.016*cos(61*time));c.fillStyle=g;c.fillRect(0,0,w,h)
    c.globalAlpha=power*.3
    c.fillStyle='#856242'
    for(let i=0;i<79;i++){
      const x=hash(i)*w+sin(time+i)*8, y=h*((hash(i+37)+time*.072)%1)
      c.fillRect(x,y,1+hash(i)*2,1+hash(i+19))
    }
    const radius=min(w,h)*.235
    c.translate(w*.5,h*.5)
    c.globalAlpha=power*.135;c.lineWidth=max(.8,radius*.006)
    c.strokeStyle='#61472c'
    c.beginPath();c.moveTo(-w*.5,0);c.lineTo(w*.5,0);c.moveTo(0,-h*.5);c.lineTo(0,h*.5);c.stroke()
    for(const r of [radius,radius*.916]){
      c.beginPath();c.arc(0,0,r,0,2*PI);c.stroke()
    }
    c.fillStyle='#845322'
    c.beginPath();c.moveTo(0,0);c.arc(0,0,radius,-1.57+time*4,-.58+time*4);c.closePath();c.fill()
    c.globalAlpha=power*.56
    spark(c,0,0,radius*.335)
    c.restore()
  }
  // Seat backs are cached at high resolution, then placed at their own depth.
  let chair
  function upholstery(){
    if(chair)return chair
    chair=document.createElement('canvas')
    chair.width=290;chair.height=250
    const c=chair.getContext('2d')
    function fillShape(path,fill,line,width=1.3){
      const s=new Path2D(path)
      c.fillStyle=fill;c.fill(s)
      if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke(s)}
    }
    function fabric(stops){
      const g=c.createLinearGradient(0,0,0,216)
      for(const [k,col] of stops)g.addColorStop(k,col)
      return g
    }
    fillShape('M0 246V91Q5 79 14 79H275Q288 79 290 91V250Z','#0b0507')
    const leather=fabric([[0,'#ffe9bb'],[.019,'#c8703c'],[.05,'#793423'],[.18,'#37150f'],[.56,'#140a09'],[1,'#050306']])
    fillShape('M14 250L8 58Q8 25 42 16Q142 -8 248 16Q282 24 282 57L276 250Z',leather,'#100508',4)
    const fabricRed=fabric([[0,'#6f2423'],[.055,'#ae4630'],[.116,'#59111c'],[.45,'#320914'],[.82,'#160711'],[1,'#09050a']])
    fillShape('M23 240L17 54Q17 29 45 22Q144 -1 245 22Q273 28 273 54L266 240Z',fabricRed,'#9c5030',2.7)
    const lip=new Path2D('M20 87L20 57Q20 32 45 26Q143 3 245 26Q270 31 270 57L270 87')
    c.strokeStyle='#e49c62';c.lineWidth=1.5;c.stroke(lip)
    c.setLineDash([1.5,6]);c.strokeStyle='#efc784';c.lineWidth=1.8
    c.translate(0,5);c.stroke(lip);c.translate(0,-5);c.setLineDash([])
    for(let i=0;i<16;i++){
      const x=32+15*i,y=29+13*(1-sin(PI*i/15))
      glow(c,x,y+51,7,'#1c09116a',6)
    }
    fillShape('M24 250V82Q24 55 51 48Q144 25 239 48Q264 55 264 82V250Z',
      fabric([[0,'#904322'],[.2,'#351613'],[.24,'#281012'],[.66,'#100a0c'],[1,'#090509']]),'#20070c',3)
    fillShape('M33 245V86Q33 63 56 57Q144 36 235 57Q257 63 257 86V245Z','#10080d','#63331f',1.6)
    c.fillStyle='#734327';c.fillRect(132,59,26,13)
    c.fillStyle='#ad7240';c.fillRect(135,60,20,2)
    for(const x of [7,283]){
      glow(c,x,104,12,'#dc894155')
      c.fillStyle='#723b24';c.fillRect(x-4,94,8,3)
    }
    return chair
  }
  function seating(c,w,h,scale,z,cy,tall,light){
    const seat=upholstery(),step=scale*(tall ? .103:.055)
    const first=(tall ? .166:.193)*scale
    const rows=tall?5:9
    const border=step*(tall ? .62:.72)
    c.save()
    for(let row=0;row<rows;row++){
      const plane=.065+row*(tall ? .148:.062),depth=z-plane
      if(depth<.046)break
      const spacing=step/depth
      const top=cy+(first-scale*(tall ? .0029:.0053)*row)/depth
      if(top>h+.25*spacing)break
      const offset=border/depth
      for(const side of [-1,1]){
        for(let i=0;i<18;i++){
          const xx=offset+(i+.5)*spacing
          if(xx>w*.5+spacing)break
          const x=w*.5+xx*side, y=top-.16*spacing*pow(xx/(w*.55),2)
          const tilt=side*(xx/w)*.092
          c.save();c.translate(x,y);c.rotate(-tilt)
          const ww=spacing*1.05
          c.drawImage(seat,-ww*.5,0,ww,ww*.865)
          if(!i){
            glow(c,-side*ww*.45,ww*.36,ww*.095,'#ee81318c')
            c.fillStyle='#fbb364';c.fillRect(-side*ww*.45-1,ww*.36,ww*.037,ww*.011)
          }
          c.restore()
        }
      }
    }
    c.restore()
  }
  function lettering(c,text,x,y,px,tracking,font,weight){
    c.font=(weight||500)+' '+px+'px '+font
    c.textBaseline='middle'
    const chars=[...text],widths=chars.map(v=>c.measureText(v).width)
    let left=x-(widths.reduce((a,b)=>a+b,0)+tracking*(chars.length-1))*.5
    chars.forEach((v,i)=>{c.fillText(v,left,y);left+=widths[i]+tracking})
  }
  function project(c,x,y,w,h,t,light,title,portrait=0){
    c.save();c.translate(x,y)
    c.beginPath();c.rect(0,0,w,h);c.clip()
    c.fillStyle='#080c18';c.fillRect(0,0,w,h)
    if(portrait<1){
      const oh=mix(h,min(h,w*.5625),portrait)
      if(images.ocean)c.drawImage(images.ocean,0,(h-oh)*.5,w,oh)
      else glow(c,w*.5,h*.8,w*.7,'#1d426bdf')
    }
    if(portrait){
      const im=images.portrait
      const scale=max(w/im.width,h/im.height)
      const bw=im.width*scale,bh=im.height*scale
      c.globalAlpha=portrait
      c.drawImage(im,(w-bw)*.5,(h-bh)*.43,bw,bh)
    }
    c.fillStyle='#fff2c1'
    for(let i=0;i<69;i++){
      const a=hash(i+29),b=hash(95+i)*.74
      c.globalAlpha=.31+.28*cos(t*1.93+92*i)
      if(i%13===0)spark(c,w*a,h*b,w*.0034,t*.054)
      else c.fillRect(w*a,h*b,max(.6,w*.00135),max(.6,w*.00135))
    }
    for(let i=0;i<29;i++){
      const a=hash(27+i),v=hash(389+i)
      c.globalAlpha=pow(.5+.5*cos(t*2+i*14.1),3)*.42
      c.fillRect((mix(.838,.717,portrait)+(v-.5)*.146+.005*sin(t+i))*w,(.815+a*.177)*h,.017*w*(.25+v),.0014*h)
    }
    c.globalAlpha=title
    const titleY=h*(.446+.03*(1-title))
    const subtitleY=h*mix(.595,.519,portrait)
    c.fillStyle='#fff1cd';c.shadowColor='#f7ac5a70';c.shadowBlur=w*.013
    lettering(c,'HRASTRA',w*.5,titleY,w*mix(.071,.108,portrait),w*.014,'Cinzel, Georgia, serif')
    c.fillStyle='#e6c686'
    lettering(c,'影像馆',w*.5,subtitleY,w*mix(.021,.036,portrait),w*.019,'"Noto Serif SC",SimSun,serif',500)
    for(const sign of [-1,1]){
      c.fillRect(w*(.5+sign*.104)-.033*w,subtitleY,.066*w,max(.56,w*.00082))
      spark(c,w*(.5+sign*.143),h*.596,w*.0046)
    }
    c.save();c.translate(.5*w,h*mix(.266,.349,portrait));c.rotate(-.08)
    c.strokeStyle='#f9d897';c.lineWidth=max(.6,w*.0011)
    c.beginPath();c.arc(0,0,w*.017,0,2*PI);c.stroke()
    spark(c,0,0,w*.029,.08)
    spark(c,0,0,w*.015,.08+PI/4)
    c.restore()
    c.shadowBlur=0
    c.globalAlpha=1
    if(light<1)gate(c,w,h,t,1-light)
    c.fillStyle='rgba(246,222,172,'+(.034+.005*sin(t*43))+')'
    c.fillRect(0,0,w,h)
    c.restore()
  }
  function cone(c,w,h,x,y,sw,sh,t,intensity){
    if(intensity<=0)return
    const px=w*.5+sw*.012,py=-h*.145
    c.save();c.globalCompositeOperation='screen'
    const flicker=1+.037*sin(t*61)+.011*sin(t*112)
    const g=c.createLinearGradient(0,py,0,y+sh)
    ;[[0,'#ffe4b7cc'],[.32,'#ffe5be49'],[.71,'#f4d7ad14'],[1,'#e8cb9b00']].forEach(([u,col])=>g.addColorStop(u,col))
    c.fillStyle=g
    for(let i=0;i<26;i++){
      const left=i<6?-.07+i*.013:hash(617+i)*.98-.04
      const width=i<6?1-2*left:.018+hash(783+i)*.127
      c.globalAlpha=(i<6 ? .085:.055)*intensity*flicker
      c.beginPath();c.moveTo(px,py);c.lineTo(x+sw*left,y+sh)
      c.lineTo(x+sw*(left+width),y+sh);c.closePath();c.fill()
    }
    c.globalAlpha=intensity
    glow(c,px,0,h*.19,'#ffe6c440',1.3)
    c.fillStyle='#ffeabc'
    for(let i=0;i<172;i++){
      const v=(hash(i+553)+.015*t*(.3+hash(i+327)))%1
      const d=hash(i+21)
      const xx=px+((d-.5)*.93+.021*sin(t*.86+41*i))*sw*v
      const yy=py+v*(y+sh-py)
      const r=.35+hash(i+173)*max(.63,h*.00119)
      c.globalAlpha=(.41+.26*sin(i*22.5+t*1.39))*intensity*(1-v*v)
      c.beginPath();c.arc(xx,yy,r,0,PI*2);c.fill()
    }
    c.restore()
  }
  // During the push, keep the illustrated horizon and the type undistorted.
  // The portrait illustration is optional and never blocks admission.
  function preview(c,x,y,w,h,t,light,ident,push){
    if(!push)return project(c,x,y,w,h,t,light,ident)
    if(images.portrait && innerWidth/innerHeight<=.76){
      return project(c,x,y,w,h,t,light,ident,smooth(.12,.64,push))
    }
    const ah=mix(h,Math.min(h,w*.5625),smooth(0,.7,push))
    const top=y+(h-ah)*.5
    c.save()
    c.beginPath();c.rect(x,y,w,h);c.clip()
    c.fillStyle='#050a13';c.fillRect(x,y,w,h)
    project(c,x,top,w,ah,t,light,ident)
    if(h>ah+.5){
      const fade=min((h-ah)*.5,ah*.18)
      for(const side of [-1,1]){
        const edge=side<0?top:top+ah
        const depth=side<0?.3:.19
        const g=c.createLinearGradient(0,edge,0,edge-side*fade*depth/.18)
        g.addColorStop(0,'#050a13');g.addColorStop(1,'#050a1300')
        c.fillStyle=g;c.fillRect(x,edge,w,-side*fade*depth/.18)
      }
      for(let i=0;i<58;i++){
        c.globalAlpha=(.35+.19*cos(i+t))*smooth(0,.54,(h-ah)/h)
        const dx=x+hash(i+51)*w,dy=y+hash(327+i)*(top-y+fade)
        if(i%17===0)spark(c,dx,dy,w*.006,t*.05)
        else{c.fillStyle='#e2ce9c';c.fillRect(dx,dy,1.2,1.2)}
      }
    }
    c.restore()
  }
  function paint(c,w,h,key,t,p,push,reels){
    const tall=key==='tall',room=rooms[key]
    const W=tall?max(w*1.38,h*.605):max(min(w,h*2.09),h*1.742)
    const scale=W/room.w, sx=room.x+room.sw/2,sy=room.y+room.sh/2
    const init=min(room.sw*scale/w,room.sh*scale/h)*.888
    const move=smooth(.021,.95,p)
    // A pinhole camera moving along the centre aisle. The near rows
    // cross the lower frame at different times as depth increases.
    const z=mix(mix(init,1,move),min(1,room.sw*scale/w,room.sh*scale/h),push)
    const zoom=scale/z
    const cx=w/2,cy=mix(h*.5,tall?min(h*.439,sy*scale):min(h*.435,sy*scale),move*(1-push))
    const x0=cx-sx*zoom,y0=cy-sy*zoom,fw=room.w*zoom,fh=room.h*zoom
    const edge=max(4,min(12,min(w,h)*.01))
    const fit=smooth(.02,1,push)
    const sw=mix(room.sw*zoom,w-2*edge,fit),sh=mix(room.sh*zoom,h-2*edge,fit)
    const x=cx-sw*.5,y=cy-sh*.5
    reels?.align(x,y,sw,sh)
    if(push===1){
      c.fillStyle='#040204';c.fillRect(0,0,w,h)
      if(!reels?.covered)preview(c,x,y,sw,sh,t,1,1,push)
      return
    }
    const light=smooth(.005,.285,p),ident=smooth(.45,.87,p)
    c.fillStyle='#090305';c.fillRect(0,0,w,h)
    if(images[key])c.drawImage(images[key],x0,y0,fw,fh)
    else{
      for(const side of [-1,1]){
        for(let i=0;i<12;i++)glow(c,cx+side*(sw*.515+sw*.054*i),cy,.033*sw,'#8f1427dd',25)
      }
      c.strokeStyle='#b78045';c.lineWidth=sw*.005;c.strokeRect(x-6,y-6,sw+12,sh+12)
    }
    if(x0>1){
      for(const s of [-1,1]){
        const g=c.createLinearGradient(cx+s*fw*.415,0,cx+s*fw*.499,0)
        g.addColorStop(0,'#09030500');g.addColorStop(1,'#090305')
        c.fillStyle=g;c.fillRect(cx+s*fw*.415,0,s*fw*.09,h)
      }
    }
    const dim=mix(.255*smooth(.36,.99,p),1,smooth(.38,.99,push))
    c.fillStyle='rgba(10,2,6,'+dim+')';c.fillRect(0,0,w,h)
    for(const [bx,by] of room.bulbs)glow(c,x0+bx*zoom,y0+by*zoom,sw*.128,'#ffac5a2b')
    preview(c,x,y,sw,sh,t,light,ident,push)
    c.save();c.globalAlpha=1-smooth(.1,.9,push)
    c.save();c.globalCompositeOperation='screen'
    c.globalAlpha=.55*(1-light)+.16
    glow(c,cx,y+sh*.49,sw*.76,light>.56?'#84aeec4d':'#ffd18cca',.64)
    c.restore()
    seating(c,w,h,W,z,cy,tall,light)
    cone(c,w,h,x,y,sw,sh,t,smooth(.16,.58,p)*(1-.38*ident))
    const vig=c.createRadialGradient(cx,h*.44,h*.23,cx,h*.44,hypot(w,h)*.563)
    vig.addColorStop(0,'#03010600');vig.addColorStop(.68,'#09020a19');vig.addColorStop(1,'#07030ab7')
    c.fillStyle=vig;c.fillRect(0,0,w,h)
    c.restore()
  }
  let dispose
  function mount(host,{quiet=false,audio=false}={}){
    if(dispose)return
    const screen=document.createElement('canvas')
    screen.id='cinema-stage'
    screen.setAttribute('role','button')
    screen.tabIndex=0
    const ctx=screen.getContext('2d',{alpha:false})
    const mute=document.createElement('button')
    mute.className='booth-sound'
    mute.type='button'
    host.append(screen,mute)
    const policy=matchMedia('(prefers-reduced-motion: reduce)')
    const still=()=>quiet||policy.matches
    let key=layout(),req=0,frame=0,openTime=0,tick=0,last=-1,cancelSound,closed=false,skip=false,bad=false
    let serial=0,deadline,origin=performance.now(),external=!!document.querySelector('#atlas-bridge')||document.body.classList.contains('travelling')
    const length=1970
    const state=()=>screen.dataset.state
    function sound(){
      mute.setAttribute('aria-pressed',String(audio))
      mute.title=audio?'关闭放映机声音':'开启放映机声音'
      mute.setAttribute('aria-label',mute.title)
      mute.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9H7L12 5V19L7 15H3Z"/><path d="'+(audio?'M15 9Q18 12 15 15M18 6Q24 12 18 18':'M16 10L21 15M16 15L21 10')+'"/></svg>'
    }
    function set(v){
      if(state()===v)return
      screen.dataset.state=v
      screen.setAttribute('aria-busy',String(v==='loading'))
      const playing=v==='loading'||v==='opening'
      screen.title=playing?'跳过开场':v==='fallback'?'重新加载影院':still()?'私人影院':'重看放映开场'
      screen.setAttribute('aria-label','私人影院 · '+screen.title)
    }
    function redraw(now){
      if(closed)return
      if(state()==='loading' && host.dataset.view!=='playing'){
        ctx.fillStyle='#160e0b';ctx.fillRect(0,0,innerWidth,innerHeight)
        gate(ctx,innerWidth,innerHeight,tick,external||still()?1:.14+.86*smooth(0,265,now-origin))
      }else{
        const p=state()==='opening'?sat((now-openTime)/length):1
        paint(ctx,innerWidth,innerHeight,key,tick,p,reels?.advance(now)??0,reels)
        if(p===1&&state()!=='loading')set(bad?'fallback':'ready')
      }
    }
    function update(now){
      if(closed)return
      const elapsed=last<0?0:now-last
      if(last<0||reels?.moving||state()==='opening'||elapsed>=(state()==='loading'?32:61)){
        if(!still())tick+=min(.13,max(0,elapsed*.001))
        last=now;redraw(now)
      }
      if(!still() && !document.hidden && !reels?.covered)frame=requestAnimationFrame(update)
    }
    function run(){
      cancelAnimationFrame(frame);last=-1
      update(performance.now())
    }
    function settle(){
      skip=true;cancelSound?.()
      if(state()==='loading')return
      set(bad?'fallback':'ready');run()
    }
    function open(replay=false){
      if(closed)return
      cancelSound?.()
      openTime=performance.now()
      set((!replay&&(skip||still()))?(bad?'fallback':'ready'):'opening')
      if(audio&&state()==='opening')cancelSound=motor(2.1)
      if(replay&&still()){set(bad?'fallback':'ready')}
      run()
    }
    function start(){
      clearTimeout(deadline)
      set('loading')
      const token=++serial
      if(key==='tall')load('portrait').then(ok=>{
        if(ok&&!closed&&still()&&host.dataset.view==='playing')redraw(performance.now())
      })
      run()
      const finish=ok=>{
        if(closed||token!==serial)return
        ++serial;clearTimeout(deadline)
        bad=!ok;open()
      }
      deadline=setTimeout(()=>finish(false),5600)
      prime(key).then(r=>{
        if(closed||token!==serial)return
        const wait=external||still()||skip?0:max(0,180-(performance.now()-origin))
        if(wait>0)req=setTimeout(()=>finish(r.every(Boolean)),wait)
        else finish(r.every(Boolean))
      })
    }
    function resize(){
      const dpr=min(1.9,devicePixelRatio||1,Math.sqrt(6500000/(innerWidth*innerHeight)))
      screen.width=Math.max(1,Math.round(innerWidth*dpr))
      screen.height=Math.max(1,Math.round(innerHeight*dpr))
      ctx.setTransform(screen.width/innerWidth,0,0,screen.height/innerHeight,0,0)
      if(key!==layout()){
        skip=skip||state()==='ready'||state()==='fallback'
        key=layout()
        start()
      }else if(state())redraw(performance.now())
    }
    function action(){
      if(state()==='loading'||state()==='opening'){settle();return}
      if(state()==='fallback'){skip=false;start();return}
      if(!still())open(true)
    }
    function change(){if(still())settle();else run()}
    function visible(){if(document.hidden){cancelSound?.();cancelAnimationFrame(frame)}else run()}
    mute.onclick=()=>{
      audio=!audio;cancelSound?.()
      if(audio)cancelSound=motor(1.5)
      sound()
    }
    screen.onclick=action
    screen.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();action()}
    }
    policy.addEventListener('change',change)
    document.addEventListener('visibilitychange',visible)
    addEventListener('resize',resize)
    document.fonts?.load('500 24px Cinzel').then(()=>{if(!closed)redraw(performance.now())}).catch(()=>{})
    const reels=window.AtlasReels?.mount(host,{screen,still,run})
    sound();resize();start()
    dispose=()=>{
      closed=true;serial++;cancelSound?.()
      clearTimeout(deadline);clearTimeout(req);cancelAnimationFrame(frame)
      policy.removeEventListener('change',change)
      document.removeEventListener('visibilitychange',visible)
      removeEventListener('resize',resize)
      reels?.dispose();screen.remove();mute.remove();dispose=null
    }
  }
  window.AtlasCinema={mount,prime,motor,remove(){dispose?.()}}
})()
