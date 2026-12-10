/* Lightweight pointer parallax: update transforms only on desktop fine pointers. */
(()=> {
 if(!matchMedia("(hover:hover) and (pointer:fine) and (min-width:761px)").matches) return;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 const targets=document.querySelectorAll("#home .night-glass-panel,#about .royal,#about .about-txt,#services .srv>.card,#skills .extra-grid>.extra-card,#journey .timeline-item,#projects .project-card,#gallery #grid .item,#social .s-card,#contact .contact-direct-item");
 targets.forEach(el=>{
  let raf=0;
  el.addEventListener("pointermove",e=>{
   const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   if(raf)cancelAnimationFrame(raf);
   raf=requestAnimationFrame(()=>{el.style.setProperty("--og-pointer-x",(x*4.5).toFixed(2)+"deg");el.style.setProperty("--og-pointer-y",(-y*4.5).toFixed(2)+"deg")});
  },{passive:true});
  el.addEventListener("pointerleave",()=>{if(raf)cancelAnimationFrame(raf);el.style.removeProperty("--og-pointer-x");el.style.removeProperty("--og-pointer-y")},{passive:true});
 });
})();
