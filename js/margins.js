// All positions are in the two original charts' engraving coordinates.
// One transparent layer for the three margins. Only active regions are repainted.
;(() => {
  const byId=id=>document.getElementById(id)
  const canvas=byId('marginalia'),ctx=canvas.getContext('2d'),map=byId('map')
  if(!ctx)return
  const wide={width:1672,height:941,eye:[354.6,657.1],mouth:[1454,101],rose:[1510.5,757.75,128.3,119.5]}
  const tall={width:863,height:1823,eye:[236.4,1616.5],mouth:[712,74],rose:[766.6,1696.0,86.5,82.1]}
  const portrait=matchMedia('(max-aspect-ratio:11/10)')
  const quiet=()=>document.documentElement.classList.contains('reduced')
  const available=()=>!document.hidden&&!map.hidden&&!map.inert&&!byId('index').open&&!document.body.classList.contains('travelling')
  const {PI,cos,sin,sqrt,exp,min,max,abs}=Math
  const clamp=(v,lo=0,hi=1)=>min(hi,max(lo,v))
  const ease=(a,b,v)=>{const u=clamp((v-a)/(b-a));return u*u*(3-2*u)}
  const bell=(p,a,b)=>ease(0,a,p)*(1-ease(b,1,p))
  const noise=n=>{const v=sin(17.651*n+5.12)*7675.07;return v-Math.floor(v)}
  const circle=(x,y,r,colour,ry=r)=>{
    ctx.fillStyle=colour;ctx.beginPath();ctx.ellipse(x,y,r,ry,0,0,PI*2);ctx.fill()
  }
  function light(x,y,r,colour){
    const g=ctx.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,colour);g.addColorStop(1,colour.slice(0,7)+'00')
    circle(x,y,r,g)
  }
  function star(x,y,r,colour,spin=0){
    ctx.save();ctx.translate(x,y);ctx.rotate(spin)
    ctx.beginPath()
    for(let k=0;k<8;k++){
      const a=k*PI/4,l=k%2?r*.2:r
      ctx.lineTo(cos(a)*l,sin(a)*l*1.32)
    }
    ctx.closePath();ctx.fillStyle=colour;ctx.fill();ctx.restore()
  }
  const ink=(path,col,width)=>{
    ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke(path)
  }
  let chart,scaleX,scaleY,frame=0,timer=0,first=true
  const plate=new Image()
  const cursor={x:-1,y:-1}
  const active=new Map()
  function register(){
    const dpr=min(2,devicePixelRatio||1)
    const layout=portrait.matches?tall:wide
    if(layout!==chart){
      chart=layout
      // Reuse the decoded page texture, including the embedded portable version.
      const url=getComputedStyle(byId('paper')).backgroundImage
      plate.src=url.slice(5,-2)
    }
    canvas.width=Math.round(innerWidth*dpr)
    canvas.height=Math.round(innerHeight*dpr)
    scaleX=canvas.width/chart.width;scaleY=canvas.height/chart.height
    ctx.setTransform(scaleX,0,0,scaleY,0,0)
    ctx.lineCap='round';ctx.lineJoin='round'
  }

  function dragon(p,auto){
    const [x,y]=chart.eye
    ctx.translate(x,y)
    const opacity=bell(p,.065,.87)
    ctx.globalAlpha=opacity
    const lit=bell(p,.24,.73)
    const dx=cursor.x<0?0:cursor.x*chart.width-x
    const dy=cursor.y<0?0:cursor.y*chart.height-y
    const gaze=ease(.128,.26,p)*(1-ease(.66,.83,p))
    const toViewer=auto?0:clamp(dx/85,-1,1)
    const px=2.1+(toViewer*2.8-2.1)*gaze-.6*sin(PI*ease(.22,.48,p))
    const py=auto?-.3*gaze:clamp(dy/82,-1,1)*gaze*1.55
    // A tiny moving reflection runs along individual scales, up to the eyebrow.
    const glints=[[-52,30],[-47,23],[-44,18],[-39,14],[-33,10],[-26,7],[-17,4],[-10,1],[-6,-6]]
    ctx.save()
    if(chart===tall)ctx.scale(.69,.69)
    glints.forEach(([gx,gy],i)=>{
      const f=exp(-(((p-.018*i-.08)/.089)**2))
      ctx.globalAlpha=opacity*f
      light(gx,gy,8,'#ffad41ed')
      star(gx,gy,1.8,'#fff4b0')
    })
    ctx.restore()
    light(-2,0,28*lit+.1,'#ff8a194f')
    ctx.scale(chart===tall?1.08:1,chart===tall?1.08:1)
    ctx.rotate(-.09)
    const blink=1-.99*ease(.02,.075,p)*(1-ease(.085,.16,p))-.98*ease(.765,.807,p)*(1-ease(.815,.88,p))
    const open=blink*(.62+.38*lit)
    const size=.77+.23*lit
    ctx.scale(size,size)
    const upper='M-8.8 0 Q-1.8 '+(-10.6*open)+' 8.05 -.65'
    const lower=' Q1 '+(10.8*open)+' -8.8 0Z'
    const edge=new Path2D(upper+lower)
    // The lids cover the printed pupil while it blinks, then part over the iris.
    const socket=new Path2D('M-9 0 Q-2 -10 8.3 -.8 Q1 10.6 -9 0Z')
    ctx.fillStyle='#bc874b';ctx.fill(socket)
    ink(socket,'#874f27',1.1)
    ctx.save();ctx.clip(edge)
    ctx.fillStyle='#f6d67a';ctx.fillRect(-10,-8,20,16)
    const iris=ctx.createRadialGradient(px-1,py+1,.2,px,py,5.5)
    iris.addColorStop(0,'#fff29a');iris.addColorStop(.5,'#ffc14a')
    iris.addColorStop(.84,'#bc4e0c');iris.addColorStop(1,'#472309')
    circle(px,py,5.6,iris)
    for(let j=0;j<17;j++){
      const ang=j*2*PI/17
      ctx.beginPath();ctx.moveTo(px+cos(ang)*3.9,py+sin(ang)*3.9)
      ctx.lineTo(px+cos(ang)*5,py+sin(ang)*5)
      ctx.strokeStyle='#70370c9c';ctx.lineWidth=.49;ctx.stroke()
    }
    circle(px,py,1.36+1.35*gaze,'#240e04',4.86)
    circle(px-.9,py-1.85,1.18,'#fffdf1')
    circle(px+.79,py+.78,.48,'#fce090')
    ctx.restore()
    ink(edge,'#4a2b11',1.18)
    ink(new Path2D(upper),'#261507',1.8)
    ink(new Path2D('M-12 -1 Q-3 '+(-8.6-lit*5.7)+' 8 -3.1'),'#754520',1.48)
    ink(new Path2D('M-9 2 Q0 10.7 7 1.35'),'#ffe6a3',1.12)
    const glint=sin(PI*ease(.128,.298,p))
    if(glint>.01){
      ctx.globalAlpha=opacity*glint
      light(px-3,-3,14,'#ffd7569b')
      star(px-3,-3,4.3,'#fffadd',.3)
    }
  }

  // Engraved currents. The curls travel out from the lips; the tail detaches
  // while the leading edge unwinds and carries a few flecks of gold leaf.
  function wind(p){
    const [x,y]=chart.mouth
    ctx.translate(x,y)
    if(chart===tall)ctx.scale(.68,.63)
    const envelope=bell(p,.12,.61)
    ctx.globalAlpha=envelope
    light(-15,0,23,'#fff5bee1')
    // Each streamline leaves the mouth with a common tangent and feeds
    // tangentially into a vortex; none of the ends stay fixed on the paper.
    for(let i=0;i<12;i++){
      const t=clamp((p-i*.019)/.58),q=(1-(1-t)**2)
      if(t<=0||t>=1)continue
      ctx.globalAlpha=.48*sin(t*PI)
      const X=-q*(222+noise(i+6)*84)
      const Y=sin(3.4*q)*q*10+(noise(4*i)-.5)*q*64
      light(X,Y,12+37*q,'#fffdf2d9')
    }
    const currents=[[267,-30,32,-1],[267,-30,27,-1],[167,-38,12,1],[208,22,37,1],
      [208,22,31,1],[142,42,12,-1],[289,2,12,1]]
    for(const [j,[length,h,r,dir]] of currents.entries()){
      const phase=clamp((p-(j>>1)*.024)/.91)
      const front=1-(1-phase)**3.25,back=ease(.295,1,phase)
      if(front-back<.004)continue
      const path=new Path2D()
      const centreX=-length-62*phase
      const centreY=h+9*sin(phase*5)
      const radius=r*(.46+.54*ease(.04,.52,phase))
      const split=.535
      for(let i=0;i<=124;i++){
        const s=back+(front-back)*i/124
        let X,Y
        if(s<=split){
          const u=s/split
          X=centreX*u
          Y=(centreY+radius*dir)*ease(0,1,u)
            +sin(PI*u)**2*(9*sin(u*6+phase*5)+dir*(6+3*(j%2)))
        }else{
          const u=(s-split)/(1-split)
          const a=u*PI*(j===6?2.15:2.94)
          const r=radius*(1-u*.93)
          X=centreX-sin(a)*r
          Y=centreY+dir*cos(a)*r
        }
        path.lineTo(X,Y)
      }
      ctx.globalAlpha=envelope*bell(phase,.16,.49)
      const strong=j===0||j===3
      const g=ctx.createLinearGradient(centreX,0,0,0)
      g.addColorStop(0,strong?'#974b24d9':'#914d27b3');g.addColorStop(.5,'#b47b32')
      g.addColorStop(.85,'#c98b3e');g.addColorStop(1,'#99622635')
      ink(path,'#fff8da8a',strong?5:2.4)
      ink(path,g,strong?2.5:1.14)
      ctx.translate(0,-.7)
      ink(path,'#fffdf1',strong?1.32:.76)
      ctx.translate(0,.7)
    }
    for(let j=1;j<=31;j++){
      const t=clamp((p-noise(31+j)*.27-.02)/(.54+.17*noise(j+57)))
      if(t<=0||t>=1)continue
      const a=t*(2-t)
      const X=-a*(175+noise(j)*188)
      const Y=(noise(2*j+1)-.5)*(27+130*t)*a+sin(j+6*t)*t*20
      ctx.globalAlpha=sin(t*PI)*.94
      const s=1.8+noise(j+3)*4.1
      light(X,Y,2*s,'#fff5a6ce')
      star(X,Y,s,'#965523',.33*j+3.8*t)
      star(X-.3,Y-.4,s*.68,'#fffad5',.33*j+3.8*t)
    }
  }

  // Damped torsion about the pivot. Rotate the engraved disk inside its
  // stationary graduated bezel; the fixed fleur-de-lis continues to mark north.
  function compass(p){
    const [x,y,rx,ry]=chart.rose
    ctx.translate(x,y)
    const t=clamp((p-.03)/.97)
    const spin=t<.43?425*ease(0,.43,t):
      t<.8?425-449*ease(.43,.8,t):
      -24*cos((t-.8)*PI*8)*(1-ease(.8,1,t))
    const lift=bell(p,.15,.79)
    ctx.scale(rx,ry)
    if(plate.complete&&plate.naturalWidth===chart.width){
      ctx.save()
      ctx.beginPath();ctx.arc(0,0,1,0,2*PI);ctx.clip()
      ctx.rotate(spin*PI/180)
      ctx.drawImage(plate,x-rx-1,y-ry-1,rx*2+2,ry*2+2,-1-1/rx,-1-1/ry,2+2/rx,2+2/ry)
      ctx.restore()
    }
    if(lift<.001)return
    ctx.globalAlpha=lift
    const ring=new Path2D()
    ring.arc(0,0,1,0,PI*2)
    ink(ring,'#5e3017ad',.018)
    const inner=new Path2D()
    inner.arc(0,0,.987,0,PI*2)
    ink(inner,'#ffea9fc4',.012)
    ctx.rotate(spin*PI/180)
    // The gold leaf on the raised north pointer catches the light as it turns.
    const beam=ctx.createLinearGradient(-.1,0,.1,0)
    beam.addColorStop(0,'#794414');beam.addColorStop(.46,'#fff3a6')
    beam.addColorStop(.53,'#b26925');beam.addColorStop(1,'#69371d')
    const pointer=new Path2D('M0 -1 L.074 -.17 L0 -.115 L-.074 -.17 Z')
    ctx.fillStyle=beam;ctx.fill(pointer);ink(pointer,'#4e270c',.009)
    const facet=new Path2D('M0 -.96 L.062 -.18 L0 -.15 Z')
    ctx.fillStyle='#992c19';ctx.fill(facet)
    for(let k=0;k<11;k++){
      ctx.globalAlpha=lift*(1-k/11)*.78
      const angle=-k*.091
      circle(sin(angle)*1.036,-cos(angle)*1.036,k%2?.009:.016,'#fffce4')
    }
    ctx.globalAlpha=lift
    light(0,-1,.23,'#ffc653e1')
    star(0,-1,.084,'#fff8d4')
    const cap=ctx.createRadialGradient(-.045,-.055,.006,0,0,.13)
    cap.addColorStop(0,'#ffffd8');cap.addColorStop(.47,'#d69833')
    cap.addColorStop(.74,'#855123');cap.addColorStop(.9,'#f3d678');cap.addColorStop(1,'#64320f')
    circle(0,0,.128,cap)
    const rim=new Path2D()
    rim.arc(0,0,.085,0,PI*2)
    ink(rim,'#632808ab',.007)
    circle(-.021,-.017,.019,'#fff8c9')
  }

  const effects={dragon:{paint:dragon,duration:2020},wind:{paint:wind,duration:1630},compass:{paint:compass,duration:1900}}
  function erase(id){
    const [x,y]=chart.eye
    const [a,b]=chart.mouth
    const [cx,cy,rx,ry]=chart.rose
    if(id==='dragon')ctx.clearRect(x-72,y-43,129,100)
    if(id==='wind')ctx.clearRect(a-415,b-155,448,331)
    if(id==='compass')ctx.clearRect(cx-1.26*rx,cy-1.26*ry,2.52*rx,2.52*ry)
  }
  function stop(id){
    active.delete(id)
    byId(id).removeAttribute('data-active')
  }
  function cancel(){
    cancelAnimationFrame(frame);frame=0
    for(const id of active.keys()){erase(id);stop(id)}
  }
  function update(now){
    frame=0
    if(!available()){cancel();return}
    for(const [id,{start,auto,still}] of active){
      const motion=effects[id]
      const p=clamp((now-start)/(still?290:motion.duration))
      erase(id)
      if(p>=1||still!==quiet()){stop(id);continue}
      if(!still){
        ctx.save()
        motion.paint(p,auto)
        ctx.restore()
      }
    }
    if(active.size)frame=requestAnimationFrame(update)
  }
  function schedule(){
    clearTimeout(timer)
    if(!available()||quiet())return
    timer=setTimeout(()=>{
      if(!active.size)play('dragon',true)
      schedule()
    },first?1760:8800+Math.random()*6200)
  }
  function play(id,auto=false){
    if(!available()||(auto&&quiet()))return
    first=false
    active.set(id,{start:performance.now(),auto,still:quiet()})
    byId(id).dataset.active='true'
    if(!frame)frame=requestAnimationFrame(update)
    if(!auto)schedule()
  }
  register()
  for(const id of Object.keys(effects))byId(id).addEventListener('click',()=>play(id))
  const point=e=>{cursor.x=e.clientX/innerWidth;cursor.y=e.clientY/innerHeight}
  map.addEventListener('pointermove',point,{passive:true})
  byId('dragon').addEventListener('pointerenter',e=>{
    point(e)
    if(e.pointerType==='mouse'&&!quiet())play('dragon')
  })
  addEventListener('resize',register)
  function sync(){
    if(!available())cancel()
    schedule()
  }
  const observer=new MutationObserver(sync)
  for(const target of [document.documentElement,document.body,map,byId('index')]){
    observer.observe(target,{attributes:true,attributeFilter:['hidden','inert','open','class']})
  }
  document.addEventListener('visibilitychange',sync)
  addEventListener('pagehide',()=>{clearTimeout(timer);cancel()})
  addEventListener('pageshow',sync)
  schedule()
})()
