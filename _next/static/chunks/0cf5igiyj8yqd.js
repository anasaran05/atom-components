(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,68061,a=>{"use strict";var b=a.i(43476),c=a.i(71645);let d={ember:{paper:"#fbf4ee",ink:"#2a1710",muted:"#85695a",line:"#f0e0d3",heart:"#d6452f",tones:["#fbf4ee","#f6dccb","#eeb391","#dd7f55","#b8502f","#7c2f1c","#401810"]},coal:{paper:"#120b08",ink:"#f3e6dc",muted:"#a38b7c",line:"#2a1b14",heart:"#ff7a6b",tones:["#120b08","#1f130d","#3a2013","#7a4120","#d0783c","#e29a5e","#f2bd85"]}},e=[{title:"Shop",links:[{label:"Single origins"},{label:"Blends"},{label:"Subscriptions"}]},{title:"Roastery",links:[{label:"Our story"},{label:"Visit",badge:"Open"},{label:"Contact"}]},{title:"Legal",links:[{label:"Privacy"},{label:"Terms"},{label:"Shipping policy"}]}],f=[{icon:"instagram",href:"https://instagram.com"},{icon:"x",href:"https://x.com"}],g={x:"X",instagram:"Instagram",linkedin:"LinkedIn",github:"GitHub",youtube:"YouTube"},h=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21].map(a=>(a+.5)/64);function i(a,b,c){let d=Math.imul(0|a,0x165667b1)+Math.imul(0|b,0x27d4eb2f)+Math.imul(0|c,0x55fdc781);return d=Math.imul(d^d>>>13,0x4bf19f61),((d^=d>>>16)>>>0)/0x100000000}function j(a,b,c){let d=Math.floor(a),e=Math.floor(b),f=a-d,g=b-e,h=f*f*(3-2*f),j=g*g*(3-2*g),k=i(d,e,c),l=i(d+1,e,c),m=i(d,e+1,c);return k+(l-k)*h+(m-k)*j+(k-l-m+i(d+1,e+1,c))*h*j}function k(a,b,c,d){let e=0,f=.5,g=0;for(let h=0;h<d;h++)e+=j(a,b,c+31*h)*f,g+=f,a*=2.03,b*=2.03,f*=.5;return g>0?e/g:0}function l(a,b,c){let d=b===a?c<a?0:1:Math.min(1,Math.max(0,(c-a)/(b-a)));return d*d*(3-2*d)}function m(a){return 1-Math.pow(1-(a<0?0:a>1?1:a),3)}let n=`
.cdf-root {
  position: relative; display: grid; width: 100%; overflow: hidden; isolation: isolate;
  background: var(--cdf-paper); color: var(--cdf-ink); font-family: var(--cdf-sans);
  -webkit-font-smoothing: antialiased; --cdf-pad: clamp(20px, 3.2vw, 30px);
}
.cdf-frame {
  position: relative; display: grid; grid-template-rows: auto auto minmax(var(--cdf-scene-min), 1fr);
  width: 100%; max-width: var(--cdf-max); margin: 0 auto;
}
.cdf-frame::before, .cdf-frame::after {
  content: ""; position: absolute; top: 0; bottom: 0; width: 1px; z-index: 3; pointer-events: none;
  background: var(--cdf-line); transform: scaleY(0); transform-origin: 50% 0;
  transition: transform 1.4s cubic-bezier(.2,.7,.1,1);
}
.cdf-frame::before { left: 0; }
.cdf-frame::after { right: 0; transition-delay: .08s; }
.cdf-in .cdf-frame::before, .cdf-in .cdf-frame::after { transform: scaleY(1); }

.cdf-r {
  opacity: 0; transform: translateY(12px); filter: blur(5px);
  transition: opacity .9s cubic-bezier(.2,.7,.1,1), transform 1s cubic-bezier(.2,.7,.1,1), filter .9s ease;
  transition-delay: calc(var(--d, 0) * 1ms);
}
.cdf-in .cdf-r { opacity: 1; transform: none; filter: none; }

.cdf-top {
  position: relative; z-index: 2; display: grid;
  grid-template-columns: minmax(0, 1.9fr) repeat(var(--cdf-n), minmax(0, 1fr));
  gap: 28px; padding: clamp(44px, 6.4vw, 80px) var(--cdf-pad) clamp(30px, 4vw, 52px);
}
.cdf-brand { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; }
.cdf-logo {
  display: inline-flex; align-items: center; gap: 10px; color: var(--cdf-ink); text-decoration: none;
  font-size: 23px; font-weight: 500; letter-spacing: -.035em; line-height: 1;
}
.cdf-mark { width: 30px; height: 21px; display: block; overflow: visible; }
.cdf-mark rect { fill: var(--cdf-paper); transition: transform .7s cubic-bezier(.2,.7,.1,1); }
.cdf-logo:hover .cdf-mist-a { transform: translateX(4px); }
.cdf-logo:hover .cdf-mist-b { transform: translateX(-5px); }
.cdf-tag { margin: 0; max-width: 30ch; font-size: 13.5px; line-height: 1.55; color: var(--cdf-muted); text-wrap: pretty; }
.cdf-social { display: flex; gap: 6px; margin: 2px 0 0 -7px; padding: 0; list-style: none; }
.cdf-social a {
  display: grid; place-items: center; width: 30px; height: 30px; border-radius: 8px; color: var(--cdf-muted);
  transition: color .3s ease, background-color .3s ease, transform .45s cubic-bezier(.2,.7,.1,1);
}
.cdf-social a:hover { color: var(--cdf-ink); background: color-mix(in srgb, var(--cdf-deep) 8%, transparent); transform: translateY(-2px); }
.cdf-social svg { width: 15px; height: 15px; display: block; }

.cdf-col h3 {
  margin: 4px 0 18px; font: 500 10.5px/1 var(--cdf-mono); letter-spacing: .12em; text-transform: uppercase; color: var(--cdf-muted);
}
.cdf-col ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 11px; }
.cdf-link {
  position: relative; display: inline-flex; align-items: center; gap: 8px;
  color: var(--cdf-ink); text-decoration: none; font-size: 14px; line-height: 1.35; letter-spacing: -.005em;
  transition: color .3s ease, transform .5s cubic-bezier(.2,.7,.1,1);
}
.cdf-link::before {
  content: ""; position: absolute; left: -12px; top: 50%; width: 7px; height: 1px; background: var(--cdf-accent);
  transform: scaleX(0); transform-origin: 0 50%; transition: transform .45s cubic-bezier(.2,.7,.1,1);
}
.cdf-link:hover { color: var(--cdf-accent); transform: translateX(7px); }
.cdf-link:hover::before { transform: scaleX(1); }
.cdf-badge {
  font: 500 9px/1 var(--cdf-mono); letter-spacing: .1em; text-transform: uppercase; padding: 4px 6px 3px; border-radius: 99px;
  color: var(--cdf-accent); background: color-mix(in srgb, var(--cdf-accent) 11%, transparent);
}
.cdf-link:focus-visible, .cdf-logo:focus-visible, .cdf-social a:focus-visible, .cdf-credit:focus-visible {
  outline: 1px solid var(--cdf-accent); outline-offset: 4px; border-radius: 3px;
}

.cdf-bar {
  position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; gap: 16px;
  padding: 0 var(--cdf-pad); font-size: 12px; color: var(--cdf-muted);
}
.cdf-bar p { margin: 0; }
.cdf-credit {
  color: inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--cdf-muted) 55%, transparent);
  text-underline-offset: 3px; transition: color .3s ease, text-decoration-color .3s ease;
}
.cdf-credit:hover { color: var(--cdf-ink); text-decoration-color: currentColor; }
.cdf-heart { display: inline-block; width: 11px; height: 11px; margin: 0 3px; vertical-align: -1px; color: var(--cdf-heart); }
.cdf-credit:hover .cdf-heart { animation: cdf-beat 1s ease-in-out infinite; }
@keyframes cdf-beat { 0%, 60%, 100% { transform: scale(1); } 15% { transform: scale(1.3); } 32% { transform: scale(.95); } 45% { transform: scale(1.15); } }

.cdf-scene { position: relative; z-index: 1; margin-top: -64px; overflow: hidden; }
.cdf-scene canvas {
  position: absolute; left: 0; bottom: 0; display: block; max-width: none;
  image-rendering: pixelated; image-rendering: crisp-edges;
}
.cdf-alt {
  position: absolute; left: 0; top: 0; z-index: 2; pointer-events: none; opacity: 0;
  transition: opacity .35s ease; font: 500 10px/1 var(--cdf-mono); letter-spacing: .08em; color: var(--cdf-ink);
}
.cdf-alt i {
  position: absolute; left: -4px; top: -4px; width: 8px; height: 8px; border-radius: 50%;
  background: var(--cdf-paper); box-shadow: 0 0 0 1.5px var(--cdf-ink);
}
.cdf-alt b { position: absolute; left: -.5px; bottom: 6px; width: 1px; height: 26px; background: var(--cdf-ink); opacity: .55; }
.cdf-alt span {
  position: absolute; left: 0; bottom: 34px; transform: translateX(-50%); white-space: nowrap; padding: 5px 7px 4px;
  border-radius: 5px; background: color-mix(in srgb, var(--cdf-paper) 88%, transparent); box-shadow: 0 0 0 1px var(--cdf-line);
  -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
}
.cdf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (max-width: 760px) {
  .cdf-top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); row-gap: 36px; }
  .cdf-brand { grid-column: 1 / -1; }
  .cdf-bar { flex-direction: column; align-items: flex-start; gap: 6px; }
  .cdf-scene { margin-top: -40px; }
}
@media (prefers-reduced-motion: reduce) {
  .cdf-r, .cdf-frame::before, .cdf-frame::after, .cdf-link, .cdf-link::before, .cdf-social a, .cdf-mark rect { transition: none; }
  .cdf-r { filter: none; }
  .cdf-credit:hover .cdf-heart { animation: none; }
}
`;function o({name:a="Calder Coffee",brandHref:r="#",logo:s,tagline:t,columns:u=e,socials:v=f,copyright:w,credit:x=null,preset:y="auto",palette:z,seed:A=41,ridges:B=6,pixel:C=2,mist:D=.8,drift:E=1,radius:F=130,interactive:G=!0,altimeter:H=!0,altitudeUnit:I="masl",maxWidth:J="1120px",fontFamily:K='"Inter", "Inter Variable", "Geist", "Helvetica Neue", Arial, system-ui, sans-serif',monoFamily:L='"JetBrains Mono", "Geist Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace',height:M="680px",sceneMinHeight:N="260px",className:O=""}){let P=c.useRef(null),Q=c.useRef(null),R=c.useRef(null),S=c.useRef(null),T=c.useRef(null),U=c.useRef(null),[V,W]=c.useState(!1),[X,Y]=c.useState(!1),Z="auto"===y?X?d.coal:d.ember:d[y]||d.ember,$={...Z,...z||{}},_=$.tones&&$.tones.length>=2?$.tones:Z.tones,aa=_[Math.max(1,_.length-2)],ab=Math.max(2,Math.min(9,Math.round(B))),ac=c.useRef({mist:D,drift:E,radius:F,interactive:G,altimeter:H,altitudeUnit:I});ac.current={mist:D,drift:E,radius:F,interactive:G,altimeter:H,altitudeUnit:I};let ad=[A,ab,C,_.join(",")].join("|");c.useEffect(()=>{if("auto"!==y)return;let a=()=>{let a=P.current;Y(document.documentElement.classList.contains("dark")||!!(a&&a.closest(".dark")))};a();let b=new MutationObserver(a);return b.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),()=>b.disconnect()},[y]),c.useEffect(()=>{let a=P.current;if(!a)return;let b=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=new IntersectionObserver(a=>{a.some(a=>a.isIntersecting)&&(null===U.current&&(U.current=b?-1/0:performance.now()),W(!0),c.disconnect())},{threshold:.2});return c.observe(a),()=>c.disconnect()},[]),c.useEffect(()=>{let a=P.current,b=Q.current,c=R.current;if(!a||!b||!c)return;let d=c.getContext("2d");if(!d)return;let e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=new Uint32Array(_.map(a=>{var b;return(-0x1000000|(b=function(a){let b=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((a||"").trim());if(!b)return null;let c=3===b[1].length?b[1].split("").map(a=>a+a).join(""):b[1];return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]}(a)||[128,128,128])[2]<<16|b[1]<<8|b[0])>>>0})),g=f.length,n=2,o=1,p=1,q=2,r=null,s=new Uint32Array(0),t=[],u=[],v=new Float32Array(0),w=new Float32Array(0),x=new Float32Array(0),y=new Float32Array(0),z=1,B=1,D=0,E=1,F=0,G=!0,H=!0,I=0,J=performance.now(),K=0,L=0,M=0,N=0,O=!1,V=0,W=0,X=0,Y=0,Z=0,$=!1,aa="",ad=()=>{let a=b.getBoundingClientRect();n=Math.max(1,Math.round(C)),o=Math.max(8,Math.ceil(a.width/n)),p=Math.max(8,Math.ceil(a.height/n)),c.width=o,c.height=p,c.style.width=o*n+"px",c.style.height=p*n+"px",s=new Uint32Array((r=d.createImageData(o,p)).data.buffer),q=Math.ceil(.045*o)+3,D=Math.max(.17*p,92/n),E=Math.max(.3*p,128/n),t=[],u=[];for(let a=0;a<ab;a++){let b=function(a,b,c,d,e,f){let g=d>1?c/(d-1):1,h=a+2*f,l=new Float32Array(h),m=b*(.38+.66*Math.pow(g,1.4)),n=b*(.2+.24*g),o=6-3.8*g,p=.5*b*g*g*g*(.55+.6*i(c,11,e)),q=.5*b*g*g*g*(.55+.6*i(c,13,e)),r=.17*b,s=(i(c,7,e)-.5)*b*.34*(.4+g),t=(0|e)*13+101*c;for(let b=0;b<h;b++){let d=(b-f)/a,e=1-Math.abs(2*j(d*o+3.7*c,.5,t)-1),g=e*e*.62+.24*(1-Math.abs(2*j(d*o*2.3,3.5,t+1)-1))+.14*k(d*o*4.1,9.5,t+2,3),h=Math.min(1.2,Math.abs(2*d-1)),i=m-g*n+s*(d-.5)*2-(d<.5?p:q)*h*h*Math.sqrt(h);l[b]=i<r?r-(r-i)*.25:i}return l}(o,p,a,ab,A,q);for(let a=0;a<b.length;a++)b[a]<D&&(b[a]=D-(D-b[a])*.2);let c=new Float32Array(b.length);for(let d=0;d<b.length;d++)c[d]=.45+1.1*k((d-q)/o*4,5.3*a,A+9,2);t.push(b),u.push(c)}v=new Float32Array(ab*o),w=new Float32Array(ab*o),x=new Float32Array(ab*o),y=new Float32Array((z=(o>>1)+2)*(B=(p>>1)+2)),H=!0},ae=a=>{if(!r)return;let b=ac.current,c=Math.min(64,a-J);J=a;let A=b.interactive&&!e,C=null===U.current?-1:a-U.current,D=1-Math.pow(.82,c/16.7),F=1-Math.pow(.93,c/16.7);M+=(K-M)*D,N+=(L-N)*D,V+=((O&&b.interactive?1:0)-V)*F,X+=((A?W:0)-X)*F,Y*=Math.pow(.965,c/16.7),Z+=Y*c/1e3;let G=(e?0:a/1e3*.045*Math.max(0,b.drift))+Z,I=9/o,P=4.4/p;for(let a=0;a<B;a++){let b=a*P;for(let c=0;c<z;c++){let d=c*I+G,e=.6*j(.45*d-.6*G,.8*b,77),f=k(d+e,b+.4*e,31,3);y[a*z+c]=l(.3,.74,f)}}let Q=new Float32Array(ab),R=new Float32Array(ab),_=new Float32Array(ab),ad=new Float32Array(ab);for(let a=0;a<ab;a++){R[a]=a/(ab-1),Q[a]=C<0?0:m((C-380-170*a)/1300),_[a]=.16+.76*Math.pow(R[a],1.6),ad[a]=p*(.08+.42*R[a]);let b=(1-Q[a])*p*.09,c=Math.round(X*(.25+R[a])*.75*(q-3)),d=t[a],e=d.length-1;for(let f=0;f<o;f++){let g=f+q+c;v[a*o+f]=d[g]+b,w[a*o+f]=d[Math.min(e,g+2)]-d[Math.max(0,g-2)],x[a*o+f]=ad[a]*u[a][g]}}let ae=C<0?1:1-m((C-900)/1800),af=Math.max(0,Math.min(1,b.mist)),ag=Math.max(1,b.radius/n),ah=ag*ag;for(let a=0;a<p;a++){let b=l(0,E,a),c=(a>>1)*z,d=(7&a)*8,e=(a-N)*1.5;for(let j=0;j<o;j++){let k=-1;for(let b=ab-1;b>=0;b--)if(a>=v[b*o+j]){k=b;break}let m=0,n=.3;if(k>=0){let b=R[k],c=a-v[k*o+j],d=x[k*o+j],e=1-l(0,d,c)*(.88-.45*b);m=_[k]*e;let f=.06*w[k*o+j];m+=(f<-.2?-.2:f>.2?.2:f)*(1-l(0,.5*d,c)),m+=(i(j+Math.round(7*v[k*o+j]),0|c,k)-.5)*.07*b,m*=Q[k],n=.95-.5*b}else m=.05*l(.15*p,.6*p,a);let q=y[c+(j>>1)]*af*n;if(V>.01){let a=j-M,b=(a*a+e*e)/ah;if(b<4){let a=V*Math.exp(-b);q*=1-.92*a,k>=0&&(m+=.16*a*Q[k])}}m>.93&&(m=.93),(q+=.55*ae)>1&&(q=1),m=(m*(1-q)+.09*q*(1-ae))*b,s[a*o+j]=f[function(a,b,c){let d=Math.floor((a<0?0:a>1?1:a)*(b-1)+c);return d>b-1?b-1:d}(m,g,h[d+(7&j)])]}}d.putImageData(r,0,0);let ai=S.current,aj=T.current,ak=!1;if(ai&&aj&&b.altimeter&&O&&C>1600){let a=Math.max(0,Math.min(o-1,Math.round(M)));for(let c=ab-1;c>=0;c--){let d=v[c*o+a];if(N>=d-6){var al;ak=!0,ai.style.transform="translate("+(a*n).toFixed(1)+"px,"+(d*n).toFixed(1)+"px)";let e=Math.round(420+2600*((al=p)>0?1-Math.min(1,Math.max(0,d/al)):0)+(ab-1-c)*140).toLocaleString("en-US")+" "+b.altitudeUnit;e!==aa&&(aa=e,aj.textContent=e);break}}}ai&&ak!==$&&($=ak,ai.style.opacity=ak?"1":"0");let am=Math.abs(K-M)+Math.abs(L-N)>.05||Math.abs((O&&b.interactive?1:0)-V)>.005||Math.abs((A?W:0)-X)>.001||Math.abs(Y)>.002;H=C>=0&&C<3400||C<0||am||!e&&b.drift>0},af=a=>{if(F=0,G){let b;if(null===U.current){F=requestAnimationFrame(af);return}((b=null===U.current?-1:performance.now()-U.current)>=0&&b<3400||O||Math.abs(Y)>.002||Math.abs(W-X)>.001||a-I>32)&&(ae(a),I=a),H&&(F=requestAnimationFrame(af))}},ag=()=>{H=!0,!F&&G&&(F=requestAnimationFrame(af))},ah=c=>{let d=ac.current;if(!d.interactive&&!d.altimeter)return;let e=a.getBoundingClientRect();W=e.width>0?(c.clientX-e.left)/e.width*2-1:0;let f=b.getBoundingClientRect(),g=(c.clientX-f.left)/n,h=(c.clientY-f.top)/n,i=O;O=g>=0&&h>=0&&g<o&&h<p,K=g,L=h,O&&!i&&(M=K,N=L),ag()},ai=()=>{W=0,O=!1,ag()},aj=a=>{!ac.current.interactive||e||!O||a.target.closest("a,button")||(Y+=K<o/2?1.4:-1.4,ag())};ad(),ae(performance.now()),ag(),a.addEventListener("pointermove",ah),a.addEventListener("pointerleave",ai),a.addEventListener("pointerdown",aj);let ak=new ResizeObserver(()=>{ad(),ae(performance.now()),ag()});ak.observe(b);let al=new IntersectionObserver(a=>{(G=!a[0]||a[0].isIntersecting)&&(J=performance.now(),ag())});return al.observe(a),()=>{cancelAnimationFrame(F),ak.disconnect(),al.disconnect(),a.removeEventListener("pointermove",ah),a.removeEventListener("pointerleave",ai),a.removeEventListener("pointerdown",aj)}},[ad]);let ae=w??"© "+new Date().getFullYear()+" "+a+". All rights reserved.",af=a=>({"--d":a});return(0,b.jsxs)("footer",{ref:P,className:"cdf-root"+(V?" cdf-in":"")+(O?" "+O:""),style:{minHeight:M,"--cdf-scene-min":N,"--cdf-paper":$.paper,"--cdf-ink":$.ink,"--cdf-muted":$.muted,"--cdf-line":$.line,"--cdf-heart":$.heart,"--cdf-deep":aa,"--cdf-accent":_[Math.max(1,_.length-3)],"--cdf-n":u.length,"--cdf-max":J,"--cdf-sans":K,"--cdf-mono":L},children:[(0,b.jsx)("style",{children:n}),(0,b.jsxs)("div",{className:"cdf-frame",children:[(0,b.jsxs)("div",{className:"cdf-top",children:[(0,b.jsxs)("div",{className:"cdf-brand",children:[(0,b.jsxs)("a",{className:"cdf-logo cdf-r",style:af(140),href:r,children:[s??(0,b.jsx)(p,{}),(0,b.jsx)("span",{children:a})]}),""!==t?(0,b.jsx)("p",{className:"cdf-tag cdf-r",style:af(230),children:t??"Small-lot coffee from high ground, roasted to order."}):null,v.length?(0,b.jsx)("ul",{className:"cdf-social",children:v.map((a,c)=>(0,b.jsx)("li",{className:"cdf-r",style:af(320+60*c),children:(0,b.jsx)("a",{href:a.href||"#","aria-label":a.label||g[a.icon],children:(0,b.jsx)(q,{icon:a.icon})})},a.icon+c))}):null]}),u.map((a,c)=>(0,b.jsxs)("nav",{className:"cdf-col","aria-label":a.title,children:[(0,b.jsx)("h3",{className:"cdf-r",style:af(260+110*c),children:a.title}),(0,b.jsx)("ul",{children:a.links.map((a,d)=>(0,b.jsx)("li",{className:"cdf-r",style:af(330+110*c+55*d),children:(0,b.jsxs)("a",{className:"cdf-link",href:a.href||"#",children:[a.label,a.badge?(0,b.jsx)("span",{className:"cdf-badge",children:a.badge}):null]})},a.label))})]},a.title))]}),(0,b.jsxs)("div",{className:"cdf-bar cdf-r",style:af(1250),children:[(0,b.jsx)("p",{children:ae}),x?(0,b.jsxs)("a",{className:"cdf-credit",href:x.href||"#",children:["Made with",(0,b.jsx)("svg",{className:"cdf-heart",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,b.jsx)("path",{fill:"currentColor",d:"M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"})}),(0,b.jsx)("span",{className:"cdf-sr",children:"love"}),"by ",x.label]}):null]}),(0,b.jsxs)("div",{ref:Q,className:"cdf-scene",children:[(0,b.jsx)("canvas",{ref:R,"aria-hidden":"true"}),(0,b.jsxs)("div",{ref:S,className:"cdf-alt","aria-hidden":"true",children:[(0,b.jsx)("b",{}),(0,b.jsx)("i",{}),(0,b.jsx)("span",{ref:T})]})]})]})]})}function p(){return(0,b.jsxs)("svg",{className:"cdf-mark",viewBox:"0 0 30 21","aria-hidden":"true",children:[(0,b.jsx)("path",{fill:"currentColor",d:"M0 21 L9 9 L12 11.5 L17 1.5 L21 9 L24 7 L30 21 Z"}),(0,b.jsx)("rect",{className:"cdf-mist-a",x:"-2",y:"12.6",width:"19",height:"1.7"}),(0,b.jsx)("rect",{className:"cdf-mist-b",x:"13",y:"16.4",width:"19",height:"1.7"})]})}function q({icon:a}){return"instagram"===a?(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8","aria-hidden":"true",children:[(0,b.jsx)("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),(0,b.jsx)("circle",{cx:"12",cy:"12",r:"4.2"}),(0,b.jsx)("circle",{cx:"17.4",cy:"6.6",r:"1",fill:"currentColor",stroke:"none"})]}):"linkedin"===a?(0,b.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:[(0,b.jsx)("rect",{x:"3",y:"9",width:"3.6",height:"12"}),(0,b.jsx)("circle",{cx:"4.8",cy:"4.8",r:"2.1"}),(0,b.jsx)("path",{d:"M10 9h3.4v1.7c.6-1 1.9-2 3.9-2 3.3 0 4.3 2.1 4.3 5.3V21h-3.6v-6.2c0-1.5-.3-2.9-2.1-2.9s-2.3 1.3-2.3 2.8V21H10z"})]}):"github"===a?(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,b.jsx)("path",{d:"M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.4 9.4 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.1 10.1 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"})}):"youtube"===a?(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,b.jsx)("path",{d:"M21.6 7.2a2.6 2.6 0 0 0-1.8-1.9C18.2 4.9 12 4.9 12 4.9s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.9C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.9c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.9c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15.1V8.9l5.2 3.1L10 15.1z"})}):(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,b.jsx)("path",{d:"M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.33l4.37 5.78L17.75 3zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2z"})})}a.s(["default",0,function(){return(0,b.jsx)("div",{className:"w-full",children:(0,b.jsx)(o,{seed:41,ridges:7,name:"Calder Coffee",tagline:"Small-lot beans from volcanic highlands, roasted to order in Bristol and posted the same week.",columns:[{title:"Shop",links:[{label:"Single origins"},{label:"Blends"},{label:"Subscriptions",badge:"Save 15%"},{label:"Gift cards"}]},{title:"Origins",links:[{label:"Guatemala"},{label:"Ethiopia"},{label:"Java",badge:"New"}]},{title:"Help",links:[{label:"Brew guides"},{label:"Shipping"},{label:"Wholesale"},{label:"Contact"}]}],socials:[{icon:"instagram",href:"https://instagram.com"},{icon:"youtube",href:"https://youtube.com"},{icon:"x",href:"https://x.com"}],copyright:"© 2026 Calder Coffee Roasters Ltd. Roasted in small batches.",credit:{label:"Hearth Studio",href:"#"}})})}],68061)}]);