/* The host owns time, routing, stacking and pointer-events. No animation state
   is accumulated here, so dragging a transition backwards retraces each frame. */
(() => {
  'use strict';
  const TAU = 2 * Math.PI;
  const {sin, cos, abs, pow, exp, max, min, sqrt, hypot} = Math;
  const clamp = n => min(1, max(0, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (a, b, v) => {
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  function noise(n) {
    const v = sin(n * 71.771 + 0.836) * 43758.545;
    return v - Math.floor(v);
  }
  function gradient(g, stops) {
    stops.forEach((color, i) => g.addColorStop(i / (stops.length - 1), color));
    return g;
  }
  function radial(c, x, y, r, ...stops) {
    return gradient(c.createRadialGradient(x, y, 0, x, y, r), stops);
  }
  function fill(c, color, w, h, alpha = 1) {
    c.globalAlpha = clamp(alpha);
    c.fillStyle = color;
    c.fillRect(-w, -h, w * 2, h * 2);
    c.globalAlpha = 1;
  }
  function oval(c, x, y, a, b, color, width = 0, tilt = 0) {
    c.beginPath();
    c.ellipse(x, y, a, b, tilt, 0, TAU);
    if (width) stroke(c, color, width);
    else {
      c.fillStyle = color;
      c.fill();
    }
  }
  function stroke(c, color, width) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function haze(c, x, y, r, inner, outer) {
    c.fillStyle = radial(c, x, y, r, inner, outer);
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
  }

  // A small seamless field of pigment. Cached pixels are independent of
  // viewport and time. Moving two octaves past each other gives rolling mist.
  let pigment;
  function texture(c, w, h, offset, alpha) {
    if (typeof OffscreenCanvas === 'undefined') return;
    if (!pigment) {
      const s = 128;
      pigment = new OffscreenCanvas(s, s);
      const ctx = pigment.getContext('2d', {willReadFrequently:true});
      const im = ctx.createImageData(s, s);
      const field = new Float32Array(s * s);
      for (let step = 32; step >= 1; step /= 2) {
        const n = s / step;
        const lattice = Array.from({length:n * n}, (_, i) => noise(n + i) - .5);
        const smooth = Array.from({length:step}, (_, i) => ease(0, step, i));
        const strength = sqrt(step * 2);
        for (let y = 0; y < s; y++) {
          const row = Math.floor(y / step), r = row * n, rr = ((row + 1) % n) * n;
          const fy = smooth[y % step];
          for (let x = 0; x < s; x++) {
            const col = Math.floor(x / step), j = (col + 1) % n;
            const fx = smooth[x % step];
            const a = mix(lattice[r + col], lattice[r + j], fx);
            const b = mix(lattice[rr + col], lattice[rr + j], fx);
            field[y * s + x] += mix(a, b, fy) * strength;
          }
        }
      }
      for (let i = 0; i < field.length; i++) {
        im.data.set([255, 238, 193, 110 + field[i] * 32 + noise(i) * 30], i * 4);
      }
      ctx.putImageData(im, 0, 0);
    }
    c.globalAlpha = clamp(alpha);
    c.drawImage(pigment, -w * (1.5 + offset), -h * 1.3, w * 3, h * 2.6);
    c.globalAlpha = 1;
  }

  function stars(c, w, h, t, count) {
    for (let i = 0; i < count; i++) {
      const d = noise(i * 7);
      const x = (noise(i * 7 + 1) - .5) * w * (1.9 + .1 * t * d);
      const y = (noise(i * 7 + 2) - .5) * h * (1.9 + .1 * t * d);
      const r = .4 + 1.7 * pow(d, 5);
      c.globalAlpha = (.52 + .26 * sin(i + t * 4)) * d;
      c.fillStyle = '#ffe6ab';
      c.fillRect(x, y, r, r);
      if (d > .96) haze(c, x, y, r * 4, '#f5c36588', '#d68a2e00');
    }
    c.globalAlpha = 1;
  }

  // Several engraved ridgelines. Near slopes move faster than distant peaks.
  function ridges(c, w, u, t, colors) {
    for (let k = 0; k < colors.length; k++) {
      const zoom = 1 + t * (.065 + k * .08);
      const points = [];
      for (let i = -130; i <= 130; i++) {
        const x = i * w / 130;
        const z = x / (zoom * u);
        const mountain = .2 + .056 * sin(10 * z + k * 3) +
          .038 * cos(27 * z + k) + .023 * sin(49 * z - k) + .011 * sin(101 * z + k * 2);
        const y = u * (.009 + k * .016 - mountain * ease(.025, .35 + k * .13, abs(z)) * zoom
          - .013 * noise(i + 441 * k));
        points.push([x, y]);
      }
      c.beginPath();
      for (const [x, y] of points) c.lineTo(x, y);
      c.lineTo(w, u); c.lineTo(-w, u);
      c.fillStyle = colors[k]; c.fill();
      c.beginPath();
      for (const [x, y] of points) c.lineTo(x, y);
      stroke(c, '#ffe7a965', .9);
      c.beginPath();
      points.forEach(([x, y], i) => {
        if (y > 0) return;
        const size = min(-y, u * (.01 + .068 * noise(i + k)));
        c.moveTo(x, y + 2); c.lineTo(x - size * .72, y + size);
      });
      stroke(c, '#38251d33', 1.1);
    }
  }

  function games(c, w, h, u, t, p) {
    c.save();
    c.translate(0, -u * .055);
    fill(c, gradient(c.createLinearGradient(0, -.57 * u, 0, .1 * u),
      ['#3d5956', '#b09d79', '#f5cea0', '#ffe8b9']), w, h * 1.2);
    texture(c, w, h, t * .07, .25);
    const sun = -.125 * u, r = (.049 + .018 * t) * u;
    haze(c, 0, sun, r * 4.7, '#fff7caca', '#f9c15300');
    oval(c, 0, sun, r, r, '#fff3c9');
    for (const f of [1.14, 1.52, 1.56, 2.36]) oval(c, 0, sun, r * f, r * f, '#fff6bb95', .8);
    ridges(c, w, u, t, ['#c19c76', '#977c62', '#666753', '#35453f']);
    c.fillStyle = gradient(c.createLinearGradient(0, 0, 0, .54 * u),
      ['#d8c08d', '#66694c', '#283e33', '#121e1b']);
    c.fillRect(-w, 0, w * 2, h * 1.3);

    // Tiles are fixed in road coordinates. Project the same edge for both
    // neighbours; the path curves only beyond the travelling camera.
    const travel = t * 2.05;
    const at = z => {
      const y = .54 * u / z;
      const x = u * sin(.91 * z + travel * .75 - 2.6) * .15 *
        ease(.72, 2.62, z) * (1 - ease(3.6, 13, z));
      return [x, y, .98 * y];
    };
    const track = [];
    // Subdivide bends along depth between tile boundaries.
    for (let i = 192; i >= 0; i--) {
      const z = i * .125 - travel;
      if (z < .23) break;
      track.push([...at(z), Math.floor(i / 4)]);
    }
    const quad = (a, b, l, r) => {
      c.moveTo(a[0] + a[2] * l, a[1]);
      c.lineTo(a[0] + a[2] * r, a[1]);
      c.lineTo(b[0] + b[2] * r, b[1]);
      c.lineTo(b[0] + b[2] * l, b[1]); c.closePath();
    };
    for (const [size, color] of [[1.06, '#1d231f'], [1.039, '#c5a36a'], [1.022, '#342c22'], [1, '#e5d3ab']]) {
      c.beginPath();
      for (let i = 1; i < track.length; i++) quad(track[i-1], track[i], -size, size);
      c.fillStyle = color; c.fill();
    }
    c.beginPath();
    for (let i = 1; i < track.length; i++) {
      for (let k = track[i][3] % 2; k < 6; k += 2) {
        quad(track[i-1], track[i], k / 3 - 1, (k + 1) / 3 - 1);
      }
    }
    c.fillStyle = gradient(c.createLinearGradient(0, 0, 0, u * .48),
      ['#b09c78', '#514834', '#272826', '#171e1d']); c.fill();
    // A pair of cypress groves, foreshortened by distance.
    for (let i = 16; i >= 0; i--) {
      const z = i * .62 + 1.9 - travel;
      if (z <= .35) continue;
      const [x, y, half] = at(z);
      for (const sign of [-1, 1]) {
        const a = x + sign * half * (1.27 + .32 * noise(i * sign));
        const b = y * (.46 + .58 * noise(92 + i * sign));
        c.fillStyle = '#28372c';
        c.fillRect(a - b * .012, y - b * .4, b * .024, b * .4);
        oval(c, a, y - b * .58, b * .072, b * .47, '#25392f', 0, sign * .035);
        oval(c, a - sign * b * .032, y - b * .62, b * .015, b * .33, '#ac905158', 0, sign * .035);
      }
    }
    const fog = ease(.46, .69, p);
    const mist = gradient(c.createLinearGradient(0, -.18 * u, 0, .18 * u),
      ['#f8e3b600', '#f8e3b62b', '#ffe6bcff', '#ead09d26', '#ccb48b00']);
    fill(c, mist, w, h);
    fill(c, '#dfc7a3', w, h * 1.2, fog);
    texture(c, w, h, .2 - t * .4, .12 + .72 * fog);
    c.restore();
  }

  function thought(c, w, h, u, t, p) {
    // Two skies separated by the undulating bevel of the looking-glass.
    const reach = (.4 + .24 * t) * u, r = u * (.04 + .03 * t);
    fill(c, radial(c, reach * .53, -r, u, '#3b6662', '#152f35', '#09191e', '#060c11'), w, h);
    stars(c, w, h, t, 400);
    haze(c, reach * .53, -r, r * 3.4, '#c3e5da50', '#bfe8d400');
    oval(c, reach * .53, -r, r, r, '#e0dbb1');
    oval(c, reach * .53 + .34 * r, -1.21 * r, .94 * r, .94 * r, '#365a57');
    for (let i = 0; i < 3; i++) {
      const d = r * (1.46 + i * .1);
      c.beginPath();
      c.arc(reach * .53, -r, d, .12 + t * .31, 4.65 + t * .31);
      stroke(c, '#eadfa66e', i === 1 ? 1.33 : .66);
    }
    const bend = (f, a) => {
      c.beginPath();
      c.moveTo(f, -h);
      c.bezierCurveTo(f + a, -h * .26, f - a, h * .26, f, h);
    };
    const a = sin(t * 3.3 + .6) * .44 * u;
    c.save();
    bend(0, a); c.lineTo(-w, h); c.lineTo(-w, -h); c.closePath(); c.clip();
    fill(c, radial(c, -reach * .53, -r, u, '#fff5ce', '#ebb46c', '#975138', '#39282a'), w, h);
    oval(c, -reach * .53, -r, r, r, '#fffce4');
    for (let i = 1; i <= 5; i++) {
      oval(c, -reach * .53, -r, r * (1 + i * .21), r * (1 + i * .21), '#ffe8a781', .9);
    }
    // Galvanic curves on the sun's rim, like a gilded astrolabe.
    for (let i = 0; i < 24; i++) {
      const q = TAU * i / 24 + .37 * t;
      const x = -reach * .53, y = -r;
      c.beginPath();
      c.moveTo(x + 1.48 * r * cos(q), y + 1.48 * r * sin(q));
      const k = i % 2 ? 2.32 : 2.8;
      c.bezierCurveTo(x + 1.81 * r * cos(q + .2), y + 1.81 * r * sin(q + .2),
        x + 2 * r * cos(q - .12), y + 2 * r * sin(q - .12), x + k * r * cos(q), y + k * r * sin(q));
      stroke(c, '#fff4c193', i % 2 ? .8 : 1.3);
    }
    c.restore();
    texture(c, w, h, t * .17, .13);
    for (let i = -12; i <= 12; i++) {
      bend(i * u * .003, a + i * u * .028 * cos(t * 3));
      stroke(c, i === 0 ? '#fff0b7' : '#ffeabe39', i === 0 ? 2 : 1.1);
    }
    const arch = u * (.14 + .34 * t + 1.98 * pow(t, 4));
    const brass = gradient(c.createLinearGradient(-arch, 0, arch, 0),
      ['#fbc779', '#805333', '#fff6b7', '#b78948', '#ffe4a0']);
    for (const [f, color, width] of [[1.02, '#422a22', .105], [1, brass, .044], [.955, '#fff1bb', .007],
      [1.079, brass, .009], [.908, '#f5d8a2b0', .004]]) {
      oval(c, 0, 0, arch * f, arch * 1.32 * f, color, max(.8, width * arch));
    }
    for (let i = 0; i < 96; i++) {
      const q = TAU * i / 96;
      oval(c, cos(q) * arch * 1.044, sin(q) * arch * 1.32 * 1.044,
        arch * .014, arch * .006, '#e5bf71', 0, q + Math.PI / 2);
    }
    // Folded leaves rotate about their stems, exposing the dark reverse.
    for (let i = 0; i < 48; i++) {
      const d = noise(i * 11), q = i * 19 + t * (1.6 + d * 3);
      const x = (noise(i * 11 + 1) - .5) * w * (1.08 + t) + .086 * u * sin(q);
      const y = (noise(i * 11 + 2) - .62 + t * (.17 + .33 * d)) * h * 1.45;
      const size = u * (.004 + .019 * d * d) * (1 + .34 * t);
      c.save(); c.translate(x, y); c.rotate(q);
      c.scale(size, size * (.1 + .9 * abs(sin(q * 1.7))));
      for (const side of [-1, 1]) {
        c.beginPath(); c.moveTo(-1, 0); c.quadraticCurveTo(0, .94 * side, 1, -.13);
        c.fillStyle = side > 0 ? (i % 3 ? '#f0be69' : '#bf5931') : (i % 3 ? '#9e6030' : '#6d3327');
        c.fill();
      }
      c.restore();
    }
    fill(c, radial(c, 0, 0, u, '#ffeabb', '#d0b07c', '#826343'), w, h, .91 * ease(.52, .72, p));
  }

  function music(c,w,h,u,t,p){
    // Five plucked strings turn on their axes and touch the water one by one.
    // Both sites draw exactly the same night sky at the navigation seam.
    const fall=ease(.28,.64,p),water=.085*u,moonY=-u*.178
    fill(c,gradient(c.createLinearGradient(0,-h*.65,0,h*.58),
      ['#020a1d','#102c43','#1d4857','#062536','#04121d']),w,h)
    stars(c,w,h,t*.3,305)
    const r=u*(.029+.053*fall)
    haze(c,0,moonY,r*3.25,'#ffe9a890','#ffdb7a00')
    oval(c,0,moonY,r,r,'#ffedc4')
    for(let i=0;i<4;i++){
      const k=1.16+i*.25
      oval(c,0,moonY,r*k,r*k,'#f5d69e42',.8)
    }
    c.fillStyle=gradient(c.createLinearGradient(0,water,0,h*.55),['#173f50','#092638','#02111c'])
    c.fillRect(-w,water,2*w,h)
    for(let i=0;i<90;i++){
      const v=i/90,xx=(noise(i)-.5)*u*(.09+.2*v),yy=water+v*v*h*.65
      c.globalAlpha=.4+.26*sin(1.4*i+t*6)
      c.fillStyle='#ffe5a3';c.fillRect(xx,yy,u*(.01+.043*noise(i+39)),.55+v)
    }
    c.globalAlpha=1
    for(let i=0;i<5;i++){
      const x=(i-2)*u*(.046+.064*fall),hit=.414+i*.042
      const pluck=ease(.21+i*.033,hit,p),touch=ease(hit-.094,hit,p)
      const yy=mix(-u*.04,water,touch)
      c.save();c.translate(x,yy)
      c.rotate(-.5*Math.PI*touch)
      c.globalAlpha=1-ease(hit,hit+.058,p)
      const len=.45*u*(1-.94*touch)
      c.beginPath();c.moveTo(0,-len)
      const dx=sin(pluck*11)*.042*u*pluck
      c.bezierCurveTo(dx,-len*.42,-dx,len*.32,0,len)
      stroke(c,'#f9c465',1.45+.9*pluck)
      haze(c,0,0,u*.065,'#ffd988bc','#ffc54800')
      c.restore()
      if(p>=hit){
        const a=ease(hit,hit+.42,p)
        c.save();c.globalAlpha=.83*(1-a)
        for(let j=0;j<4;j++){
          const radius=(.02+a*.73)*u*(1-j*.11)
          oval(c,x,water,radius,radius*.23,'#ffd08388',1.3-j*.2)
        }
        c.restore()
      }
    }
    texture(c,w,h,t*.024,.07)
  }
  function cinema(c,w,h,p,x,y,back){
    const cx=mix(x??w*.5,w*.5,ease(.17,.63,p)), cy=mix(y??h*.5,h*.5,ease(.17,.63,p));
    const r=hypot(w,h), k=ease(.13,.655,p);
    const a=1-ease(.68,1,p);
    if(!a)return;
    if(p<.64){
      c.fillStyle='#0b0604';c.globalAlpha=.64*ease(.12,.34,p);c.fillRect(0,0,w,h);
      c.globalAlpha=.72*sin(Math.PI*k);c.globalCompositeOperation='lighter';
      const beam=c.createLinearGradient(cx,cy,0,h*.45);
      beam.addColorStop(0,'#ffe9ad');beam.addColorStop(1,'#d7913e00');
      c.beginPath();c.moveTo(cx,cy);
      c.lineTo(0,cy-cx*(.31+.97*k));c.lineTo(0,cy+cx*(.24+.92*k));c.closePath();
      c.fillStyle=beam;c.fill();c.globalCompositeOperation='source-over';
    }
    const rad=max(1,r*(.019+.86*k*k));
    const cone=radial(c,cx,cy,rad,'#fff8e7','#ffe9b9','#e9bd78','#d7973900');
    c.fillStyle=cone;c.globalAlpha=a*ease(.125,.22,p);c.fillRect(0,0,w,h);
    c.globalAlpha=a*ease(.4,.639,p);
    c.fillStyle=radial(c,w*.5,h*.5,r*.67,'#fff5d6','#ead4a9','#ad865a','#39281e');
    c.fillRect(0,0,w,h);
    if(p<.61){
      c.globalAlpha=.41*sin(Math.PI*k);
      for(let i=0;i<46;i++){
        const m=noise(i),q=TAU*noise(i+32), z=r*(.046+.51*k)*m;
        oval(c,cx+cos(q)*z,cy+sin(q)*z,1+1.6*m,1+1.6*m,'#fff2c7');
      }
    }
  }

  function gravity(c, w, h, u, t, p) {
    fill(c, radial(c, 0, 0, u, '#4f3725', '#171811', '#0b1112', '#040608'), w, h);
    stars(c, w, h, t, 610);
    const core = (.071 + .068 * t + .53 * pow(t, 5)) * u;
    haze(c, 0, 0, core * 2.86, '#ffbd779c', '#a4512100');
    c.rotate(-.25 - .23 * t);
    // Fine, curved star trails tighten and disappear behind the photon ring.
    for (let i = 0; i < 470; i++) {
      const d = noise(i * 3 + 1);
      const v = (d + 1 - t * .36) % 1;
      const r = core * .88 + v * v * hypot(w, h) * .72;
      const q = i * 2.39996 + 2.45 / (v + .39) - .36 * t;
      const length = (.006 + .11 * pow(1 - v, 3)) * (.21 + noise(i * 3 + 2));
      c.globalAlpha = sin(v * Math.PI) * .8;
      c.beginPath(); c.ellipse(0, 0, r, r * (.58 + .38 * d), 0, q, q + length);
      stroke(c, i % 3 ? '#c49050' : '#ffde8f', .32 + 1.33 * noise(i * 3));
    }
    c.globalAlpha = 1;
    const band = gradient(c.createLinearGradient(-u, 0, u, 0),
      ['#9a512000', '#b37035', '#fff6c1', '#f2b558', '#65312100']);
    // The far face arches over the shadow. The near face crosses in front.
    for (const face of [-1, 1]) {
      if (face === 1) {
        c.globalAlpha = 1;
        oval(c, 0, 0, core, core, '#030506');
        for (const [f, color, width] of [[1, '#f5bc60', .024], [1.05, '#fbeaaa', .011], [1.12, '#d88940a6', .009]]) {
          oval(c, 0, 0, core * f, core * f, color, max(.85, core * width));
        }
      }
      for (let i = 0; i < 37; i++) {
        const v = i / 36;
        c.beginPath();
        for (let j = -96; j <= 96; j++) {
          const x = u * j / 96, z = x / core;
          const warp = exp(-z * z / (1.55 + v));
          const y = face * core * ((face < 0 ? 1 : .48) * warp + v * .39 + .054 +
            .035 * sin(z * 2 + v * 6 - t * 3.8) + .013 * noise(i));
          c.lineTo(x, y);
        }
        c.globalAlpha = (.18 + .6 * pow(1 - v, 2)) * (.36 + .64 * noise(i * 21));
        stroke(c, band, max(1, core * .022));
      }
    }
    c.globalAlpha = 1;
    haze(c, -core * 1.06, -.28 * core, core * .72, '#ffd176ba', '#d4772900');
    c.resetTransform();
    c.globalAlpha = ease(.5, .67, p);
    c.fillStyle = '#030506'; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
    c.globalAlpha = 1;
  }

  const scenes = {games, thought, music, cinema, void:gravity};
  function clear(canvas) {
    const c = canvas.getContext('2d');
    c.save(); c.resetTransform();
    c.clearRect(0, 0, canvas.width, canvas.height); c.restore();
  }
  function draw(canvas, id, progress, x, y, back = false) {
    const w = max(1, window.innerWidth), h = max(1, window.innerHeight);
    const dpr = min(1.6, window.devicePixelRatio || 1);
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    clear(canvas);
    const p = clamp(progress);
    if (p <= (id==="cinema"? .124 : .18) || p >= 1 || !Object.hasOwn(scenes, id)) return;
    const c = canvas.getContext('2d');
    const travel = clamp((p - .18) / .52) + .08 * (1 - exp(-max(0, p - .7) * 24));
    const drift = ease(.18, .54, p);
    const cx = mix(Number.isFinite(x) ? x : w / 2, w / 2, drift);
    const cy = mix(Number.isFinite(y) ? y : h / 2, h / 2, drift);
    const reach = hypot(max(cx, w - cx), max(cy, h - cy)) + 2;
    const u = min(h, 1.16 * w);
    c.save();
    c.setTransform(W / w, 0, 0, H / h, 0, 0);
    if(id==='cinema'){
      cinema(c,w,h,p,x,y,back);
      c.restore();
      return;
    }
    c.translate(cx, cy);
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    const radius = (.034 * u + 1.48 * reach * ease(.18, .56, p));
    c.save();
    if (radius < reach) {
      c.beginPath(); c.arc(0, 0, radius + 1, 0, TAU); c.clip();
    }
    scenes[id](c, w, h, u, travel, p);
    c.restore();
    if (p < .56 || p > .72) {
      c.globalCompositeOperation = 'destination-in';
      if (p < .56) {
        const vignette = c.createRadialGradient(0, 0, radius * .69, 0, 0, radius);
        vignette.addColorStop(0, '#000'); vignette.addColorStop(.54, '#0009');
        vignette.addColorStop(1, '#0000');
        c.fillStyle = vignette;
        c.globalAlpha = ease(.18, .31, p);
      } else {
        c.fillStyle = '#000';
        c.globalAlpha = 1 - ease(.72, 1, p);
      }
      c.fillRect(-cx - 1, -cy - 1, w + 2, h + 2);
    }
    c.restore();
  }
  window.AtlasFlight = {draw, clear};
})();
