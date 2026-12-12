/* Night lake — figures, their cut-up reflections and the meniscus at the
   waterline. All dimensions below are local; 240 units = one figure width. */
(() => {
  'use strict'
  const {cos,sin,PI,abs,min,max}=Math
  const drawings=new Map()
  const path=d=>{
    if(typeof d!=='string') return d
    if(!drawings.has(d)) drawings.set(d,new Path2D(d))
    return drawings.get(d)
  }
  function paint(c,d,fill,edge,w=1) {
    const p=path(d)
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(edge){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}
  }
  const line=(c,d,col,w)=>paint(c,d,null,col,w)
  function stops(g,cols) {
    cols.forEach((color,i)=>g.addColorStop(i/(cols.length-1),color))
    return g
  }
  const ramp=(c,x,y,X,Y,...cols)=>stops(c.createLinearGradient(x,y,X,Y),cols)
  function ellipse(c,x,y,rx,ry,color) {
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*PI);c.fillStyle=color;c.fill()
  }
  function bloom(c,x,y,rx,ry,...colors) {
    c.save();c.translate(x,y);c.scale(rx,ry)
    const glow=stops(c.createRadialGradient(0,0,0,0,0,1),colors)
    c.fillStyle=glow;c.fillRect(-1,-1,2,2);c.restore()
  }

  // A small transparent plate provides the exact silhouette to reflect.
  // The flowers share a single still plate. Flame and light are live.
  const plates=[]
  function plate(index){
    if(plates[index])return plates[index]
    const el=typeof OffscreenCanvas==='function' ? new OffscreenCanvas(520,420) : document.createElement('canvas')
    el.width=520;el.height=420
    const c=el.getContext('2d')
    c.setTransform(2,0,0,2,260,420)
    c.lineCap='round';c.lineJoin='round'
    return plates[index]=c
  }
  function reflection(c,src,t,flower){
    c.save()
    const alpha=c.globalAlpha
    const depth=flower ? .84 : .74
    c.scale(1,-depth)
    let y=0
    for(let i=0;y<197;i++){
      const strip=3+.047*y+1.6*(1+sin(i*17.3))
      const amount=1-y/210
      const dx=(sin(t*2.7+i*3.2)+cos(t*1.87+i*1.41))*(2+y*.09)
      const gap=(1+.021*y)*(1+.64*sin(2*t+i))
      c.globalAlpha=alpha*amount**1.32*(flower ? .58 : .43)*(.68+.26*sin(i*3.41+t*2))
      c.drawImage(src,0,420-2*(y+strip),520,strip*2,-130+dx,-y-strip,260,strip)
      y+=strip+gap
    }
    c.restore()
  }
  function ripples(c,t,flower,lit=0) {
    c.save()
    const alpha=c.globalAlpha
    const cold=['#8dbdb8','#7aa8bb','#ddf2e5','#fff6d0']
    const warm=['#e86a1c','#f79b26','#ffcb51','#fff3bd']
    for(let i=0;i<(flower?45:22);i++){
      const d=(i*.618034)%1
      const y=4+137*d*d+1.8*sin(t*2.4+i*3)
      const x=(flower?1:.77)*sin(i*13.11)*(.6+.38*cos(i+2))*(flower?76:140)+5*cos(i*.73+2*t)
      const len=(9+32*(.5+.5*cos(i*1.49+t)))*(1-d*.5)
      c.globalAlpha=alpha*(1-.78*d)*(.41+.27*sin(i*11+2.72*t))*(flower?1+lit*.36:.79)
      c.fillStyle=(flower?warm:cold)[i%4]
      c.beginPath()
      c.moveTo(x-len,y)
      c.quadraticCurveTo(x,y+2.9,x+len,y-1.5)
      c.quadraticCurveTo(x+len*.15,y+5,x-len,y);c.fill()
    }
    for(let i=0;i<3;i++){
      const a=(i/3+.17*t)%1
      c.globalAlpha=alpha*sin(PI*a)*.37
      c.beginPath()
      c.ellipse(0,2,100+89*a,7+15*a,0,.14,PI-.06)
      c.strokeStyle=flower?'#ffb847':'#afd0d0'
      c.lineWidth=1.4;c.stroke()
    }
    c.restore()
  }

  const featherWhite='#fcf8df', indigo='#446078'
  function head(c,lower,t){
    c.save()
    c.translate(lower?77:63,lower?-75:-166)
    c.rotate(lower ? .99+.088*sin(t*1.13) : .24+.048*cos(t*1.22))
    // Skull, downy cheek and black lores. The two halves of the bill are
    // separated by the narrow, dark cutting edge.
    paint(c,'M-17 -4Q-11 -18 3 -15C15 -14 20 -5 25 1L18 13Q9 9 1 14C-12 18 -20 11 -21 5Z',
      ramp(c,0,-15,3,16,'#fff9de','#f1f1e6','#b5cbd3','#788fa5'))
    paint(c,'M7 -3Q13 -7 17 -10Q23 -11 26 -1C25 5 23 10 18 13L4 2L3 -3Z','#12202b')
    paint(c,'M25 -2Q34 4 49 7Q55 8 53 12Q51 16 43 15L18 11Q19 4 25 -2Z',
      ramp(c,25,-1,23,14,'#ffcf77','#f79239','#c95427','#733922'),'#391f1e',1)
    paint(c,'M46 7Q56 7 54 13Q53 17 44 15L48 12Z','#141d23')
    line(c,'M20 9Q33 14 48 12','#351f1a',1.55)
    line(c,'M25 -1Q34 6 47 7','#ffdca1',1.2)
    ellipse(c,32,6,2.25,1,'#693420')
    ellipse(c,5,-2,3.45,2.95,'#3e301e')
    ellipse(c,5,-2,2.9,2.6,'#071019')
    ellipse(c,5.8,-3.2,.88,.8,'#fff7dd')
    line(c,'M-9 -10Q-2 -16 7 -11M-9 8Q-4 11 1 9','#fffdf2',1.15)
    c.restore()
  }
  function neck(c,low,t) {
    c.save()
    c.translate(38,-37)
    c.rotate(low ? .057*sin(t*.88) : .021*sin(t*.89))
    c.translate(-38,37)
    const base=low
      ?'M12 -24C36 -45 -6 -96 27 -116C58 -135 88 -102 87 -78L69 -67C67 -91 51 -108 38 -99C25 -88 61 -62 61 -29L48 -12Z'
      :'M19 -19C77 -70 -4 -97 20 -155C27 -174 46 -187 66 -180L59 -155C48 -160 39 -147 39 -130C40 -101 79 -75 74 -41L57 -12Z'
    paint(c,base,ramp(c,low?10:16,-105,low?65:73,-119,'#69879c','#bccbd2','#f6f5e9','#fff4d4'))
    c.save();c.clip(path(base))
    if(low){
      paint(c,'M14 -87C14 -147 98 -137 94 -68L78 -76C78 -120 22 -134 14 -87Z',featherWhite)
      paint(c,'M43 -67C35 -91 45 -104 58 -98Q39 -105 35 -94Q32 -84 43 -67Z','#718fa5')
      line(c,'M42 -18C67 -52 29 -81 36 -94Q44 -108 54 -100','#fff8dd',3)
      line(c,'M13 -61Q11 -99 26 -110Q49 -129 70 -107','#cedbe0',2)
    }else{
      paint(c,'M32 -110C16 -158 47 -193 77 -178L72 -161C54 -168 30 -151 32 -110Z','#fff9df')
      paint(c,'M37 -152C27 -121 58 -90 54 -61L40 -52C45 -89 17 -110 37 -152Z','#798fa44c')
      line(c,'M55 -28C88 -87 14 -105 42 -150','#fff3ca',3)
      line(c,'M31 -87C5 -133 18 -176 51 -177','#c3dddf',2)
    }
    c.restore()
    head(c,low,t)
    c.restore()
  }
  function wings(c,low,t) {
    c.save()
    c.translate(low?-11:0,0)
    c.rotate(.012*sin(t*.94))
    const chest=ramp(c,0,-68,-9,4,'#eeefeb','#faf6db','#b2c9d0','#718da3','#2f5268')
    paint(c,'M-111 -47Q-89 -42 -72 -50Q-36 -82 8 -57C26 -51 38 -52 48 -64Q68 -70 74 -46Q77 -19 60 -6Q34 10 -62 0Q-88 -8 -97 -27L-119 -43L-107 -42Z',chest)
    bloom(c,low?48:55,-60,low?15:16,20,'#f7f3e3ef','#efeedd00')
    paint(c,'M-99 -38Q-49 -9 -9 -10Q38 -9 59 -44Q51 -14 29 -8Q-69 8 -99 -38Z','#38566c77')
    line(c,'M57 -62C74 -63 79 -27 59 -10','#f5e4b4',2.3)
    paint(c,'M-109 -36C-83 -53 -67 -76 -64 -86Q-60 -83 -60 -79Q-51 -81 -48 -88Q-46 -83 -49 -78C-15 -79 8 -57 24 -41L-10 -32Z',
      ramp(c,-32,-87,-51,-31,'#d9e1df','#9bb2c1','#64829c'))
    // Scapulars and overlapping primaries. The individual tips are linked
    // by curved shafts rather than a repeated scalloped outline.
    paint(c,'M31 -26C8 -55 -49 -40 -92 -63L-116 -75Q-113 -60 -101 -53L-113 -54Q-107 -45 -96 -42L-103 -41Q-88 -26 -74 -25Q-59 -12 -19 -9Q28 -6 31 -26Z',
      ramp(c,-40,-71,-66,-15,'#eff7f2','#adc2ce','#69869c','#3d6078'))
    paint(c,'M33 -24C28 -68 -18 -62 -58 -71C-76 -75 -80 -83 -84 -94Q-90 -81 -80 -71L-95 -80Q-91 -66 -78 -62L-91 -65C-65 -27 4 -7 33 -24Z',
      ramp(c,-25,-81,-49,-19,'#fffae5','#dae5e7','#93abbe','#54788f'))
    paint(c,'M31 -25C24 -54 -12 -46 -55 -60Q-43 -46 -32 -40Q-53 -42 -71 -50C-48 -26 -5 -16 31 -25Z','#d7e4e4')
    paint(c,'M40 -30Q42 -47 25 -60C5 -75 -26 -66 -48 -83Q-36 -58 -10 -53Q-26 -51 -39 -58Q-25 -40 -7 -39Q-14 -37 -24 -40Q-4 -22 21 -21Q38 -20 40 -30Z',
      ramp(c,8,-67,-12,-23,'#fff8dd','#edf2ec','#c1d1d8','#7693aa'))
    line(c,'M-107 -63Q-90 -48 -65 -43M-99 -49Q-70 -29 -31 -27M-83 -78Q-64 -58 -26 -52M-65 -48Q-38 -29 -12 -30M-77 -36Q-57 -24 -39 -22','#eff6e7a6',1.8)
    line(c,'M-79 -82Q-68 -62 -30 -61M-41 -76Q-30 -66 -5 -64Q16 -63 29 -51M-106 -67L-96 -60','#fffbea',2.3)
    line(c,'M-22 -46Q-6 -36 5 -41M-7 -49Q5 -42 12 -48M-14 -56L16 -51M1 -31Q20 -22 30 -31','#fcfbeba8',1.8)
    line(c,'M24 -58Q35 -55 32 -47M14 -55Q27 -50 24 -44M11 -43Q19 -38 26 -40M-8 -36Q4 -31 11 -36M44 -34Q58 -32 64 -43','#90a9baa8',1.35)
    line(c,'M-36 -66Q-23 -58 -13 -57M11 -59Q21 -57 24 -52M21 -41Q30 -43 30 -47M48 -47Q58 -44 61 -52','#fffce3d9',1.6)
    line(c,'M-98 -44Q-89 -37 -62 -32M-72 -54Q-48 -40 -34 -40M-81 -27Q-53 -14 -31 -16',indigo,1.25)
    c.restore()
  }
  function swan(c,x,y,width,dir=1,t=0,variant=0) {
    if(!(width>0))return
    const low=variant===1
    const art=plate(low?1:0)
    art.clearRect(-130,-210,260,210)
    art.save()
    art.translate(low?-1:0,2.3*sin(t*1.77+(low?1:0)))
    neck(art,low,t)
    wings(art,low,t)
    art.restore()
    c.save()
    c.translate(x,y);c.scale((dir<0?-1:1)*width/240,width/240)
    bloom(c,-9,3,154,20,'#061521cc','#0a243100')
    bloom(c,11,-41,153,99,'#a3d9ef24','#abcddd00')
    reflection(c,art.canvas,t+(low?1.5:0),false)
    c.drawImage(art.canvas,-130,-210,260,210)
    c.lineCap='round'
    line(c,'M-78 -4Q-19 2 68 -2','#b5d7d89e',2.3)
    line(c,'M-132 -4Q-75 1 -51 0M22 0Q66 -1 85 -6','#fdedb65c',1.5)
    ripples(c,t,false)
    c.restore()
  }

  function lotus(c) {
    const gold='#ffcf63'
    ellipse(c,0,-13,62,19,'#602411')
    ellipse(c,0,-16,63,16,'#e68022')
    ellipse(c,0,-15,56,14,'#853312')
    // Rear ring of paper petals. Each one folds from a darker outside
    // seam towards the candle, which illuminates the inner paper.
    for(const sign of [-1,1]){
      c.save();c.scale(sign,1)
      paint(c,'M0 -31C-11 -67 29 -82 35 -112C64 -79 63 -45 27 -26Z',
        ramp(c,13,-52,47,-103,'#fff2a2','#ffc341','#e85c19','#962410'),gold,1.9)
      paint(c,'M24 -41C28 -69 72 -67 85 -96C93 -64 75 -34 54 -27Z',
        ramp(c,37,-37,91,-96,'#ffdd5e','#fb731c','#9e1b15'),gold,1.9)
      line(c,'M14 -43Q39 -74 35 -101M47 -39Q73 -56 79 -81','#ffec9eac',1.8)
      c.restore()
    }
    paint(c,'M-21 -31L-19 -77Q0 -84 19 -77L22 -30Z',ramp(c,-21,0,21,0,'#de6f13','#fff7ad','#ffe165','#ef8c21'))
    ellipse(c,0,-77,19,5.3,'#fff3b2')
    line(c,'M1 -78L-1 -88','#592412',3)
    for(const sign of [-1,1]){
      c.save();c.scale(sign,1)
      paint(c,'M8 -18Q31 -55 70 -54Q100 -53 117 -68Q106 -20 50 -12Z',
        ramp(c,59,-53,80,-17,'#ffbc41','#ff7d13','#b83911','#6c1e10'),gold,2.3)
      paint(c,'M59 -18C80 -36 91 -24 106 -36Q95 -8 29 -9Z',
        ramp(c,76,-34,78,-10,'#ffe577','#f88b1d','#a5390c'),'#ffc451',1.6)
      line(c,'M60 -22Q95 -38 107 -56M49 -30L82 -47','#ffe17e96',1.6)
      paint(c,'M-7 -19Q3 -54 38 -61Q64 -64 71 -78C75 -37 51 -14 13 -9Z',
        ramp(c,9,-59,48,-20,'#fffdac','#ffbd31','#ee5314','#a5310c'),'#ffdd6d',2)
      paint(c,'M38 -18Q66 -37 68 -66Q54 -28 12 -19Z','#b9311080')
      line(c,'M20 -21Q48 -43 62 -61M8 -32Q24 -54 53 -58','#ffeda4a6',1.8)
      c.restore()
    }
    paint(c,'M0 -9C-48 -24 -22 -46 0 -69C22 -45 48 -23 0 -9Z',ramp(c,0,-67,0,-9,'#fff99d','#ffb529','#f2700b','#ae2c0b'),'#ffdb69',2)
    line(c,'M0 -64Q-7 -37 0 -15M-15 -43Q-25 -25 -5 -18','#ffe38d',1.6)
    line(c,'M-47 -9Q-5 -1 47 -9','#ffc35e',2.3)
  }
  function lamp(c,x,y,width,t=0,lit=0) {
    if(!(width>0))return
    lit=max(0,min(1,lit))
    const flicker=.5+.28*sin(8*t)+.15*sin(13.1*t)+.07*sin(27*t)
    const power=.92+flicker*.12+.39*lit
    const dy=sin(1.78*t)*2.4
    if(!plates[2])lotus(plate(2))
    const src=plates[2].canvas
    c.save();c.translate(x,y);c.scale(width/240,width/240)
    c.lineCap='round'
    bloom(c,0,12,225*power,70*power,'#ffaf28aa','#ff7a1931','#fa681000')
    bloom(c,0,-66,205*power,178*power,'#ffce3d98','#ed740c40','#f0630c00')
    reflection(c,src,t,true)
    bloom(c,0,56,51*power,122,'#ffa82069','#f6851500')
    ripples(c,t,true,lit)
    const alpha=c.globalAlpha
    for(let i=0;i<12;i++){
      c.globalAlpha=alpha*(.51+.38*cos(i*14+t*4))*(1-i/15)
      ellipse(c,9*sin(i*3+t*2.1),8+i*12,23+14*cos(i*8+t),1.9+1.5*flicker,'#ffe894')
    }
    c.globalAlpha=alpha
    c.translate(0,dy);c.rotate(.021*sin(t*1.46))
    c.drawImage(src,-130,-210,260,210)
    c.translate(0,-80)
    bloom(c,0,-14,81*power,91*power,'#fff9aba8','#ffc11e78','#fd870600')
    c.rotate(.072*sin(5*t)+.064*cos(8.1*t))
    c.scale(.98+.12*flicker+.14*lit,.92+.15*flicker+.1*lit)
    paint(c,'M0 0C-28 -6 -9 -31 4 -62C1 -38 33 -12 0 0Z',
      ramp(c,0,-60,0,1,'#ff9416','#ffc031','#fff27b','#ffbd18'),'#ffd658',.95)
    paint(c,'M0 -1C-14 -7 -6 -24 1 -38C4 -22 15 -8 0 -1Z','#ffffe4')
    c.restore()
  }
  window.LakeFigures={swan,lamp}
})()
