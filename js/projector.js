/* Brass projector. Both spools spin in their own tilted planes. The lens is
   a fixed piece of glass so its DOM bounds can anchor the cinema transition. */
(() => {
  'use strict'
  const css=document.createElement('style')
  css.textContent=`
    atlas-projector,atlas-projector *{pointer-events:none!important}
    atlas-projector{position:absolute;inset:0;display:block;overflow:visible;transform:scale(var(--press,1));transform-origin:50% 48%}
    atlas-projector svg{position:absolute;display:block;width:100%;height:100%;overflow:visible;transform-origin:50% 47%;transform:translateY(-1%) scale(.96);transition:transform .54s cubic-bezier(.18,.7,.25,1)}
    atlas-projector .ap-casting{opacity:.88;filter:grayscale(.93) sepia(.99) brightness(1.19) contrast(.96);transition:opacity .35s,filter .46s}
    atlas-projector .ap-radiance{opacity:0;transition:opacity .42s}
    .portal:is(.awake,.flying) atlas-projector svg,atlas-projector.ap-solo svg{transform:translateY(-1%) scale(1.04)}
    .portal:is(.awake,.flying) atlas-projector .ap-casting,atlas-projector.ap-solo .ap-casting{opacity:1;filter:brightness(1.08) saturate(1.1)}
    .portal:is(.awake,.flying) atlas-projector .ap-radiance,atlas-projector.ap-solo .ap-radiance{opacity:.83}
    .portal.flying atlas-projector .ap-radiance{opacity:1;transition-duration:.09s}
    .portal.flying atlas-projector .ap-casting{filter:saturate(1.16) brightness(1.3);transition-duration:.12s}
    atlas-projector .ap-flash{opacity:0;transition:opacity .19s}
    .portal.flying atlas-projector .ap-flash{opacity:1}
    .reduced atlas-projector *{transition:none!important}
    @media(prefers-reduced-motion:reduce){atlas-projector *{transition:none!important}}
  `
  document.head.append(css)
  let serial=0
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const brass='url(#@brass)', gold='url(#@gold)', wine='url(#@wine)', jade='url(#@jade)', dark='#361d13'
  function pin(x,y,r=5){
    return `<g transform="translate(${x} ${y})" stroke-width="1.6"><circle r="${r}" fill="url(#@pin)"/><path d="M${-r*.6} ${r*.4}l${r*1.2} ${-r*.8}" stroke-width="1.2"/></g>`
  }
  function spool(x,y,k){
    return `<g transform="translate(${x} ${y}) rotate(6) scale(${k*.922} ${k})">
      <circle cx="-15" cy="3" r="90" fill="${gold}" stroke-width="4"/>
      <circle cx="-10" cy="2" r="88" fill="#46271b" stroke="#b67737" stroke-width="3"/>
      <circle cx="-8" cy="2" r="85" fill="none" stroke="#c68a48" stroke-dasharray="3 6" stroke-width="3"/>
      <circle r="90" fill="url(#@wheel)" stroke-width="4"/>
      <circle r="85.5" fill="none" stroke="#ffea9d" stroke-width="2.2"/>
      <circle r="80" fill="none" stroke-width="2"/>
      <circle r="76.5" fill="none" stroke="#ac7031" stroke-width="1"/>
      <g class="projector-reel">
        ${times(5,i=>`<g transform="rotate(${i*72})">
          <path d="M-25 -65Q0 -76 25 -65Q33 -60 29 -50L16 -32Q10 -25 0 -26Q-13 -25 -18 -33L-30 -51Q-33 -61 -25 -65Z" fill="#301d17" stroke="#77471c" stroke-width="3"/>
          <path d="M-26 -62Q-6 -71 14 -66Q22 -61 18 -52L6 -33Q1 -30 -10 -30Q0 -23 14 -30L28 -50Q33 -59 23 -64Q-3 -76 -26 -62Z" fill="#926037" stroke="none"/>
          <path d="M-30 -52L-18 -32Q-11 -21 4 -24Q14 -24 20 -33L31 -50" fill="none" stroke="#fff2b5" stroke-width="2.5"/>
          <path d="M-25 -52Q-7 -61 16 -54M-21 -47Q-4 -55 13 -49M-17 -41Q-5 -48 8 -43M-13 -36Q-4 -42 4 -38" fill="none" stroke="#755032" stroke-width="1.15"/>
          <g transform="rotate(36)">
            <path d="M-3 -70L0 -42L4 -70Z" fill="#fff5be" stroke="#945924" stroke-width="1.3"/>
            ${pin(0,-74,3)}
          </g>
        </g>`)}
        <circle r="23" fill="${wine}" stroke-width="2.6"/>
        <circle r="18.4" fill="url(#@pin)" stroke="#e6b252" stroke-width="2.5"/>
        <circle r="11" fill="#462316" stroke="#8b4a1d" stroke-width="2"/>
        ${pin(0,0,8)}
      </g>
      <path d="M-77 -36Q-55 -84 3 -85M79 27Q66 68 29 79" stroke="#fff3b0" stroke-width="2.3" fill="none"/>
    </g>`
  }

  function chassis(){
    return `<g stroke-linejoin="round" stroke-width="3.4">
      <path d="M158 381L376 354L462 373V403L236 437L155 413Z" fill="${wine}"/>
      <path d="M156 375L377 350L466 372L234 409Z" fill="${brass}"/>
      <path d="M156 375L234 403L466 372V385L234 416L156 388Z" fill="${gold}"/>
      <path d="M155 401L236 424L466 391V404L236 439L155 415Z" fill="${brass}"/>
      <path d="M167 418L201 428L196 439L164 429ZM245 438L278 432V443L243 450ZM409 413L446 407L449 418L412 425Z" fill="#402219"/>
      <path d="M244 419L454 389" stroke="#e79d47" stroke-width="2"/>
      ${times(16,i=>`<path d="M${255+i*12} ${412-i*1.68}l-5 8" stroke="#6b361d" stroke-width="1.2"/>`)}
      <path d="M213 321L207 379L271 400L422 377L408 326Z" fill="${jade}"/>
      <path d="M232 345L234 376L270 387L408 366" stroke="${gold}" stroke-width="8" fill="none"/>
      <path d="M195 190L244 174L396 179L447 203L445 322L415 349L257 374L196 349Q181 343 181 327V213Q181 199 195 190Z" fill="${jade}"/>
      <path d="M184 208Q181 191 203 190L254 185L380 177Q399 175 418 185L444 202L241 227Z" fill="${gold}"/>
      <path d="M202 203L247 190L393 183L418 197L242 219Z" fill="#244541" stroke-width="1.9"/>
      <path d="M182 209L244 227L247 363L201 348Q181 343 181 326Z" fill="${wine}"/>
      <path d="M189 217L236 232L238 353L190 337Z" stroke="#e8a843" stroke-width="3" fill="none"/>
      <path d="M245 216L299 208Q308 187 337 184Q368 181 384 198L428 193Q452 190 454 212V313Q456 339 433 346L262 374Q245 377 245 356Z" fill="${brass}"/>
      <path d="M253 224L304 216Q314 195 338 193Q370 189 381 206L425 201Q446 198 446 218V310Q447 332 429 338L266 365Q253 366 253 353Z" fill="${jade}" stroke-width="2.6"/>
      <path d="M261 232L310 225Q320 202 343 201Q368 198 376 215L427 208Q438 209 438 220V312Q438 327 424 331L270 356Q262 356 262 348Z" fill="none" stroke="#dfaf61" stroke-width="2.2"/>
      <path d="M266 246L278 243M269 249L281 246M396 223L426 220M397 225L421 223M300 336L385 325" stroke="#fff6ce" opacity=".45" stroke-width="1"/>
      <g transform="translate(339 267) rotate(-8) scale(.95 1)">
        <circle r="52" fill="#192925" stroke="#af7b35" stroke-width="3"/>
        <circle r="46" fill="${gold}" stroke-width="2.8"/>
        <circle r="40" fill="${wine}" stroke-width="2.4"/>
        ${times(32,i=>`<path transform="rotate(${11.25*i})" d="M0 -37V${i%4?-33:-29}" stroke="#ffce76" stroke-width="2"/>`)}
        <circle r="24" fill="url(#@pin)" stroke-width="2.4"/>
        <path d="M-7 -5L8 -5L44 35Q47 45 34 48L-6 9Z" fill="${brass}" stroke-width="2.8"/>
        ${pin(0,0,9)}
        <path d="M35 33L57 29Q67 28 66 38L61 48L39 49Q30 46 35 33Z" fill="${wine}"/>
        <ellipse cx="60" cy="38" rx="8" ry="10" fill="url(#@pin)"/>
      </g>
      ${times(6,i=>`<g transform="translate(0 ${i*12})"><path d="M399 237L425 233" stroke="#142823" stroke-width="7"/><path d="M399 234L425 230" stroke="#c89951" stroke-width="2"/></g>`)}
      ${times(6,i=>`<path d="M270 ${273+i*10}l12 -2" stroke="#112e2e" stroke-width="4"/>`)}
      ${[[266,235],[271,345],[427,218],[430,320],[339,205],[209,224]].map(a=>pin(...a)).join('')}
      <path d="M256 341L250 252M441 212Q451 234 447 305" stroke="#ffe19b" stroke-width="1.8" fill="none"/>
    </g>`
  }
  function lens(){
    return `<g transform="translate(91 292) rotate(-6)" stroke-width="3">
      <ellipse cx="111" cy="1" rx="29" ry="52" fill="${brass}"/>
      <path d="M18 -35L105 -42Q133 0 105 44L18 35Z" fill="${gold}"/>
      <path d="M46 -34L75 -38Q100 -1 75 39L44 36Z" fill="${wine}"/>
      ${[97,86,78,47,36].map(x=>`<path d="M${x} -42h7q25 43 0 86h-7q19 -44 0 -86Z" fill="${gold}" stroke-width="2.3"/>`).join('')}
      ${times(10,i=>`<path d="M57 ${i*4-11}l30 -2" stroke="#dca456" stroke-width="1.5"/>`)}
      <path d="M0 -57L44 -41Q67 1 44 42L0 57Z" fill="${gold}" stroke-width="3.6"/>
      <ellipse rx="34" ry="59" fill="${brass}" stroke-width="4"/>
      <ellipse rx="28" ry="51" fill="#302319" stroke="#fff0ac" stroke-width="2"/>
      <ellipse class="projector-lens" rx="24" ry="45" fill="url(#@lens)" stroke-width="2.4"/>
      <path d="M-13 -4Q-10 -39 4 -34Q17 -21 -13 -4Z" fill="#f9f5cf" stroke="none" opacity=".77"/>
      <path d="M-5 38Q10 36 17 9" stroke="#95c3a3" stroke-width="3.6" fill="none"/>
      <path d="M-35 -3Q-35 -42 -13 -55" stroke="#fff3b9" stroke-width="2.3" fill="none"/>
    </g>`
  }
  function engraving(id){
    const grad=(key,colors,attrs='',tag='linearGradient')=>`<${tag} id="@${key}" ${attrs}>${colors.map((v,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${v}"/>`).join('')}</${tag}>`
    const across='x1="0" y1="0" x2=".55" y2="1"', radial='radialGradient'
    return `<svg viewBox="0 -15 530 530" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        ${grad('brass',['#985221','#ffdd86','#b06922','#fff1a5','#a15d21'])}
        ${grad('gold',['#7b3716','#f7be57','#fff3b4','#cd893a','#874619','#e6ad51','#613218'],'x2="0" y2="1"')}
        ${grad('wheel',['#a35d24','#ffe69d','#bb7430','#e7ac51','#815126'],across)}
        ${grad('wine',['#cc7546','#9c321e','#611914','#8e2a19','#451615'],across)}
        ${grad('jade',['#91a68b','#416b60','#164642','#123833','#2e5851'],across)}
        ${grad('pin',['#fffae0','#ffc35a','#8e4d1f'],'cx=".3" cy=".25" r=".75"',radial)}
        ${grad('lens',['#a3d1c6','#166766','#142e31','#091a22'],'cx=".32" cy=".33" r=".72"',radial)}
        ${grad('ray',['#f39c1900','#ffbb324a','#ffda608c','#ffe797d8','#ffefb2'])}
        ${grad('glow',['#fffff4','#ffffc1f5','#ffc0395a','#f4821200'],'',radial)}
      </defs>
      <g class="ap-casting" stroke="${dark}" stroke-linecap="round" stroke-linejoin="round">
        ${times(13,i=>`<path d="M${108+26*sin(i*23)} ${437+i*2}q168 ${-13-i*.42} ${321+40*cos(i*15)} -22" stroke="#673414" opacity=".46" fill="none" stroke-width="1.4"/>`)}
        <path d="M223 87L260 80L322 199H287ZM384 136L420 146L383 218H350Z" fill="${gold}" stroke-width="4"/>
        <path d="M124 109C121 187 162 188 224 196L339 218L441 199Q482 186 464 106" fill="none" stroke-width="11"/>
        <path d="M124 109C121 187 162 188 224 196L339 218L441 199Q482 186 464 106" fill="none" stroke="#ffc767" stroke-width="3" stroke-dasharray="2 7"/>
        ${spool(208,96,1)}
        ${spool(395,123,.875)}
        ${chassis()}
        ${lens()}
      </g>
      <g class="ap-radiance">
        <path d="M92 251L-122 222V413L91 332Q115 292 92 251Z" fill="url(#@ray)"/>
        <path d="M89 265L-99 258V364L89 321Z" fill="url(#@ray)" opacity=".67"/>
        <path d="M89 273L-108 289V333L89 307Z" fill="url(#@ray)" opacity=".59"/>
        <ellipse cx="91" cy="292" rx="87" ry="99" fill="url(#@glow)"/>
        <ellipse cx="91" cy="292" rx="18.5" ry="39" fill="#ffffdf" transform="rotate(-6 91 292)"/>
        <ellipse class="ap-flash" cx="91" cy="292" rx="209" ry="202" fill="url(#@glow)"/>
        ${times(23,i=>`<circle class="ap-mote" fill="${i%4?'#fffbdb':'#ac671c'}" r="${.8+(i*31%13)/6}"/>`)}
      </g>
    </svg>`.replaceAll('@',id)
  }
  const {sin,cos}=Math
  class Projector extends HTMLElement{
    connectedCallback(){
      this.hostLink=this.closest('.portal')
      this.media=matchMedia('(prefers-reduced-motion:reduce)')
      this.media.addEventListener('change',this.sync)
      this.observer=new MutationObserver(this.sync)
      for(const node of [document.documentElement,this.hostLink]){
        if(node) this.observer.observe(node,{attributes:true,attributeFilter:['class']})
      }
      this.sync()
    }
    disconnectedCallback(){
      cancelAnimationFrame(this.raf)
      this.observer.disconnect()
      this.media.removeEventListener('change',this.sync)
    }
    sync=()=>{
      cancelAnimationFrame(this.raf)
      this.previous=0
      this.fast=!!this.hostLink?.classList.contains('flying')
      const active=this.fast||this.solo||this.hostLink?.classList.contains('awake')
      if(active&&!this.media.matches&&!this.closest('.reduced'))this.raf=requestAnimationFrame(this.tick)
      else this.paint()
    }
    tick=now=>{
      if(!this.isConnected)return
      if(this.previous)this.time+=Math.min(.065,(now-this.previous)*.001)*(this.fast?3.5:1)
      this.previous=now
      this.paint()
      this.raf=requestAnimationFrame(this.tick)
    }
    paint(){
      this.reels.forEach((el,i)=>el.setAttribute('transform','rotate('+(i*19+this.time*(i?97:78))%360+')'))
      this.motes.forEach((el,i)=>{
        const q=(.083*i+this.time*(.138+.037*(i%4)))%1
        const x=82-q*190, y=292+q*21+sin(i*81.8)*(21+q*46)+8*sin(i+this.time*1.7)
        el.setAttribute('cx',x);el.setAttribute('cy',y)
        el.setAttribute('opacity',sin(q*Math.PI)*(.67+.31*sin(i+this.time*3)))
      })
    }
  }
  customElements.define('atlas-projector',Projector)
  window.AtlasProjector={
    art(single=false){
      const el=document.createElement('atlas-projector')
      el.setAttribute('aria-hidden','true')
      el.solo=single
      if(single)el.classList.add('ap-solo')
      el.innerHTML=engraving('ap'+(++serial)+'-')
      el.reels=el.querySelectorAll('.projector-reel')
      el.motes=el.querySelectorAll('.ap-mote')
      el.time=0
      el.paint()
      return el
    }
  }
})()

