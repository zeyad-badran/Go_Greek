// Our Story opening: a moving sea (WebGL), drifting sailboats, and coconut falling from the hand onto the yogurt.
(() => {
  const sec = document.querySelector('.sea'); if (!sec) return;
  const $ = s => sec.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, rtl = document.dir === 'rtl', HORIZON = .43;
  const water = $('.sea-water'), flakes = $('.sea-flakes'), hand = $('.sea-hand img'), boats = [...sec.querySelectorAll('.sea-boats img')];

  // ── Sea
  const gl = water.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); let U;
  const FS = `precision highp float; uniform vec2 r; uniform float t, hz, side;
  float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float w(vec2 p,float far){float v=0.,a=.5;mat2 m=mat2(1.6,1.1,-1.1,1.6);vec2 d=vec2(t*.22,t*.34);for(int i=0;i<6;i++){v+=a*n(p+d);p=m*p;d=d.yx*1.25;a*=mix(.47,.4,far);}return v;}
  void main(){
    vec2 q=gl_FragCoord.xy/r; float y=1.-q.y, x=(q.x-.5)*r.x/r.y; vec3 c;
    vec3 top=vec3(.21,.47,.72), low=vec3(.73,.85,.91);
    if(y<hz){ float k=y/hz; c=mix(top,low,pow(k,1.5));
      float cl=n(vec2(x*1.6+t*.012,y*9.))*.6+n(vec2(x*4.+t*.02,y*22.))*.3+n(vec2(x*11.,y*50.))*.1; c=mix(c,vec3(.93,.96,.98),smoothstep(.5,.85,cl)*.34*smoothstep(.1,.75,k)); }
    else { float d=(y-hz)/(1.-hz), z=1./(d+.05), far=smoothstep(2.,20.,z); vec2 p=vec2(x*z*1.7,z*3.);
      float e=.02+.012*z, a=w(p,far), dx=(w(p+vec2(e,0),far)-a)/e, dy=(w(p+vec2(0,e),far)-a)/e; float s=dy*.55+dx*.25;
      vec3 deep=mix(vec3(.03,.20,.40),vec3(.12,.43,.63),pow(1.-d,1.7)); float patchy=n(vec2(x*2.+t*.03,d*7.));
      deep=mix(deep,vec3(.09,.40,.52),patchy*.35);
      c=deep+vec3(.30,.40,.44)*s*.27*(1.-far*.5); c=mix(c,low,smoothstep(.12,0.,d)*.42);
      float path=exp(-pow((x-side*(.42-.25*d))*(1.9-d*.7),2.)); float g=smoothstep(.72-.3*path,1.35-.3*path,s+a*.5-.1); c+=vec3(1.,.96,.86)*g*path*(.5+.12*far); }
    float ln=smoothstep(.004,0.,abs(y-hz)); c=mix(c,low,ln*.35); c+=(h(gl_FragCoord.xy+fract(t))-.5)*.012; gl_FragColor=vec4(c,1.); }`;
  if (gl) { const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (gl.getProgramParameter(p, gl.LINK_STATUS)) { gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); const at = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0); U = n => gl.getUniformLocation(p, n); U = { r: U('r'), t: U('t'), hz: U('hz'), side: U('side') }; } }
  if (!U) water.style.display = 'none';

  // ── Sizes. The water is drawn a little softer than the screen on purpose: it saves battery.
  let W, H, u, dpr, sharpness = 1; const ctx = flakes.getContext('2d');
  const size = () => { W = sec.clientWidth; H = sec.clientHeight; const q = Math.min(devicePixelRatio || 1, 1.5) * sharpness; water.width = W * q; water.height = H * q; dpr = Math.min(devicePixelRatio || 1, 2); flakes.width = flakes.clientWidth * dpr; flakes.height = flakes.clientHeight * dpr; u = flakes.width / 1940; if (gl) gl.viewport(0, 0, water.width, water.height); };

  // ── Boats: x start, depth 0–1 below the horizon, speed
  const fleet = [[.13, .10, .0022], [.36, .2, -.0032], [.52, .06, .0016]];
  const sail = t => boats.forEach((b, i) => { const [x, d, v] = fleet[i], h = Math.min(H, W * 1.15) * (.07 + d * .8), span = 1.2, px = ((((rtl ? 1 - x : x) + v * t + .1) % span + span) % span - .1) * W, y = H * (HORIZON + d * (1 - HORIZON)) + Math.sin(t * .9 + i * 2) * h * .012; b.style.cssText = `visibility:visible;height:${h}px;transform:translate(${px}px,${y - h * .96}px) rotate(${Math.sin(t * .7 + i * 1.7) * 1.6}deg);filter:brightness(1.25) saturate(.5)`; });

  // ── Coconut, in source-photo pixels
  const pic = new Image(); pic.src = flakes.dataset.src; const from = rtl ? 900 : 1040, tip = rtl ? 990 : 1060; let bits = [], next = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const drop = () => { const x = from + rnd(-32, 42); bits.push({ x, y: rnd(655, 685), vx: rnd(-26, 26) + (tip - from) * .25, vy: rnd(10, 70), a: rnd(0, 6.3), va: rnd(-4, 4), s: rnd(.55, 1.05), k: Math.random() * 6 | 0, f: rnd(2, 5), life: 1, miss: Math.random() < .3 }); };
  const top = x => { const o = Math.abs(x - tip + 20); return o < 60 ? 900 + o * .5 : 930 + (o - 60) * 1.9; };
  const fall = (dt, t) => { const pinch = Math.sin(t * 1.1) > -.35; if (pinch && t > next) { drop(); if (Math.random() < .4) drop(); next = t + rnd(.05, .2); }
    bits = bits.filter(b => { if (b.rest) { b.life -= dt * .45; return b.life > 0; } b.vy = Math.min(b.vy + 620 * dt, 640); b.x += (b.vx + Math.sin(t * b.f + b.a) * 26) * dt; b.y += b.vy * dt; b.a += b.va * dt; if (!b.miss && b.y > top(b.x) + 22) b.rest = 1; if (b.miss && b.y > 1300) b.life -= dt * 2.4; return b.y < 1880 && b.life > 0; }); };
  const paint = () => { ctx.clearRect(0, 0, flakes.width, flakes.height); if (!pic.naturalWidth) return; for (const b of bits) { ctx.save(); ctx.globalAlpha = Math.min(1, b.life * 1.6); ctx.translate(b.x * u, b.y * u); ctx.rotate(b.a); ctx.scale(1, b.rest ? .8 : .45 + .55 * Math.abs(Math.cos(b.a * 1.3))); const s = 48 * b.s * u; ctx.drawImage(pic, b.k * 48, 0, 48, 48, -s / 2, -s / 2, s, s); ctx.restore(); } };

  const frame = t => { if (U) { gl.uniform2f(U.r, water.width, water.height); gl.uniform1f(U.t, t); gl.uniform1f(U.hz, HORIZON); gl.uniform1f(U.side, rtl ? .9 : -.9); gl.drawArrays(gl.TRIANGLES, 0, 3); water.classList.add('on'); } sail(t); paint(); };
  size(); if (!calm) frame(20); let raf = 0, last = 0, clock = 20, seen = true, slow = 0, n = 0; const START = clock + 2;
  if (calm) { const still = () => { size(); frame(20); }; for (let i = 0; i < 90; i++) fall(1 / 60, 22 + i / 60); pic.onload = still; addEventListener('resize', still); return still(); }
  const tick = now => { raf = requestAnimationFrame(tick); const real = (now - last) / 1000, dt = Math.min(real, .05); last = now; clock += dt;
    // slower devices get a softer sea instead of a jerky one
    if (n++ > 20 && real < .5) { slow = slow * .95 + real * .05; if (slow > .028 && sharpness > .4 && n > 60) { sharpness *= .72; n = 0; slow = 0; size(); } }
    if (clock > START) fall(dt, clock); hand.style.rotate = `${Math.sin(clock * 1.1) * .55}deg`; hand.style.translate = `0 ${Math.sin(clock * 2.2) * .5}%`; frame(clock); };
  const run = () => { const on = seen && !document.hidden; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } if (!on && raf) { cancelAnimationFrame(raf); raf = 0; } };
  new IntersectionObserver(e => { seen = e[0].isIntersecting; run(); }).observe(sec); document.addEventListener('visibilitychange', run); addEventListener('resize', size); run();
})();
