/* v6.4: section nav (desktop), signature, contact note, sound in settings, calmer effects, text de-dup */
(()=>{
const R=document.documentElement,bn=()=>R.lang==="bn"||(typeof lang!=="undefined"&&lang==="bn");
const off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
if(typeof T!=="undefined"){
 Object.assign(T.en,{now_learn:"Modern web design & AI tools",con_eta:"Usually replies within 24 hours",pref_sound:"Ambient sound (soft background tone)",nav_home:"Home"});
 Object.assign(T.bn,{now_learn:"আধুনিক ওয়েব ডিজাইন ও এআই টুলস",con_eta:"সাধারণত ২৪ ঘণ্টার মধ্যে উত্তর দিই",pref_sound:"হালকা ব্যাকগ্রাউন্ড সাউন্ড",nav_home:"হোম"});
}
const sync=()=>{if(typeof T==="undefined")return;const L=T[bn()?"bn":"en"];document.querySelectorAll("[data-i=now_learn],[data-i=con_eta],[data-i=pref_sound]").forEach(e=>{const v=L[e.dataset.i];if(v)e.textContent=v})};
sync();

/* ambient sound lives in Settings now (nav button hidden, still drives the audio) */
const sb=document.getElementById("sound"),ps=document.getElementById("pref-sound");
if(sb&&ps){ps.checked=sb.getAttribute("aria-pressed")==="true";
 ps.addEventListener("change",()=>{if((sb.getAttribute("aria-pressed")==="true")!==ps.checked)sb.click()});
 new MutationObserver(()=>{ps.checked=sb.getAttribute("aria-pressed")==="true"}).observe(sb,{attributes:true,attributeFilter:["aria-pressed"]});
 const rs=document.getElementById("pref-reset");rs&&rs.addEventListener("click",()=>{if(ps.checked){ps.checked=false;ps.dispatchEvent(new Event("change"))}});}

/* signature draw-in */
const sig=document.querySelector(".about-sign");
if(sig){if(off()||!("IntersectionObserver"in window))sig.classList.add("drawn");else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){sig.classList.add("drawn");io.disconnect()}}),{threshold:.6});io.observe(sig)}}

/* desktop mini section navigation */
const desk=matchMedia("(min-width:1100px) and (hover:hover) and (pointer:fine)");
const ids=["home","about","services","skills","journey","gallery","social","contact"].filter(id=>document.getElementById(id));
const nav=document.createElement("div");nav.className="sec-nav";nav.setAttribute("role","navigation");nav.setAttribute("aria-label","Sections");
const links=ids.map(id=>{const a=document.createElement("a");a.href="#"+id;a.dataset.sec=id;a.innerHTML="<span></span><i></i>";nav.appendChild(a);return a});
const label=()=>{links.forEach(a=>{const id=a.dataset.sec,h=document.querySelector("#"+id+" h2");let t=id==="home"?T[bn()?"bn":"en"].nav_home:"";
 if(h&&!t){const c=h.cloneNode(true);c.querySelectorAll(".sec-no").forEach(n=>n.remove());t=c.textContent.replace(/\s+/g," ").trim()}a.querySelector("span").textContent=t;a.setAttribute("aria-label",t)})};
label();new MutationObserver(label).observe(R,{attributes:true,attributeFilter:["lang"]});
document.body.appendChild(nav);
links.forEach(a=>a.addEventListener("click",e=>{const el=document.getElementById(a.dataset.sec);if(!el)return;e.preventDefault();el.scrollIntoView({behavior:off()?"auto":"smooth",block:"start"});history.replaceState(null,"","#"+a.dataset.sec)}));
if("IntersectionObserver"in window){const vis=new Map();const io=new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target.id,e.isIntersecting?e.intersectionRatio:0));
 let best=null,bv=0;ids.forEach(id=>{const v=vis.get(id)||0;if(v>bv){bv=v;best=id}});if(best)links.forEach(a=>a.classList.toggle("on",a.dataset.sec===best))},{rootMargin:"-35% 0px -45% 0px",threshold:[0,.01,.25,.5,1]});
 ids.forEach(id=>io.observe(document.getElementById(id)))}
const show=()=>nav.classList.toggle("ready",desk.matches&&document.body.classList.contains("entered"));
show();desk.addEventListener?desk.addEventListener("change",show):desk.addListener(show);
new MutationObserver(show).observe(document.body,{attributes:true,attributeFilter:["class"]});

if(typeof applyLang==="function"){const o=applyLang;window.applyLang=applyLang=function(){o.apply(this,arguments);try{sync();label()}catch(e){}}}
})();
