// The moving print behind the hero, About and Contact, and behind each case study opening.
// Two halftone inks over a slow gradient, with a horizon of drifting folder tabs.
// <canvas data-scene="rose|dusk|blush"> picks a palette. Without WebGL the CSS gradient shows instead.
// It draws only while on screen, and holds one still frame for visitors who prefer less motion.

(() => {
  const SCENES = {
    //        top        bottom     light ink  dark ink   centre     centre amount, tabs, ink strength
    rose:  { a:"#D09A8E", b:"#BC8596", hi:"#F6DDD0", lo:"#A06A80", c:"#6A4451", k:.90, tabs:1, ink:.74, t0:64 },
    dusk:  { a:"#38242F", b:"#5A3A4B", hi:"#C08F9C", lo:"#241720", c:"#2E1D27", k:.62, tabs:0, ink:.50, t0:210 },
    blush: { a:"#F3E6DC", b:"#EEE3DA", hi:"#DDB3AE", lo:"#E8CBBE", c:"#F5ECE4", k:.72, tabs:0, ink:.62, t0:95 }
  };
  const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FRAG = `precision highp float;
uniform vec2 R,M;uniform float T,S,K,TABS,INK,HOLD,FLOW;uniform vec3 A,B,HI,LO,C;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<3;i++){v+=a*n(p);p=mat2(.8,.6,-.6,.8)*p*2.03+7.1;a*=.48;}return v;}
// slow folded currents, stretched sideways
float field(vec2 q){vec2 p=q*vec2(1.55,3.0);float t=T*.035;
  vec2 w=vec2(fbm(p+vec2(t,-t*.6)),fbm(p+vec2(4.2-t*.7,1.3+t*.5)));
  return fbm(p*.9+w*1.9+vec2(-t*.8,t*.3));}
// round printed dots on a turned grid; g is the size of one cell in pixels
vec3 cell(vec2 px,float g,float an){float s=sin(an),c=cos(an);mat2 m=mat2(c,-s,s,c);vec2 r=m*px/g;vec2 id=floor(r)+.5;return vec3(id*m*g,length(r-id));}
float dots(float d,float tone,float g){float r=.72*sqrt(clamp(tone,0.,1.));return smoothstep(r+.7/g,r-.7/g,d)*step(.004,tone);}
// the outline of a row of folder tabs
float tabLine(float x,float w,float ht){float u=fract(x/w);return ht*smoothstep(0.,.035,u)*(1.-smoothstep(.34,.45,u));}
void main(){
  vec2 px=gl_FragCoord.xy/S;vec2 res=R/S;float asp=res.x/res.y;vec2 uv=px/res;vec2 go=vec2(FLOW*.10,-FLOW*1.15);vec2 q=vec2((uv.x-.5)*asp,uv.y)+go;
  float f=field(q);
  vec3 col=mix(B,A,smoothstep(0.,1.,uv.y+(f-.5)*.5));
  col=mix(col,HI,smoothstep(.56,.86,f)*.30*INK);
  // a quiet, deeper pool behind the words
  vec2 e=vec2((uv.x-.5)*min(asp,1.75)/1.18,(uv.y-.55)/.56);float pool=exp(-pow(dot(e,e),1.15)*2.4)*K;
  col=mix(col,C,pool);
  // light ink
  float g=5.;vec3 k=cell(px,g,.38);vec2 cq=vec2((k.x/res.x-.5)*asp,k.y/res.y)+go;float fc=field(cq);
  float nr=exp(-pow(length(k.xy-M)/130.,2.))*HOLD;
  float quiet=1.-smoothstep(.12,.66,pool);
  float tone=(.42*smoothstep(.50,.56,fc+nr*.14)+.58*smoothstep(.58,.80,fc+nr*.14))*max(quiet,0.);
  col=mix(col,HI,dots(k.z,tone*.86,g)*INK);
  // dark ink on a second angle, where the light falls away
  vec3 k2=cell(px,g,1.18);float t2=smoothstep(.47,.27,fc)*max(quiet,0.);
  col=mix(col,LO,dots(k2.z,t2*.5,g)*INK*.75);
  // horizon: a few rows of folder tabs in the mist, each nearer one lighter
  if(TABS>.5){
    for(int i=0;i<3;i++){float fi=float(i);
      float w=mix(430.,620.,fi/2.)*mix(.6,1.,smoothstep(380.,1200.,res.x));
      float sway=(n(vec2(px.x*.0022+fi*9.,T*.04+fi))-.5)*34.;
      float edge=max(res.y*.215,150.)-fi*46.+sway+tabLine(px.x+fi*263.+T*(4.-fi)*(mod(fi,2.)<.5?1.:-1.)+1000.,w,34.);
      edge+=(-(150.+res.y*.10)*smoothstep(.02,.24,FLOW)+(150.+res.y*.13)*smoothstep(.56,.78,FLOW))*(1.+fi*.12);
      float d=edge-px.y;float inside=smoothstep(-1.4,1.4,d);
      vec3 lay=mix(mix(B,HI,.12),mix(HI,A,.18),fi/2.);
      vec3 kk=cell(px,g,.38+fi*.3);
      float lit=dots(kk.z,.75*exp(-max(d,0.)/34.)+smoothstep(.5,.8,fc)*.3,g);
      vec3 c2=mix(lay,HI,lit*.55);
      float mist=mix(.50,.86,fi/2.);
      col=mix(col,c2,inside*mist);
    }}
  // paper grain, redrawn a few times a second
  float gr=h(mod(floor(gl_FragCoord.xy)+floor(T*9.)*vec2(37.,91.),977.)*.713);
  col+=(gr-.5)*.06;
  gl_FragColor=vec4(col,1.);
}`;
  const hex = s => [1,3,5].map(i => parseInt(s.slice(i,i+2),16)/255);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll("canvas[data-scene]").forEach(cv => {
    const scene = SCENES[cv.dataset.scene];
    const gl = cv.getContext("webgl", { antialias:false, alpha:false, powerPreference:"low-power" });
    if (!gl) { cv.style.display = "none"; return; }
    const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, make(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.style.display = "none"; return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr,"p"), 2, gl.FLOAT, false, 0, 0);
    const u = n => gl.getUniformLocation(pr, n);
    [["A",scene.a],["B",scene.b],["HI",scene.hi],["LO",scene.lo],["C",scene.c]].forEach(([n,v]) => gl.uniform3fv(u(n), hex(v)));
    gl.uniform1f(u("K"), scene.k); gl.uniform1f(u("TABS"), scene.tabs); gl.uniform1f(u("INK"), scene.ink);
    const uR=u("R"), uT=u("T"), uS=u("S"), uM=u("M"), uH=u("HOLD"), uF=u("FLOW");

    let scale = Math.min(devicePixelRatio || 1, 1.5), seen = false, raf = 0, last = 0, clock = scene.t0, slow = 0;
    const at = [0,0], to = [0,0]; let hold = 0, holdTo = 0;
    const draw = () => { gl.uniform1f(uT, clock); gl.uniform2f(uM, at[0], at[1]); gl.uniform1f(uH, hold); gl.uniform1f(uF, cv.flow ?? (cv.closest(".opening") ? .46 : 0)); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const size = () => {
      const w = Math.round(cv.clientWidth*scale), h = Math.round(cv.clientHeight*scale);
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0,0,w,h); }
      gl.uniform2f(uR, w, h); gl.uniform1f(uS, scale); draw();
    };
    const tick = now => {
      raf = requestAnimationFrame(tick);
      const gap = now - last; if (gap < 32) return;           // about 30 frames a second is plenty
      if (last && gap > 70 && gap < 400 && ++slow > 12 && scale > .75) { scale = .75; slow = 0; size(); }
      clock += Math.min(gap, 60)/1000; last = now;
      at[0] += (to[0]-at[0])*.08; at[1] += (to[1]-at[1])*.08; hold += (holdTo-hold)*.06;
      draw();
    };
    const run = () => { const go = seen && !calm.matches && !document.hidden; if (go && !raf) { last = 0; raf = requestAnimationFrame(tick); } else if (!go && raf) { cancelAnimationFrame(raf); raf = 0; } };
    new ResizeObserver(size).observe(cv);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(cv.dataset.until ? document.querySelector(cv.dataset.until) : cv);
    document.addEventListener("visibilitychange", run); calm.addEventListener("change", run);
    cv.parentElement.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const r = cv.getBoundingClientRect(); to[0] = e.clientX-r.left; to[1] = r.height-(e.clientY-r.top); holdTo = 1; });
    cv.parentElement.addEventListener("pointerleave", () => holdTo = 0);
    cv.addEventListener("webglcontextlost", () => { cancelAnimationFrame(raf); cv.style.visibility = "hidden"; });
    size();
  });
})();
