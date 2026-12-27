(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,57923,a=>{"use strict";var b=a.i(43476),c=a.i(71645),d=a.i(90072),e=a.i(8560),f=a.i(23490);let g=`
varying vec3 vPos;
varying vec3 vCam;
void main() {
  vPos = position;
  vCam = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,h=`
uniform vec4 planes[128];
uniform int count;
uniform vec3 tint;
uniform float ior;
uniform mat4 world;
varying vec3 vPos;
varying vec3 vCam;

// The surroundings the stone reflects: a dark studio, a few soft boxes and the blue base below.
vec3 env(vec3 local) {
  vec3 d = normalize(mat3(world) * local);
  vec3 c = mix(vec3(0.015, 0.03, 0.07), vec3(0.14, 0.22, 0.36), smoothstep(-0.3, 1.0, d.y));
  c += vec3(3.2) * pow(max(dot(d, normalize(vec3(0.6, 0.6, 0.55))), 0.0), 28.0);
  c += vec3(1.6, 2.0, 2.8) * pow(max(dot(d, normalize(vec3(-0.85, 0.25, 0.35))), 0.0), 14.0);
  c += vec3(1.8) * pow(max(dot(d, normalize(vec3(0.15, 0.2, -1.0))), 0.0), 10.0);
  c += vec3(0.25, 0.75, 1.8) * pow(max(-d.y, 0.0), 2.0);
  c += vec3(0.6, 0.75, 1.0) * smoothstep(0.8, 0.98, sin(atan(d.z, d.x) * 6.0 + d.y * 4.0)) * smoothstep(-0.4, 0.5, d.y);
  return c;
}

void main() {
  vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
  vec3 v = normalize(vPos - vCam);
  if (dot(n, v) > 0.0) n = -n;
  float fres = 0.06 + 0.94 * pow(1.0 - clamp(dot(-v, n), 0.0, 1.0), 5.0);
  vec3 col = env(reflect(v, n)) * fres;

  vec3 d = refract(v, n, 1.0 / ior);
  vec3 p = vPos;
  float weight = 1.0 - fres;
  float path = 0.0;
  for (int bounce = 0; bounce < 4; bounce++) {
    float t = 1e9;
    vec3 face = -n;
    for (int i = 0; i < 128; i++) {
      if (i >= count) break;
      float dn = dot(d, planes[i].xyz);
      if (dn > 1e-4) {
        float ti = (planes[i].w - dot(p, planes[i].xyz)) / dn;
        if (ti > 1e-4 && ti < t) { t = ti; face = planes[i].xyz; }
      }
    }
    if (t > 1e8) break;
    p += d * t;
    path += t;
    vec3 absorb = pow(max(tint, vec3(0.015)), vec3(path * 0.75));
    vec3 out0 = refract(d, -face, ior);
    if (dot(out0, out0) > 0.0) {
      // A slightly different bend per colour gives the flashes of fire.
      vec3 out1 = refract(d, -face, ior * 0.97);
      vec3 out2 = refract(d, -face, ior * 1.03);
      if (dot(out2, out2) == 0.0) out2 = out0;
      col += weight * 0.72 * absorb * vec3(env(out1).r, env(out0).g, env(out2).b);
      weight *= 0.28;
    }
    d = reflect(d, -face);
  }
  col += weight * env(d) * pow(max(tint, vec3(0.015)), vec3(path * 0.75));
  col += tint * 0.06;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,i=a=>Math.min(1.6,Math.max(.55,a)),j=`
.ss{position:relative;width:100%;overflow:hidden;border-radius:20px;background:var(--ss-bg);cursor:grab;touch-action:pan-y;color:var(--ss-ink);font-family:inherit;container-type:inline-size;isolation:isolate;outline:none;user-select:none;-webkit-user-select:none}
.ss:focus-visible{box-shadow:0 0 0 2px var(--ss-accent)}
.ss-frame{position:absolute;inset:0;z-index:-2}
.ss-frame canvas{display:block;width:100%!important;height:100%!important}
.ss[data-drag]{cursor:grabbing}
.ss button{cursor:pointer}
.ss-shade{position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(90deg,color-mix(in srgb,var(--ss-bg) 70%,transparent),transparent 38%,transparent 66%,color-mix(in srgb,var(--ss-bg) 50%,transparent))}
.ss-copy{position:absolute;left:clamp(20px,5.5cqi,72px);top:clamp(20px,5.5cqi,72px);max-width:min(36ch,42%);pointer-events:none}
.ss-eye{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:color-mix(in srgb,var(--ss-ink) 70%,transparent)}
.ss-num{display:block;margin-top:14px;font:500 13px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ss-accent)}
.ss-t{margin:10px 0 0;font-size:clamp(28px,4.2cqi,56px);font-weight:700;letter-spacing:-.035em;line-height:1.02}
.ss-d{margin:14px 0 0;font-size:clamp(14px,1.35cqi,17px);line-height:1.5;color:color-mix(in srgb,var(--ss-ink) 78%,transparent)}
.ss-in>*{animation:ss-in .6s cubic-bezier(.2,.8,.2,1) 120ms both}
.ss-in>*:nth-child(2){animation-delay:160ms}.ss-in>*:nth-child(3){animation-delay:200ms}.ss-in>*:nth-child(4){animation-delay:240ms}
@keyframes ss-in{from{opacity:0;transform:translateY(10px);filter:blur(4px)}}
.ss-out{animation:ss-out .35s cubic-bezier(.4,0,1,1) both}
@keyframes ss-out{to{opacity:0;transform:translateY(-8px);filter:blur(4px)}}
.ss-nav{position:absolute;right:clamp(20px,5.5cqi,72px);top:50%;transform:translateY(-50%);display:grid;grid-template-columns:auto 2px;column-gap:16px}
.ss-list{display:grid;align-content:space-between;margin:0;padding:0;list-style:none}
.ss-btn{display:flex;align-items:center;justify-content:flex-end;gap:10px;height:32px;padding:0;border:0;background:none;color:color-mix(in srgb,var(--ss-ink) 55%,transparent);font:inherit;font-size:15px;cursor:pointer;transition:color .2s}
.ss-btn:hover,.ss-btn[aria-current="true"]{color:var(--ss-ink)}
.ss-btn:focus-visible{outline:2px solid var(--ss-accent);outline-offset:4px;border-radius:4px}
.ss-btn small{font:500 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;opacity:.8}
.ss-rail{position:relative;width:2px;margin:16px 0;background:color-mix(in srgb,var(--ss-ink) 18%,transparent);border-radius:2px}
.ss-fill{position:absolute;inset:0;background:var(--ss-accent);border-radius:2px;box-shadow:0 0 12px var(--ss-accent);transform-origin:top;transform:scaleY(var(--ss-p));transition:transform .7s cubic-bezier(.65,0,.35,1)}
.ss-tick{position:absolute;left:50%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:var(--ss-bg);border:1.5px solid color-mix(in srgb,var(--ss-ink) 45%,transparent);transition:border-color .2s .3s,background .2s .3s}
.ss-tick[data-on]{border-color:var(--ss-accent);background:var(--ss-accent)}
.ss-hint{position:absolute;left:50%;bottom:clamp(16px,3.5cqi,40px);transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:999px;background:rgba(10,12,16,.55);border:1px solid color-mix(in srgb,var(--ss-ink) 20%,transparent);font-size:13px;color:color-mix(in srgb,var(--ss-ink) 85%,transparent);pointer-events:none;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:opacity .4s}
.ss-hint svg{width:22px;height:14px;animation:ss-nudge 1.8s ease-in-out infinite}
@keyframes ss-nudge{50%{transform:translateX(5px)}}
.ss-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@container (max-width:640px){
.ss-shade{background:linear-gradient(180deg,rgba(6,7,10,.8),rgba(6,7,10,0) 45%,rgba(6,7,10,0) 70%,rgba(6,7,10,.75))}
.ss-frame{top:clamp(150px,28%,230px);bottom:104px}
.ss-copy{max-width:none;right:20px}
.ss-nav{top:auto;bottom:20px;left:20px;right:20px;transform:none;height:auto!important;grid-template-columns:1fr;row-gap:12px}
.ss-list{grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}
.ss-btn{justify-content:center;flex-direction:column;align-items:center;gap:4px;height:auto;width:100%;font-size:13px;text-align:center}
.ss-rail{grid-row:1;width:auto;height:2px;margin:0 calc(50% / var(--ss-n))}
.ss-fill{transform-origin:left;transform:scaleX(var(--ss-p))}
.ss-tick{top:50%!important;left:var(--ss-x)}
.ss-hint{bottom:auto;top:52%}}
@media (prefers-reduced-motion:reduce){.ss-in>*,.ss-hint svg{animation:none}.ss-out{display:none}.ss-fill{transition:none}}
`,k=2*Math.PI,l=a=>Math.min(1,Math.max(0,a));function m({src:a,chapters:n,eyebrow:o,hint:p="Drag to look around, pinch to zoom, scroll to change",accent:q="#7cc4ff",ink:r="#fff",height:s="640px",background:t="#060708",dragSpeed:u=.8,spinSpeed:v=.06,duration:w=900,label:x="Product showcase",onChange:y,className:z=""}){let A=c.useRef(null),B=c.useRef(null),[C,D]=c.useState(0),[E,F]=c.useState(null),[G,H]=c.useState(!1),[I,J]=c.useState(!1),K=c.useRef(0),L=c.useRef({yaw:0,pitch:.4,vel:0,spin:0,zoom:1,from:-1,start:0}),M=c.useRef(new Map),N=c.useRef(null),O=c.useRef(null),P=c.useRef(0),Q=c.useRef(0),R=c.useRef(!1),S=c.useRef(y);c.useEffect(()=>{S.current=y},[y]);let T=n.map(a=>a.part).join("|"),U=c.useCallback(a=>n[a]&&a!==K.current?(Object.assign(L.current,{from:K.current,start:performance.now()}),F(K.current),K.current=a,D(a),S.current?.(a),R.current?0:w):0,[n,w]);function V(){let[a,b]=[...M.current.values()];return Math.hypot(a.x-b.x,a.y-b.y)}function W(a){M.current.delete(a.pointerId),M.current.size<2&&(N.current=null);let b=O.current,c=L.current;O.current=null,J(!1),b?.moved&&performance.now()-b.lt>80&&(c.vel=0)}if(c.useEffect(()=>{let b,c,i,j,m,o,p,q,r,s,u,x,y,z,A,C,D,E,F,G,H,I,J,M;R.current=matchMedia("(prefers-reduced-motion: reduce)").matches;let N=B.current;if(!N)return;try{b=new e.T({antialias:!0,powerPreference:"high-performance"})}catch{return}b.setPixelRatio(Math.min(devicePixelRatio,2)),b.toneMapping=d.c2,N.appendChild(b.domElement);let P=new d.P6;P.background=new d.Es(t);let Q=new d.zm(30,1,.1,50),S=(c=(a,b=0)=>(a.position.y=b,P.add(a),a),i=(a,b=1,c={})=>new d.p$({color:a,opacity:b,transparent:b<1,depthWrite:b>=1,...c}),j=(a,b,e,f)=>{let g=c(new d.kE(new d.fa(a,b,12,96),e),f);return g.rotation.x=Math.PI/2,g},m=(a,b,e)=>{let f=new d.Zg({uniforms:{color:{value:new d.Es(b)},power:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 color; uniform float power; varying vec2 vUv; void main(){ float d = length(vUv - 0.5) * 2.0; gl_FragColor = vec4(color, pow(max(1.0 - d, 0.0), 1.6) * power); }",transparent:!0,depthWrite:!1,blending:d.tq});return c(new d.kE(new d.CQ(a,a),f),e).rotation.x=-Math.PI/2,f},(o=c(new d.TK(14,22,2765890,1712428),-1.18)).material.transparent=!0,o.material.opacity=.55,p=m(4.6,3114751,-1.17),c(new d.kE(new d.o1(1.01,1.01,.12,96),i(461069)),-.82-.06),c(new d.kE(new d.o1(.72,.78,.18,96),i(329483)),-1.03),q=m(2.1*.95,5223679,-.816),j(.76,.035,r=i(7128319),-.82-.27),j(.99,.022,i(1779252),-.82),s=new d.Zg({vertexShader:"varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalMatrix * normal; vV = -mv.xyz; vY = uv.y; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.5); gl_FragColor = vec4(mix(vec3(0.5,0.75,1.0), vec3(0.8,0.9,1.0), vY), 0.015 + f * 0.3 + (1.0 - vY) * 0.04); }",transparent:!0,depthWrite:!1,side:d.Vs,blending:d.tq}),c(new d.kE(new d.o1(.95,.95,1.87,96,1,!0),s),(1.05+-.82)/2),j(.95,.012,i(0x9fb6d0,.7),1.05),[2.45,3.3,4.1].forEach((a,b)=>{let e=c(new d.kE(new d.o1(.018,.018,1.87,8),i(1===b?8376575:329483)),(1.05+-.82)/2);e.position.x=.95*Math.sin(a)*.96,e.position.z=.95*Math.cos(a)*.96}),u={transparent:!0,depthWrite:!1,blending:d.tq},x=new d.NQ({color:0xbfe8ff,opacity:.8,...u}),y=new d.Gu(.014,8,8),z=new d.x5(.014,16),A=new d.qZ(.03,.036,24),C=(a,b)=>c(new d.kE(a,i(0xbfe8ff,b,{...u,side:d.Vs}))),D=Array.from({length:12},(a,b)=>{let c=new d.DL(new d.ld().setAttribute("position",new d.f5(new Float32Array(6),3)),x);return c.frustumCulled=!1,P.add(c),{line:c,angle:2.4*b,height:-.82+.15+.618*b%1*1.62,aim:.381*b%1*.6-.3,emitter:C(y,1),hit:C(z,1),halo:C(A,.7),facet:null,at:new d.cE}}),E=new d.zx,F=new d.cE,G=new d.cE,H=new d.cE,I=new d.cE,J=new d.cE,M=0,{update(a,b,c){let e=a>M?1-Math.exp(-(a-M)/.1):1;M=a,c?.updateWorldMatrix(!0,!0);let f=c?.getObjectByProperty("isMesh",!0),g=f?f.userData.facets??=function(a){let b=a.getAttribute("position"),c=a.getIndex(),e=new d.x3,f=new d.cE,g=new d.cE,h=[];for(let a=0;a<(c?c.count:b.count);a+=3){[e.a,e.b,e.c].forEach((d,e)=>d.fromBufferAttribute(b,c?c.getX(a+e):a+e));let i=e.getArea();if(i<1e-9)continue;e.getNormal(f),e.getMidpoint(g);let j=f.dot(e.a),k=h.find(a=>a.normal.dot(f)>.9999&&.001>Math.abs(a.w-j));k||h.push(k={centre:new d.cE,normal:f.clone(),w:j,area:0}),k.centre.multiplyScalar(k.area).addScaledVector(g,i).divideScalar(k.area+i),k.area+=i}return h}(f.geometry):[];D.forEach((c,d)=>{let h,i=c.angle+.06*a*(d%2?1:-1);F.set(.95*Math.sin(i)*.97,c.height,.95*Math.cos(i)*.97);let j=a=>(J.copy(a.centre).applyMatrix4(f.matrixWorld),I.copy(a.normal).transformDirection(f.matrixWorld),I.dot(H.subVectors(F,J).normalize())-1.2*Math.abs(J.y-c.aim)),k=null,l=-1/0;for(let a of g){let b=j(a);b>l&&(l=b,k=a)}!k||c.facet&&g.includes(c.facet)?k&&c.facet&&l>j(c.facet)+.2&&(c.facet=k):(c.facet=k,c.at.copy(k.centre)),G.set(0,0,0),f&&c.facet&&(c.at.lerp(c.facet.centre,e),G.copy(c.at).applyMatrix4(f.matrixWorld).multiplyScalar(1-b),E.set(F,H.subVectors(G,F).normalize()),h=E.intersectObject(f,!1)[0]);let m=h?.point??G,n=c.line.geometry.getAttribute("position");if(n.setXYZ(0,F.x,F.y,F.z),n.setXYZ(1,m.x,m.y,m.z),n.needsUpdate=!0,c.emitter.position.copy(F),c.hit.visible=c.halo.visible=!!h?.face,h?.face)for(let a of(I.copy(h.face.normal).transformDirection(f.matrixWorld),[c.hit,c.halo]))a.position.copy(h.point).addScaledVector(I,.003),a.lookAt(J.copy(a.position).add(I))}),x.opacity=.75+.25*b;let h=1-.65*b;q.uniforms.power.value=h,p.uniforms.power.value=.55*h,r.color.setHex(7128319).multiplyScalar(h)}}),T=new d.C9;P.add(T);let U=n.map(()=>null),V=!1;new f.f().load(a,b=>{V||(b.scene.updateMatrixWorld(!0),n.forEach((c,e)=>{let f=b.scene.getObjectByName(c.part);if(!f)return console.warn(`ScrubShowcase: no part named "${c.part}" in ${a}`);let g=new d.VQ().setFromObject(f),h=g.getSize(new d.cE),i=g.getCenter(new d.cE),j=new d.C9;j.add(f),f.position.sub(i),j.scale.setScalar(1.15/Math.max(h.x,h.y,h.z));let k=new d.C9;k.add(j),k.visible=!1,T.add(k),U[e]=k}),T.traverse(a=>{let b=a.material;b instanceof d.aV&&(a.material=function(a,b,c){let e=a.getAttribute("position"),f=a.getIndex(),i=[],j=new d.cE,k=new d.cE,l=new d.cE,m=new d.cE,n=f?f.count:e.count;for(let a=0;a<n&&i.length<128;a+=3){if([j,k,l].forEach((b,c)=>b.fromBufferAttribute(e,f?f.getX(a+c):a+c)),m.subVectors(k,j).cross(l.clone().sub(j)),1e-12>m.lengthSq())continue;m.normalize();let b=m.dot(j);i.some(a=>a.x*m.x+a.y*m.y+a.z*m.z>.9999&&.001>Math.abs(a.w-b))||i.push(new d.$h(m.x,m.y,m.z,b))}let o=i.length;for(;i.length<128;)i.push(new d.$h);let p=new d.Zg({vertexShader:g,fragmentShader:h,uniforms:{planes:{value:i},count:{value:o},tint:{value:b.clone()},ior:{value:c},world:{value:new d.nd}}});return p.onBeforeRender=(a,b,c,d,e)=>{p.uniforms.world.value.copy(e.matrixWorld),p.uniformsNeedUpdate=!0},p}(a.geometry,b.color,b.ior??2.42),b.dispose())}),Object.assign(L.current,{from:-1,start:performance.now()}))},void 0,b=>console.error("ScrubShowcase: could not load",a,b));let W=6.4,X=()=>{let a=N.clientWidth,c=N.clientHeight;a&&c&&(b.setSize(a,c,!1),Q.aspect=a/c,W=6.4*Math.max(1,.85/Q.aspect),Q.updateProjectionMatrix())},Y=new ResizeObserver(X);Y.observe(N),X();let Z=0,$=performance.now(),_=a=>{let c=Math.min(.05,(a-$)/1e3),d=L.current,e=R.current;$=a,O.current||(d.vel*=Math.exp(-c/.6),d.yaw+=d.vel*c),e||(d.spin+=v*k*c),T.rotation.y=d.spin;let f=Math.cos(d.pitch)*W*d.zoom;Q.position.set(-Math.sin(d.yaw)*f,-.22+Math.sin(d.pitch)*W*d.zoom,Math.cos(d.yaw)*f),Q.lookAt(0,-.22,0),T.position.y=e?0:.04*Math.sin(a/1400);let g=e?1:l((a-d.start)/w);U.forEach((a,b)=>{if(!a)return;let c=b===K.current,e=b===d.from&&g<1;if(a.visible=c||e,c){let b;a.scale.setScalar(Math.max(1e-4,1+2.2*Math.pow((b=l((g-.45)/.55))-1,3)+1.2*Math.pow(b-1,2)))}else{let b;e&&a.scale.setScalar(Math.max(1e-4,1-(b=l(g/.45))*b*b))}}),S.update(e?0:a/1e3,Math.sin(g*Math.PI),U[K.current]),b.render(P,Q),Z=requestAnimationFrame(_)},aa=new IntersectionObserver(([a])=>{cancelAnimationFrame(Z),a.isIntersecting&&($=performance.now(),Z=requestAnimationFrame(_))});return aa.observe(N),()=>{V=!0,cancelAnimationFrame(Z),aa.disconnect(),Y.disconnect(),P.traverse(a=>{a.geometry?.dispose(),(Array.isArray(a.material)?a.material:a.material?[a.material]:[]).forEach(a=>a.dispose())}),b.dispose(),b.domElement.remove()}},[a,T,t,v,w]),c.useEffect(()=>{let a=A.current;if(!a)return;let b=a=>{if(a.ctrlKey){a.preventDefault(),L.current.zoom=i(L.current.zoom*Math.exp(.01*Math.max(-30,Math.min(30,a.deltaY)))),H(!0);return}let b=performance.now();if(b<Q.current){a.preventDefault(),Q.current=Math.max(Q.current,b+120);return}let c=(Math.abs(a.deltaY)>=Math.abs(a.deltaX)?a.deltaY:a.deltaX)*(1===a.deltaMode?16:1),d=Math.sign(c),e=K.current+d;if(!d||e<0||e>=n.length){P.current=0;return}a.preventDefault(),Math.sign(P.current)!==d&&(P.current=0),P.current+=c,40>Math.abs(P.current)||(P.current=0,H(!0),Q.current=b+Math.max(500,U(e)))};return a.addEventListener("wheel",b,{passive:!1}),()=>a.removeEventListener("wheel",b)},[n.length,U]),!n.length)return null;let X=n[C],Y=n.length-1,Z=a=>Y?a/Y:0,$=a=>(0,b.jsxs)(b.Fragment,{children:[o&&(0,b.jsx)("div",{className:"ss-eye",children:o}),(0,b.jsxs)("span",{className:"ss-num",children:[String(a+1).padStart(2,"0")," / ",String(n.length).padStart(2,"0")]}),(0,b.jsx)("h2",{className:"ss-t",children:n[a].title}),n[a].description&&(0,b.jsx)("p",{className:"ss-d",children:n[a].description})]});return(0,b.jsxs)("section",{ref:A,className:`ss ${z}`,style:{height:s,"--ss-accent":q,"--ss-ink":r,"--ss-bg":t,"--ss-p":Z(C),"--ss-n":n.length},"aria-roledescription":"carousel","aria-label":x,"data-drag":I||void 0,tabIndex:0,onKeyDown:function(a){let b="+"===a.key||"="===a.key?.85:"-"===a.key?1/.85:0;!b||a.metaKey||a.ctrlKey||(a.preventDefault(),L.current.zoom=i(L.current.zoom*b),H(!0)),("ArrowRight"===a.key||"ArrowDown"===a.key)&&(a.preventDefault(),H(!0),U(Math.min(n.length-1,C+1))),("ArrowLeft"===a.key||"ArrowUp"===a.key)&&(a.preventDefault(),H(!0),U(Math.max(0,C-1)))},onPointerDown:function(a){if(!(0!==a.button||a.target.closest("button,a"))){if(a.currentTarget.setPointerCapture(a.pointerId),M.current.set(a.pointerId,{x:a.clientX,y:a.clientY}),2===M.current.size){N.current={gap:V(),zoom:L.current.zoom},O.current=null,L.current.vel=0,H(!0);return}O.current={x:a.clientX,y:a.clientY,yaw:L.current.yaw,pitch:L.current.pitch,lx:a.clientX,lt:performance.now(),moved:!1}}},onPointerMove:function(a){let b=O.current,c=L.current;if(M.current.has(a.pointerId)&&M.current.set(a.pointerId,{x:a.clientX,y:a.clientY}),N.current&&2===M.current.size){c.zoom=i(N.current.zoom*N.current.gap/Math.max(1,V()));return}if(!b)return;let d=a.clientX-b.x,e=a.clientY-b.y;if(!b.moved&&4>Math.hypot(d,e))return;b.moved||(b.moved=!0,c.vel=0,J(!0),H(!0));let f=a.currentTarget.getBoundingClientRect(),g=performance.now();c.yaw=b.yaw+d/f.width*u*k,c.pitch=Math.max(.02,Math.min(1.3,b.pitch+e/f.height*2));let h=(a.clientX-b.lx)/f.width*u*k/Math.max(.008,(g-b.lt)/1e3);c.vel=Math.max(-14,Math.min(14,.6*c.vel+.4*h)),b.lx=a.clientX,b.lt=g},onPointerUp:W,onPointerCancel:W,children:[(0,b.jsx)("style",{children:j}),(0,b.jsx)("div",{ref:B,className:"ss-frame","aria-hidden":!0}),(0,b.jsx)("div",{className:"ss-shade"}),null!==E&&n[E]&&(0,b.jsx)("div",{className:"ss-copy ss-out","aria-hidden":!0,onAnimationEnd:()=>F(null),children:$(E)},`out-${E}-${C}`),(0,b.jsx)("div",{className:"ss-copy ss-in",children:$(C)},C),(0,b.jsxs)("nav",{className:"ss-nav","aria-label":"Chapters",style:{height:`clamp(${44*n.length}px, 34%, ${80*n.length}px)`},children:[(0,b.jsx)("ul",{className:"ss-list",children:n.map((a,c)=>(0,b.jsx)("li",{children:(0,b.jsxs)("button",{type:"button",className:"ss-btn","aria-current":c===C,onClick:()=>{H(!0),U(c)},children:[a.label??a.title,(0,b.jsx)("small",{children:String(c+1).padStart(2,"0")})]})},c))}),(0,b.jsxs)("div",{className:"ss-rail","aria-hidden":!0,children:[(0,b.jsx)("div",{className:"ss-fill"}),n.map((a,c)=>(0,b.jsx)("span",{className:"ss-tick","data-on":c<=C||void 0,style:{top:`${100*Z(c)}%`,"--ss-x":`${100*Z(c)}%`}},c))]})]}),p&&(0,b.jsxs)("div",{className:"ss-hint",style:{opacity:+!G},"aria-hidden":!0,children:[(0,b.jsx)("svg",{viewBox:"0 0 22 14",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:(0,b.jsx)("path",{d:"M1 7h20M16 2l5 5-5 5M6 2 1 7l5 5"})}),p]}),(0,b.jsx)("span",{className:"ss-sr","aria-live":"polite",children:`Chapter ${C+1} of ${n.length}: ${X.title}`})]})}let n=[{part:"rough",label:"Rough",title:"Rough sapphire",description:"Every stone starts as a raw crystal. We map its inclusions before the first cut."},{part:"brilliant",label:"Brilliant",title:"Round brilliant",description:"Facets set at angles that send light back up through the table."},{part:"pear",label:"Pear",title:"Drop pear",description:"A softer outline, rounded at the base and drawn to a point, that lengthens the hand."}];a.s(["default",0,function(){return(0,b.jsx)("div",{style:{width:"100%",display:"grid",alignContent:"center",padding:24,background:"#050608",fontFamily:"Inter, ui-sans-serif, system-ui, sans-serif",minHeight:"100svh",boxSizing:"border-box"},children:(0,b.jsx)(m,{src:"/atom-components/library-file/scrub-showcase/model.glb",chapters:n,eyebrow:"Facet Atelier · The cut",label:"From rough sapphire to drop pear"})})},"gemChapters",0,n],57923)}]);