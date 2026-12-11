/* v6.6 smoothness layer: pause off-screen/looping animations, cheaper scroll work */
(()=>{
const R=document.documentElement,B=document.body;
if(!("IntersectionObserver" in window))return;
/* 1. pause infinite CSS animations in blocks that are not near the viewport */
const io=new IntersectionObserver(es=>{for(const e of es)e.target.classList.toggle("v66-off",!e.isIntersecting)},{rootMargin:"160px 0px"});
document.querySelectorAll("main>section,main>.identity-ribbon,footer").forEach(el=>io.observe(el));
/* 2. pause everything while the browser tab is hidden */
document.addEventListener("visibilitychange",()=>R.classList.toggle("v66-hidden",document.hidden));
/* 3. pause hover/tilt effects while the page is actively scrolling (no style churn mid-scroll) */
let st=0;addEventListener("scroll",()=>{if(!st)B.classList.add("v66-scrolling");clearTimeout(st);st=setTimeout(()=>{B.classList.remove("v66-scrolling");st=0},140)},{passive:true});
})();
