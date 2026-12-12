/* 月光停泊处 · an original nocturne for the atlas, A flat major, 6/8.
   All sound is synthesized locally. Clock, key motion and export share the same score. */
;(() => {
  'use strict'
  const {min,max,abs,PI,sin,cos,exp,pow,round}=Math
  const clamp=(v,hi=1)=>min(hi,max(0,Number(v)||0))
  const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)/2147483648)

  // Seconds per bar, touch, left-hand arpeggio, melody (eighth-note positions).
  // A second pitch at a melody position is a quieter inner voice.
  const bars=[
    [2.91,.93,[44,51,60,55,56,60],[[0,75],[2,72],[3,70],[4.5,68]]],
    [2.76,.86,[43,51,58,55,51,58],[[0,70],[1.5,67],[3,63],[5,65],[5.51,67]]],
    [2.66,.99,[41,48,56,60,55,60],[[0,68],[1,72],[2,75],[3.5,72],[5,67]]],
    [2.98,.85,[39,46,55,60,58,55],[[0,67],[2,70],[3,72],[4,67],[5,63]]],
    [2.76,1,[37,44,53,60,56,53],[[0,65],[1,68],[2,72],[3,75,65],[4.7,68]]],
    [2.82,.95,[36,48,56,63,60,56],[[0,72,63],[2,70],[3,68],[4.5,63]]],
    [2.91,.91,[34,41,49,39,46,55],[[0,65],[1.5,73,68],[2.55,72],[3,70,67],[5,67]]],
    [3.24,.8,[32,39,48,51,56],[[0,68,60],[3.5,63],[4.73,68],[5.38,70]]],

    [2.61,1.04,[41,48,56,63,60,56],[[0,72,68],[1.5,77],[2.52,75],[3,72],[4.5,68]]],
    [2.55,1.06,[37,44,53,60,65,60],[[0,77,68],[1,75],[2,72],[3,68],[4,70],[5,72]]],
    [2.53,1.09,[43,51,58,63,58,55],[[0,79,70],[1.48,77],[2,75],[3,70],[4,67],[5,70]]],
    [2.78,1.09,[44,51,60,63,67,60],[[0,75,72],[1.5,79],[2.5,80],[3,79,72],[4.5,75]]],
    [2.65,1.12,[37,44,53,60,65,68],[[0,72,65],[1,73],[1.91,80],[3,77,68],[4.5,73]]],
    [2.6,1.02,[34,41,49,56,60,65],[[0,77,68],[1,75],[2,73],[3,72,65],[4,68],[5,65]]],
    [2.58,1.09,[36,43,51,58,63,67],[[0,72],[1,75],[2,79],[3,82,75],[4.5,79]]],
    [3.18,.98,[39,46,56,55,61,58],[[0,80,70],[1,79],[2,77],[3,73,67],[4,70],[5.15,67]]],

    [2.98,.91,[44,51,60,55,56,60],[[0,75,68],[2,72],[3,70],[4.5,68]]],
    [2.77,.84,[43,51,58,55,51,58],[[0,70],[1.5,67],[3,63],[4.8,65],[5.46,67]]],
    [2.82,.92,[41,48,56,60,55,60],[[0,68],[1,72],[2,75],[3,77,68],[4.5,75]]],
    [3.07,.86,[39,46,55,60,58,55],[[0,72,67],[1.52,70],[3,67],[4.6,63]]],
    [2.96,.95,[37,44,53,60,56,53],[[0,65],[1,68],[2,72],[3,75,65],[4.5,77]]],
    [3.02,.86,[34,41,49,56,60,65],[[0,73,68],[2,72],[3,70,65],[4.63,68]]],
    [3.61,.8,[39,46,56,55,61],[[0,68,63],[1.55,70],[2.53,72],[3,70,67],[4.85,63]]],
    [4.26,.78,[32,39,48,51,56,60],[[0,68,60],[3.1,75],[4.3,72],[5.33,68]]]
  ]
  const notes=[]
  let cursor=.018
  const jitter=random(2710)
  bars.forEach(([span,touch,bass,treble],bar)=>{
    const final=bar===bars.length-1, lift=cursor+span+(final?2.7:.038)
    const onset=beat=>cursor+(beat+.039*sin(beat*PI/3)-.023*sin(beat*PI*.667))*span/6
    function note(key,beat,weight,hold,offset=0){
      const at=onset(beat)+offset+.006*jitter()
      const velocity=clamp(weight*touch*(1+.038*jitter())*(key<61?1.13:1))
      notes.push({key,at,velocity,hold:min(lift-at,hold),release:final?.65:.16+.12*velocity})
    }
    bass.forEach((key,i)=>{
      const hold=(bar===6&&i<3)?span*(3-i)/6:5.6
      note(key,i,[.54,.34,.36,.39,.31,.28][i],hold,-.01)
    })
    treble.forEach(([beat,key,inner],i)=>{
      const next=treble[i+1]?.[0]??6
      const hold=final?4.9:span*(next-beat)/6+.24
      if(inner)note(inner,beat,.405,hold,-.013)
      note(key,beat,beat===0?.85:beat===3?.804:next-beat<.81?.59:.728,hold,.011)
    })
    cursor+=span
  })
  notes.sort((a,b)=>a.at-b.at)
  const duration=cursor+3.6
  const sr=24000

  // A struck string has two decay rates and several slightly displaced unisons.
  // Recurrences keep the audio thread free of per-sample trigonometry.
  function strike(ctx,key,firm){
    const f=440*pow(2,(key-69)/12),rand=random(key*1567+29)
    const buffer=ctx.createBuffer(1,round(sr*5.85),sr),data=buffer.getChannelData(0)
    const stiffness=.00012+.000065*pow(2,(key-60)/12)+.00004*pow(2,(43-key)/8)
    const decay=1.57*pow(2,(59-key)/27)
    function mode(freq,amp,tau,phase){
      const omega=freq*2*PI/sr,r=exp(-1/(tau*sr))
      const aa=2*r*cos(omega),bb=r*r
      let before=amp*sin(phase-omega)/r,now=amp*sin(phase)
      const end=min(data.length,round(sr*tau*7.8))
      for(let n=0;n<end;n++){
        data[n]+=now
        const next=aa*now-bb*before
        before=now;now=next
      }
    }
    const cutoff=firm?6.7:4.5
    for(let k=1;k<=28;k++){
      const hz=f*k*Math.sqrt((1+stiffness*k*k)/(1+stiffness))
      if(hz>8700)break
      const color=.66+.32*abs(sin(k*PI/8.4))
      const base=(k===1?min(1.38,.48+f/257):1.25/pow(k,1.19))*color
      const amplitude=base*(1+rand()*.11)*exp(-(k-1)/cutoff)*exp(-hz/(firm?7400:5430))
      const life=decay/pow(k,.95)*(.95+rand()*.13)
      const phase=rand()*1.76
      const spread=hz*(.00056+.00014*rand())
      mode(hz,amplitude*.45,life,phase)
      mode(hz+spread,amplitude*.36,life*.55,phase+.14)
      mode(hz-spread*1.29,amplitude*.36,life*.098,phase-.12)
      if(k>1)mode(hz*1.001,amplitude*.49,.027,phase+.18)
    }
    // Brief bridge resonance and felt/wood friction precede the open sustain.
    for(const hz of [89,148,205,327,531,871,1392,2317]){
      mode(hz*(1+.091*rand()),.085,.019+.007*rand(),rand()*PI)
    }
    let lo=0,hi=0
    const attack=sr*(.0022+.0033*min(1,240/f))
    for(let i=0;i<data.length;i++){
      if(i<sr*.085){
        const x=rand()
        lo+=.054*(x-lo);hi+=.55*(x-hi)
        data[i]+=(.22+.051*Number(firm))*(hi-lo)*exp(-i/(.014*sr))
      }
      data[i]*=min(1,i/attack)*min(1,(data.length-i)/1200)
    }
    return buffer
  }

  function hall(ctx){
    const r=ctx.sampleRate,ir=ctx.createBuffer(2,round(1.94*r),r)
    const noise=random(333)
    for(let i=0;i<2;i++){
      const ch=ir.getChannelData(i)
      let a=0,b=0
      for(let n=round(.026*r);n<ch.length;n++){
        const t=n/r
        a+=.32*(noise()-a);b+=.15*(a-b)
        ch[n]=(a+.66*b)*exp(-t*3.73)*min(1,(t-.026)*26)
      }
      for(const t of [.018,.033,.049,.068,.092])ch[round((t+.003*noise())*r)]+=2.6*noise()
    }
    return ir
  }
  function instrument(ctx){
    const out=ctx.createGain(),bus=ctx.createGain(),room=ctx.createConvolver(),wet=ctx.createGain()
    const samples=new Map()
    room.buffer=hall(ctx)
    bus.gain.value=.145
    wet.gain.value=1.43
    bus.connect(out)
    bus.connect(room).connect(wet).connect(out)
    out.connect(ctx.destination)
    function schedule(note,origin,from){
      const {at,key,hold,release,velocity}=note
      const offset=max(0,from-at),end=hold+release
      if(offset>=end)return
      const firm=velocity>.62, id=key*2+Number(firm)
      if(!samples.has(id))samples.set(id,strike(ctx,key,firm))
      const src=ctx.createBufferSource(),amp=ctx.createGain(),pan=ctx.createStereoPanner()
      src.buffer=samples.get(id)
      pan.pan.value=max(-.33,min(.33,(key-58)*.013))
      src.connect(amp).connect(pan).connect(bus)
      const time=origin+at, gain=velocity**1.35
      const level=gain*clamp((end-offset)/release)
      amp.gain.setValueAtTime(level,time+offset)
      amp.gain.setValueAtTime(level,time+max(offset,hold))
      amp.gain.linearRampToValueAtTime(0,time+end)
      src.start(time+offset,offset)
      src.stop(time+end+.001)
    }
    return {out,schedule}
  }
  async function render(){
    const Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext
    const ctx=new Offline(2,Math.ceil(44100*duration),44100)
    const piano=instrument(ctx)
    for(const n of notes)piano.schedule(n,0,0)
    return ctx.startRendering()
  }
  function create(){
    let ctx,piano,origin,from=0,pos=0,active=false,disposed=false,volume=1
    let timer=0,index=0,version=0
    const time=()=>active&&ctx?max(from,min(duration,ctx.currentTime-origin)):pos
    function silence(){
      version++;active=false;clearInterval(timer)
      if(ctx){
        const prev=ctx,now=ctx.currentTime
        if(piano&&prev.state==='running'){
          const fader=piano.out.gain
          fader.cancelScheduledValues(now)
          fader.setValueAtTime(fader.value,now)
          fader.linearRampToValueAtTime(0,now+.022)
          setTimeout(()=>prev.close().catch(()=>{}),45)
        }else prev.close().catch(()=>{})
      }
      ctx=piano=null
    }
    function tick(){
      if(!active||!ctx)return
      const t=ctx.currentTime-origin
      if(t>=duration){pos=duration;silence();return}
      while(index<notes.length&&notes[index].at<t+4){
        piano.schedule(notes[index++],origin,from)
      }
    }
    async function play(delay=0){
      if(disposed||active)return
      if(pos>=duration)pos=0
      const token=++version
      const Audio=window.AudioContext||window.webkitAudioContext
      const engine=ctx=new Audio({latencyHint:'interactive'})
      active=true;from=pos;origin=engine.currentTime+max(0,Number(delay)||0)-from
      try{
        if(engine.state==='suspended')await engine.resume()
        if(token!==version)return
        piano=instrument(engine)
        origin=max(origin,engine.currentTime+.024-from)
        const start=origin+from
        piano.out.gain.setValueAtTime(0,start)
        piano.out.gain.linearRampToValueAtTime(volume,start+.012)
        index=0;tick()
        timer=setInterval(tick,170)
      }catch(e){
        if(token!==version)return
        silence()
        throw e
      }
    }
    return {
      duration,play,
      get time(){return time()},
      get playing(){return active&&time()<duration},
      pause(){pos=time();silence()},
      seek(seconds){
        const resume=active
        silence();pos=clamp(seconds,duration)
        if(resume&&pos<duration)return play()
      },
      dispose(){disposed=true;silence();pos=0},
      volume(v){
        if(v!==undefined){
          volume=clamp(v)
          if(piano){
            const a=piano.out.gain
            a.cancelScheduledValues(ctx.currentTime)
            a.setTargetAtTime(volume,ctx.currentTime,.015)
          }
        }
        return volume
      },
      notes(){
        if(!active||!piano||ctx.currentTime<origin+from)return []
        const t=time(),keys=new Map()
        for(const n of notes){
          const age=t-n.at
          if(age<0)break
          const level=n.velocity*exp(-age*1.29)*clamp(1-(age-n.hold)/n.release)
          if(level>.025)keys.set(n.key,max(level,keys.get(n.key)||0))
        }
        return [...keys].map(([midi,level])=>({midi,level}))
      }
    }
  }
  window.MoonScore={create,duration,render}
})()
