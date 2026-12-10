/* v6.2: identity one-line fit + live animation, icon idle motion (only while visible) */
(()=>{
const rib=document.querySelector(".identity-ribbon"),inn=rib&&rib.querySelector(".identity-inner");
if(inn){
 const loc=inn.querySelector(".identity-location"),brand=inn.querySelector(".identity-brand");
 if(loc&&brand&&!inn.querySelector(".identity-dot")){const mk=()=>{const d=document.createElement("span");d.className="identity-dot";d.setAttribute("aria-hidden","true");return d};
  inn.insertBefore(mk(),inn.querySelector(".identity-name"));inn.insertBefore(mk(),loc)}
 [...inn.children].forEach((c,i)=>c.style.setProperty("--k",i));
 let fr=0;const fit=()=>{fr=0;inn.style.fontSize="";const max=rib.clientWidth-parseFloat(getComputedStyle(rib).paddingLeft)*2-4,w=inn.scrollWidth;
  if(w>max){const base=parseFloat(getComputedStyle(inn).fontSize);inn.style.fontSize=Math.max(7.2,base*max/w*.985).toFixed(2)+"px"}};
 const req=()=>{if(!fr)fr=requestAnimationFrame(fit)};
 req();addEventListener("resize",req,{passive:true});document.fonts&&document.fonts.ready.then(req);
 new MutationObserver(req).observe(inn,{subtree:true,characterData:true,childList:true});
}
if(!("IntersectionObserver"in window))return;
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("live",e.isIntersecting)),{rootMargin:"60px 0px"});
document.querySelectorAll(".identity-ribbon,#services,#skills,#journey,#qotd").forEach(el=>io.observe(el));
})();
