/* v6.1: glass pointer shape, identity reveal, motto bouncy wave */
(()=>{
const R=document.documentElement,off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
/* glass pointer */
const c=document.querySelector(".og-cur");
if(c&&!c.firstChild){c.innerHTML='<svg viewBox="0 0 26 30"><path class="gp-b" d="M3 2 L3 24.5 L8.6 19.4 L12.4 27.6 L16.4 25.8 L12.7 17.8 L20.2 17.4 Z"/><path class="gp-s" d="M5.4 6.5 L5.4 16"/></svg>';
 const ring=document.querySelector(".og-ring");
 if(ring)new MutationObserver(()=>{c.classList.toggle("big",ring.classList.contains("big"));c.classList.toggle("down",ring.classList.contains("down"))}).observe(ring,{attributes:true,attributeFilter:["class"]});}
/* identity sheen on view */
const rib=document.querySelector(".identity-ribbon");
if(rib&&"IntersectionObserver"in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){rib.classList.add("in");io.disconnect()}},{threshold:.5});io.observe(rib)}
/* motto */
const box=document.querySelector(".footer-motto"),line=box&&box.querySelector(".fm-line");
if(!line||!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
box.classList.add("fm-js");
let xs=[],px=null,raf=0,on=false;
const measure=()=>{xs=[...line.children].map(ch=>{const r=ch.getBoundingClientRect();return r.left+r.width/2})};
const paint=()=>{raf=0;const cs=line.children;const w=(line.getBoundingClientRect().width/Math.max(cs.length,1))||14;
 for(let i=0;i<cs.length;i++){const el=cs[i],s=el.firstChild;if(!s)continue;
  if(px===null||el.classList.contains("sp")){s.style.transform="";el.classList.remove("h1","h2");continue}
  const d=(xs[i]-px)/w,k=Math.exp(-d*d/3.2),lift=k*11;
  s.style.transform=lift>.3?`translate3d(0,${(-lift).toFixed(2)}px,0) scale(${(1+k*.18).toFixed(3)})`:"";
  el.classList.toggle("h2",k>.75);el.classList.toggle("h1",k>.35&&k<=.75)}};
const req=()=>{if(!raf)raf=requestAnimationFrame(paint)};
line.addEventListener("pointerenter",e=>{if(e.pointerType!=="mouse"||!box.classList.contains("fm-done")||off())return;on=true;measure()});
line.addEventListener("pointermove",e=>{if(!on)return;px=e.clientX;req()},{passive:true});
line.addEventListener("pointerleave",()=>{if(!on)return;on=false;px=null;req()});
new MutationObserver(()=>{xs=[]}).observe(line,{childList:true});
addEventListener("resize",()=>{if(on)measure()},{passive:true});
})();
