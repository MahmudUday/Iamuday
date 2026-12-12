/* v6.8: Mahmud Uday focus — floating dock nav, scroll-drawn journey timeline, magnetic buttons */
(()=>{
const R=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const bn=()=>R.lang==="bn"||(typeof lang!=="undefined"&&lang==="bn");
const off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(hover:hover) and (pointer:fine)");
R.classList.add("v68");

/* ---------- 1. Floating dock navigation ---------- */
const ic=p=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ft=document.querySelector("footer");if(ft&&!ft.id)ft.id="site-footer";
const D=[
 ["home",{en:"Home",bn:"হোম"},ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),["home"]],
 ["about",{en:"About",bn:"পরিচিতি"},ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),["about","now-card-wrap"]],
 ["skills",{en:"Skills",bn:"দক্ষতা"},ic('<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'),["skills"]],
 ["journey",{en:"Journey",bn:"যাত্রা"},ic('<circle cx="6" cy="5" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="M6 7.2V10a4 4 0 004 4h4a4 4 0 014 2.8"/>'),["journey"]],
 ["gallery",{en:"Gallery",bn:"গ্যালারি"},ic('<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/>'),["gallery"]],
 ["contact",{en:"Contact",bn:"যোগাযোগ"},ic('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5L12 13l8.5-6.5"/>'),["social","contact","site-footer"]]
].filter(d=>document.getElementById(d[0]));
const dock=document.createElement("div");dock.className="u-dock";dock.setAttribute("role","navigation");dock.setAttribute("aria-label","Section navigation");
dock.innerHTML=`<div class="u-dock-in">${D.map(d=>`<a href="#${d[0]}" data-d="${d[0]}">${d[2]}<span class="u-tip"></span></a>`).join("")}<i class="u-dock-pill" aria-hidden="true"></i></div>`;
document.body.appendChild(dock);
const links=$$(".u-dock a"),pill=dock.querySelector(".u-dock-pill");
const labels=()=>{const L=bn()?"bn":"en";links.forEach((a,k)=>{const t=D[k][1][L];a.setAttribute("aria-label",t);a.querySelector(".u-tip").textContent=t});dock.setAttribute("aria-label",bn()?"সেকশন নেভিগেশন":"Section navigation")};
labels();
if(typeof applyLang==="function"){const o=applyLang;window.applyLang=applyLang=function(){o.apply(this,arguments);try{labels()}catch(e){}}}
let act=-1;
const setAct=k=>{if(k===act||k<0)return;act=k;links.forEach((a,i)=>{a.classList.toggle("on",i===k);if(i===k)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});const a=links[k];pill.style.transform=`translate3d(${a.offsetLeft}px,0,0)`;pill.style.width=a.offsetWidth+"px";dock.classList.add("has-act")};
const map={};D.forEach((d,k)=>d[3].forEach(id=>map[id]=k));
const seen=new Map();
const io=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target.id,e.isIntersecting));for(const id of Object.keys(map).sort((a,b)=>document.getElementById(b).offsetTop-document.getElementById(a).offsetTop)){if(seen.get(id)){setAct(map[id]);break}}},{rootMargin:"-42% 0px -52% 0px"});
Object.keys(map).forEach(id=>{const el=document.getElementById(id);el&&io.observe(el)});
links.forEach(a=>a.addEventListener("click",e=>{const t=document.getElementById(a.dataset.d);if(!t)return;e.preventDefault();t.scrollIntoView({behavior:off()?"auto":"smooth",block:"start"});history.replaceState(null,"","#"+a.dataset.d)}));
addEventListener("resize",()=>{const k=act;act=-1;setAct(k)},{passive:true});
setAct(0);

/* ---------- 2. Journey timeline drawn on scroll ---------- */
const lists=$$("#journey .timeline-list");
const tl=lists.map(L=>{const f=document.createElement("i");f.className="tl-fill";f.setAttribute("aria-hidden","true");L.appendChild(f);return{L,f,items:[...L.querySelectorAll(".timeline-item")]}});
R.classList.add("tl-on");

/* ---------- shared scroll loop (one rAF per frame, transform only; offsets cached) ---------- */
let geo=[];const measure=()=>{const y=scrollY;geo=tl.map(o=>{const r=o.L.getBoundingClientRect();return{top:r.top+y,h:r.height,items:o.items.map(i=>i.getBoundingClientRect().top+y)}})};
let ticking=false,shown=null;const st=tl.map(()=>({p:-1,lit:[]}));
const frame=()=>{ticking=false;const y=scrollY,vh=innerHeight;
 const sh=y>vh*.45;if(sh!==shown){shown=sh;dock.classList.toggle("show",sh)}
 const line=y+vh*.72,o2=off();
 tl.forEach((o,k)=>{const g=geo[k];if(!g)return;const p=o2?1:Math.min(1,Math.max(0,(line-g.top-10)/Math.max(1,g.h-20)));const q=Math.round(p*400)/400;if(q!==st[k].p){st[k].p=q;o.f.style.transform=`scaleY(${q})`}
  o.items.forEach((i,j)=>{const l=o2||g.items[j]<line;if(st[k].lit[j]!==l){st[k].lit[j]=l;i.classList.toggle("lit",l)}})});
};
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(frame)}};
measure();addEventListener("scroll",req,{passive:true});addEventListener("resize",()=>{measure();req()},{passive:true});addEventListener("load",()=>{measure();req()});
if("ResizeObserver" in window){const ro=new ResizeObserver(()=>{measure();req()});ro.observe(document.body)}
req();
/* hide dock while photo viewer / settings / skill popup is open */
const blk=["lb","orion-settings","skill-modal"].map(id=>document.getElementById(id)).filter(Boolean);
const upd=()=>dock.classList.toggle("blocked",blk.some(e=>e.getAttribute("aria-hidden")==="false"));
const mo=new MutationObserver(upd);blk.forEach(e=>mo.observe(e,{attributes:true,attributeFilter:["aria-hidden"]}));upd();

/* ---------- 3. Magnetic buttons (desktop mouse only) ---------- */
const MAG=".cta .btn,.contact-submit,#copyEmail,.share-btn,.more-btn,nav#nav .btn-i,.u-dock a";
let cur=null,raf=0,tx=0,ty=0;
const apply=()=>{raf=0;if(cur)cur.style.setProperty("--mx",tx.toFixed(2)+"px"),cur.style.setProperty("--my",ty.toFixed(2)+"px")};
const reset=el=>{el.style.setProperty("--mx","0px");el.style.setProperty("--my","0px")};
document.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||!fine.matches||off())return;const el=e.target.closest&&e.target.closest(MAG);
 if(el!==cur){if(cur)reset(cur);cur=el}
 if(!el)return;R.classList.add("mag-on");const r=el.getBoundingClientRect(),k=el.closest(".u-dock")?.18:.28,lim=el.closest(".u-dock")?4:8;
 tx=Math.max(-lim,Math.min(lim,(e.clientX-(r.left+r.width/2))*k));ty=Math.max(-lim,Math.min(lim,(e.clientY-(r.top+r.height/2))*k));if(!raf)raf=requestAnimationFrame(apply)},{passive:true});
document.addEventListener("pointerleave",()=>{if(cur)reset(cur);cur=null});

/* ---------- 4. Accessibility polish ---------- */
const fixWx=()=>$$(".wx-word[aria-label]").forEach(w=>{if(w.getAttribute("role")!=="img")w.setAttribute("role","img")});fixWx();
const W=document.getElementById("welcome");if(W){const m=new MutationObserver(fixWx);m.observe(W,{subtree:true,childList:true,attributes:true,attributeFilter:["aria-label"]});setTimeout(()=>m.disconnect(),15000)}
const setAlt=()=>$$("#grid .item img").forEach(im=>{const t=im.closest(".item")?.getAttribute("aria-label");if(t&&(!im.alt||im.alt===t))im.alt=(bn()?"মাহমুদ উদয়ের তোলা ছবি — ":"Photo by Mahmud Uday — ")+t});
const g=$("#grid");if(g){new MutationObserver(setAlt).observe(g,{childList:true});setAlt()}
$$("#lb .lbb,#top,.share-btn").forEach(b=>{if(!b.getAttribute("type"))b.setAttribute("type","button")});
const prefLbl=()=>{const s=document.querySelector('[data-i="pref_nosecnav"]');if(s)s.textContent=bn()?"নিচের নেভিগেশন ডক লুকান":"Hide bottom navigation dock"};prefLbl();
if(typeof applyLang==="function"){const o2=applyLang;window.applyLang=applyLang=function(){o2.apply(this,arguments);try{prefLbl();setAlt()}catch(e){}}}
})();
