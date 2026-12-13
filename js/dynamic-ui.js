(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||root.classList.contains("reduce-motion")||root.classList.contains("motion-off");
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
/* 1: time-of-day palette (Bangladesh time) */
const hourFmt=new Intl.DateTimeFormat("en-US",{hour:"numeric",hour12:false,timeZone:"Asia/Dhaka"});
function daypart(){const h=Number(hourFmt.format(new Date()))%24;root.dataset.daypart=h>=5&&h<12?"morning":h>=12&&h<16?"afternoon":h>=16&&h<21?"evening":"night"}
daypart();setInterval(daypart,60000);
/* 4: hero parallax, only while hero is on screen */
const hero=$("#home"),img=$("#home .night-image");let heroOn=true,tk=false,lastY=-1;
if(hero&&img){
  new IntersectionObserver(es=>{heroOn=es[0].isIntersecting},{rootMargin:"100px"}).observe(hero);
  const upd=()=>{tk=false;if(!heroOn||reduced())return;const y=Math.round(Math.min(scrollY,innerHeight*1.2)*.22);if(y!==lastY){lastY=y;img.style.translate=`0 ${y}px`}};
  addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});
}
/* 3 + 7: card ring + spotlight */
/* v6.9: read all positions first, then write (avoids a style recalculation per card on load) */
const dynEls=$$("#services .srv>.card,#skills .extra-grid>.extra-card,#projects .project-card,#journey .timeline-item,#contact .contact-direct-item,#social .s-card").filter(el=>!el.querySelector(":scope>.dyn-fx"));
const dynStatic=dynEls.map(el=>getComputedStyle(el).position==="static");
dynEls.forEach((el,di)=>{
  if(dynStatic[di])el.style.position="relative";
  el.classList.add("dyn-host");const fx=document.createElement("span");fx.className="dyn-fx";fx.setAttribute("aria-hidden","true");el.appendChild(fx);
  if(!fine)return;let raf=0,mx=0,my=0;
  el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;fx.style.setProperty("--mx",mx+"px");fx.style.setProperty("--my",my+"px")})},{passive:true});
});
/* 5: section titles reveal letter by letter (words in Bangla) */
const seg=typeof Intl.Segmenter==="function"?new Intl.Segmenter(undefined,{granularity:"grapheme"}):null;
function split(h){
  if(reduced()||h.dataset.dynBusy)return;h.dataset.dynBusy="1";const orig=h.innerHTML,bn=root.lang==="bn";let n=0;
  const walk=node=>{[...node.childNodes].forEach(c=>{
    if(c.nodeType===3){const parts=bn?c.textContent.split(/(\s+)/):(seg?[...seg.segment(c.textContent)].map(s=>s.segment):[...c.textContent]);
      const f=document.createDocumentFragment();parts.forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}
        const s=document.createElement("span");s.className="dyn-ch";s.style.animationDelay=(n++*(bn?50:20))+"ms";s.textContent=t;f.appendChild(s)});c.replaceWith(f)}
    else if(c.nodeType===1)walk(c)})};
  walk(h);setTimeout(()=>{h.innerHTML=orig;delete h.dataset.dynBusy},n*(bn?50:20)+560);
}
const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){hio.unobserve(e.target);split(e.target)}}),{threshold:0,rootMargin:"0px 0px -2% 0px"});
/* v4.5: heading letter-split removed for smooth reveals */
const vio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("h-vis",e.isIntersecting)),{rootMargin:"60px 0px"});
$$("main section h2").forEach(h=>vio.observe(h));
/* 6: visitor counter counts up */
const vc=$("#vcount"),visits=$(".visits");
if(vc&&visits){
  const toNum=t=>{const d=String(t).replace(/[০-৯]/g,c=>"০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g,"");return d?Number(d):null};
  let done=false,seen=false,animating=false;
  const run=()=>{const target=toNum(vc.textContent);if(done||!seen||target===null||reduced())return;done=true;animating=true;
    const loc=root.lang==="bn"?"bn-BD":"en-US",t0=performance.now(),dur=1300;
    const step=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(target*(1-Math.pow(1-k,3)));vc.textContent=v.toLocaleString(loc);if(k<1)requestAnimationFrame(step);else animating=false};requestAnimationFrame(step)};
  new MutationObserver(()=>{if(!animating)run()}).observe(vc,{childList:true,characterData:true,subtree:true});
  new IntersectionObserver(es=>{if(es[0].isIntersecting){seen=true;run()}},{threshold:.5}).observe(visits);
}
/* 8: circular theme reveal from the theme button */
const tb=$("#theme");
if(tb&&typeof tb.onclick==="function"){const orig=tb.onclick;
  tb.onclick=e=>{if(!document.startViewTransition||reduced())return orig.call(tb,e);
    const r=tb.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    const t=document.startViewTransition(()=>orig.call(tb,e));
    t.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:560,easing:"cubic-bezier(.4,0,.2,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{})}}
/* 9: gallery photo grows from its tile into the viewer */
if(typeof window.openLb==="function"){const origOpen=window.openLb;
  window.openLb=function(i){const tile=document.querySelector(`#grid .item[data-index="${i}"] img`),r0=tile&&tile.getBoundingClientRect();
    origOpen.apply(this,arguments);if(!r0||!r0.width||reduced())return;
    const im=document.getElementById("lbPhoto");if(!im)return;
    const go=()=>{const r1=im.getBoundingClientRect();if(!r1.width)return;
      const s=Math.max(r0.width/r1.width,r0.height/r1.height),dx=(r0.left+r0.width/2)-(r1.left+r1.width/2),dy=(r0.top+r0.height/2)-(r1.top+r1.height/2);
      im.animate([{transform:`translate3d(${dx}px,${dy}px,0) scale(${s})`,opacity:.6},{transform:"none",opacity:1}],{duration:440,easing:"cubic-bezier(.2,.8,.2,1)"})};
    if(im.complete&&im.naturalWidth)requestAnimationFrame(go);else im.addEventListener("load",()=>requestAnimationFrame(go),{once:true})}}
})();
