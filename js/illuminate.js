// Map coordinates and source registration are independent of the routes.
(() => {
  const sheets = {
    games: [2042,770, [319,390,552], [958,390,552], [1654,385,766]],
    thought:[2042,770,[326,366,718],[957,366,718],[1628,379,756]],
    void:[2172,724,[364,362,720],[1083,362,720],[1803,362,720]],
    music:[2172,724,[382,369,704],[1087,369,704],[1797,369,704]],
  }
  // These sit on top of the engraving. The instrument turns around its hinge
  // and the strings, water and stars move independently of the paper.
  function motion(id, final){
    if(id==='thought'){
      const left=final.firstElementChild
      left.classList.add('leaf-l')
      const right=left.cloneNode()
      right.classList.replace('leaf-l','leaf-r')
      final.append(right)
    }
    const fx = document.createElementNS('http://www.w3.org/2000/svg','svg')
    fx.setAttribute('class','breath')
    fx.setAttribute('viewBox','0 0 100 100')
    const d = {
      void:'<ellipse rx="20.9" ry="5.4" cx="50" cy="50" transform="rotate(-21 50 50)"/><circle cx="50" cy="50" r="16.5"/>',
      games:'<path d="M41 65Q46 74 43.8 85T45 90M44 64Q48 75 45.4 85T47 90M46 64Q48 77 47.2 88"/><ellipse cx="45" cy="90" rx="12" ry="2.1"/>',
      thought:'<path d="M50 68 Q37 42 24 38 M50 68 Q65 46 78 44"/>',
      music:Array.from({length:5},(_,i)=>'<path d="M'+(40+i*4.6)+' 24q2 8 0 20t0 21" style="animation-delay:-'+(i*.112)+'s"/>').join('')
    }
    fx.innerHTML=d[id];final.append(fx)
  }
  // One decoded sheet per entrance. CSS moves a viewport over the original plate.
  function art(id, single=false) {
    if(id==='cinema')return window.AtlasProjector.art(single)
    const [w,h,...frames] = sheets[id]
    const root=document.createElement('span')
    root.className='symbol'
    root.setAttribute('aria-hidden','true')
    for(const [cx,cy,sz] of (single ? frames.slice(2) : frames)){
      const k = document.createElement('span'), v = document.createElement('span')
      k.className='frame'; v.className='sprite'
      v.style.setProperty('--scale',100*w/sz+'%')
      v.style.setProperty('--px',100*(cx-sz/2)/(w-sz)+'%')
      v.style.setProperty('--py',100*(cy-sz/2)/(h-sz)+'%')
      k.append(v); root.append(k)
    }
    if(!single){
      const spark=document.createElement('span'); spark.className='sparks'
      for(const [x,y,d] of [[4,18,.8],[74,-3,.3],[96,62,1.45],[15,82,0],[-8,58,.4],[95,12,1.1]]){
        const s=document.createElement('i')
        s.textContent='✦'
        Object.assign(s.style,{left:x+'%',top:y+'%',animationDelay:-d+'s'})
        spark.append(s)
      }
      motion(id,root.lastElementChild)
      root.lastElementChild.append(spark)
    }
    return root
  }
  function chart(){
    const canvas = document.querySelector('#sky')
    const c=canvas.getContext('2d')
    if(!c) return
    const w=innerWidth, h=innerHeight
    const ratio=Math.min(devicePixelRatio,2)
    canvas.width=w*ratio; canvas.height=h*ratio
    c.setTransform(ratio,0,0,ratio,0,0)
    const tall=matchMedia('(max-aspect-ratio:11/10)').matches
    const u=Math.min(w,h)
    let seed=7459
    const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
    function stroke(alpha=.34,lw=.72,dash=[]){
      c.strokeStyle='rgba(119,66,22,'+alpha+')'
      c.lineWidth=lw;c.setLineDash(dash);c.stroke()
    }
    function ring(x,y,a,b,rot=0,alpha=.35,dash=[]){
      c.beginPath();c.ellipse(x,y,a,b,rot,0,Math.PI*2);stroke(alpha,.75,dash)
    }
    function star(x,y,r,alpha,color='#70370f'){
      c.save();c.fillStyle=color;c.globalAlpha=alpha
      c.beginPath()
      for(let i=0;i<16;i++){
        const a=Math.PI*i/8,s=r*(i%2 ? .14 : i%4 ? .50 : 1)
        c.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s)
      }
      c.closePath();c.fill();c.restore()
    }
    const anchors=[...document.querySelectorAll('#portals a')].map(a=>{
      const v=a.getBoundingClientRect()
      return [v.x+v.width/2,v.y+v.height/2,v.width/2]
    })
    if(!anchors.length || anchors[0][2]<1) return
    const [cx,cy,R]=anchors[0]
    for(let i=0;i<175;i++){
      const x=w*(.08+.84*rnd()),y=h*(.08+.77*rnd()),r=rnd()
      if(anchors.some(([a,b,l])=>Math.hypot(x-a,y-b)<l*1.25) || (y<h*.19&&Math.abs(x-cx)<w*.22))continue
      star(x,y,(r>.91?.009:.004)*u,rnd()*.51+.18)
    }
    for(let i=1;i<anchors.length;i++){
      const [x,y,r]=anchors[i]
      const sign=Math.sign(cx-x),offset=i<=2?-1:1
      c.beginPath();c.moveTo(x,y)
      c.quadraticCurveTo(x+sign*(Math.abs(cx-x)*.42),y+offset*u*(tall?.025:.1),cx,cy)
      stroke(.42,.85,[1,4,4,4])
      ring(x,y,r*1.13,r*1.13,0,.26,[1,4])
      for(const phi of [-.89,.33,3.72])star(x+r*1.13*Math.cos(phi),y+r*1.13*Math.sin(phi),u*.006,.75)
    }
    ring(cx,cy,R*1.065,R*1.065,0,.52)
    ring(cx,cy,R*1.14,R*1.14,0,.36)
    ring(cx,cy,R*1.165,R*1.165,0,.48,[1.5,4])
    for(let i=0;i<120;i++){
      const theta=i*Math.PI/60
      const f=Math.cos(theta)*R, g=Math.sin(theta)*R
      c.beginPath();c.moveTo(cx+f*1.138,cy+g*1.138)
      const t=(i%10===0?1.068:i%5===0?1.091:1.11)
      c.lineTo(cx+t*f,cy+t*g);stroke(i%5?.35:.8,.66)
      if(i%15===0 && i!==30)star(cx+1.16*f,cy+1.16*g,R*.062,.9)
    }
    // Star-chart geometry. The brass ecliptic extends behind the engraved sun.
    if(!tall){
      ring(cx,cy+h*.026,w*.38,h*.26,-.12,.35)
      ring(cx,cy+h*.026,w*.38,h*.26,.12,.26,[3,5])
      ring(cx,cy+h*.026,w*.376,h*.254,-.12,.22)
      ring(cx,cy,w*.325,h*.22,.16,.29,[1,6])
    }else{
      ring(cx,h*.5,w*.395,h*.256,.21,.28)
      ring(cx,h*.5,w*.39,h*.26,-.21,.28,[1,4])
    }
    for(const [x,y] of (tall?[[.16,.25],[.84,.26],[.5,.60],[.14,.76],[.86,.76]]:[[.145,.485],[.85,.48],[.423,.72],[.577,.72],[.334,.18],[.666,.18]])){
      star(x*w,y*h,u*.012,.75)
      ring(x*w,y*h,u*.006,u*.006,0,.52)
    }
    // Keep contours, labels and main engraving clear of underlying tracks.
    c.globalCompositeOperation='destination-out'
    for(const [i,[x,y,r]] of anchors.entries()){
      c.beginPath();c.arc(x,y,r*(i===0?.99:.91),0,Math.PI*2);c.fill()
      const z=c.createRadialGradient(x,y+r*1.28,0,x,y+r*1.28,r*.84)
      z.addColorStop(0,'#000');z.addColorStop(.6,'#000');z.addColorStop(1,'transparent')
      c.fillStyle=z;c.fillRect(x-r,y+r*.97,r*2,r*1.4)
      c.fillStyle='#000'
    }
  }
  let ctx
  function chime(id){
    if(!window.AudioContext)return
    try {
      ctx??=new AudioContext()
      if(ctx.state==='suspended')ctx.resume().catch(()=>{})
      const f={games:196,thought:246.94,music:293.66,cinema:164.81,void:98}[id]
      ;[1,1.5,2.01,3.01].forEach((mult,i)=>{
        const osc=ctx.createOscillator(),amp=ctx.createGain(),t=ctx.currentTime+i*(id==='music'?.068:.032)
        osc.type='sine';osc.frequency.value=f*mult
        amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(.036/(i+1),t+.028)
        amp.gain.exponentialRampToValueAtTime(.00001,t+1.25)
        osc.connect(amp).connect(ctx.destination);osc.start(t);osc.stop(t+1.3)
      })
    }catch{}
  }
  window.Illuminate={art,chart,chime}
})()
