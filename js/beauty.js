(()=>{
const c=document.querySelector("#skills .skill-cloud");
if(c&&!c.classList.contains("mq")){
 const t=document.createElement("div");t.className="mq-track";
 const chips=[...c.children];chips.forEach(x=>t.appendChild(x));
 for(let r=0;r<3;r++)chips.forEach(x=>{const k=x.cloneNode(true);k.setAttribute("aria-hidden","true");t.appendChild(k)});
 c.appendChild(t);c.classList.add("mq");c.classList.remove("rv");c.style.opacity="";
}
const g=document.getElementById("grid");if(!g)return;
const done=i=>i.classList.add("ld");
const prep=()=>g.querySelectorAll(".im img:not(.bu)").forEach(i=>{i.classList.add("bu");if(i.complete&&i.naturalWidth)requestAnimationFrame(()=>done(i));else{i.addEventListener("load",()=>done(i),{once:true});i.addEventListener("error",()=>done(i),{once:true})}});
prep();new MutationObserver(prep).observe(g,{childList:true,subtree:true});
})();
/* v5.2: split footer name into per-letter spans (re-split after language change). */
(()=>{
const seg=window.Intl&&Intl.Segmenter?new Intl.Segmenter(undefined,{granularity:"grapheme"}):null;
const split=el=>{if(el.querySelector(".ch"))return;const t=el.textContent;if(!t.trim())return;const parts=seg?[...seg.segment(t)].map(s=>s.segment):[...t];el.setAttribute("aria-label",t);el.innerHTML=parts.map(c=>c===" "?" ":`<span class="ch" aria-hidden="true">${c.replace(/[&<>]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[m])}</span>`).join("")};
document.querySelectorAll(".footer-brand>span[data-i]").forEach(el=>{split(el);new MutationObserver(()=>split(el)).observe(el,{childList:true})});
document.querySelectorAll(".cell,.skill-chip,.visits,.footer-note,.si,.mini-icon,.timeline-heading-icon,.timeline-year,.skill-modal-close,.orion-settings-close").forEach(e=>e.classList.add("hv-t"));
})();
/* v5.4: smooth footer-name wave — pointer tracked on the whole name, letters eased per frame (no hover flicker). */
(()=>{
const b=document.querySelector(".footer-brand");if(!b||!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
const R=document.documentElement,off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
let L=[],px=-1e4,inside=false,raf=0,hot=null;
const measure=()=>{L=[...b.querySelectorAll(".ch")].map(el=>{const r=el.getBoundingClientRect();return{el,x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,c:0}})};
const tick=()=>{raf=0;let moving=false,best=null,bd=1e9;
 const sig=(L[0]?L[0].w:30)*1.15;
 for(const o of L){const d=px-o.x,t=inside?Math.exp(-(d*d)/(2*sig*sig)):0;
  o.c+=(t-o.c)*.18;if(Math.abs(t-o.c)>.002)moving=true;else o.c=t;
  const ad=Math.abs(d);if(inside&&ad<bd){bd=ad;best=o}
  o.el.style.transform=o.c>.001?`translate3d(0,${(-.2*o.c).toFixed(4)}em,0) scale(${(1+.14*o.c).toFixed(4)})`:"";}
 const h=best&&bd<best.w*.9?best.el:null;if(h!==hot){hot&&hot.classList.remove("hot");h&&h.classList.add("hot");hot=h}
 if(moving)raf=requestAnimationFrame(tick);else if(!inside)b.classList.remove("fx-on")};
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
b.addEventListener("pointerenter",e=>{if(off())return;const keep=new Map(L.map(o=>[o.el,o.c]));measure();L.forEach(o=>o.c=keep.get(o.el)||0);b.classList.add("fx-on");inside=true;px=e.clientX;go()});
b.addEventListener("pointermove",e=>{if(!inside)return;px=e.clientX;go()},{passive:true});
b.addEventListener("pointerleave",()=>{inside=false;go()});
})();
/* v5.5: touch feedback (springy press) + footer-name tap wave. Passive listeners only. */
(()=>{
if(matchMedia("(hover:hover) and (pointer:fine)").matches)return;
const R=document.documentElement,off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
const SEL=".cell,.skill-chip,.visits,.footer-note,.now-list li,.potd,.btn,.btn-i,.fbtn,.footer-social a,.footer-links a,#services .srv>.card,#skills .extra-card,#journey .timeline-item,#contact .contact-direct-item,#social .s-card,#grid .item";
let cur=null,t0=0;
const up=()=>{if(!cur)return;const el=cur;cur=null;const wait=Math.max(0,90-(performance.now()-t0));setTimeout(()=>{el.classList.remove("tap");el.classList.add("untap");setTimeout(()=>el.classList.remove("untap"),520)},wait)};
document.addEventListener("pointerdown",e=>{if(off()||e.pointerType==="mouse")return;const el=e.target.closest&&e.target.closest(SEL);if(!el)return;cur=el;t0=performance.now();el.classList.remove("untap");el.classList.add("tap")},{passive:true});
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,up,{passive:true}));
addEventListener("scroll",()=>{if(cur)up()},{passive:true,capture:true});
const b=document.querySelector(".footer-brand");
if(b)b.addEventListener("click",e=>{if(off())return;const L=[...b.querySelectorAll(".ch")];if(!L.length)return;
 let k=L.indexOf(e.target.closest(".ch"));if(k<0){let bd=1e9;L.forEach((c,i)=>{const r=c.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));if(d<bd){bd=d;k=i}})}
 L.forEach((c,i)=>{if(c.classList.contains("egg-jump"))return;c.classList.remove("m-wave");void c.offsetWidth;c.style.animationDelay=(Math.abs(i-k)*60)+"ms";c.classList.add("m-wave")});
 setTimeout(()=>L.forEach(c=>{if(c.classList.contains("m-wave")){c.classList.remove("m-wave");c.style.animationDelay=""}}),1400)});
})();
