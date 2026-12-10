/* v5.3 extras: Photo of the Day, Now card text, ambient sound, footer easter egg. */
(()=>{
if(typeof T==="undefined")return;
Object.assign(T.en,{potd_k:"PHOTO OF THE DAY",potd_aria:"Open photo of the day",now_t:"Currently",now_work_k:"Working as",now_work:"Technical Chemist",now_learn_k:"Learning",now_learn:"AI App & Web Development",now_shoot_k:"Shooting",now_shoot:"Light, people & everyday moments",now_where_k:"Based in",now_where:"Bangladesh",sound_title:"Ambient sound",egg:"✦ You found the secret! Thanks for exploring every corner."});
Object.assign(T.bn,{potd_k:"আজকের ছবি",potd_aria:"আজকের ছবি খুলুন",now_t:"এই মুহূর্তে",now_work_k:"কর্মরত",now_work:"কারিগরি রসায়নবিদ",now_learn_k:"শিখছি",now_learn:"এআই অ্যাপ ও ওয়েব ডেভেলপমেন্ট",now_shoot_k:"ক্যামেরায় ধরছি",now_shoot:"আলো, মানুষ আর প্রতিদিনের মুহূর্ত",now_where_k:"বসবাস",now_where:"বাংলাদেশ",sound_title:"হালকা আবহ সংগীত",egg:"✦ গোপন জিনিসটা খুঁজে পেয়েছেন! প্রতিটা কোণ ঘুরে দেখার জন্য ধন্যবাদ।"});
const reduced=()=>document.documentElement.classList.contains("reduce-motion")||document.documentElement.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Photo of the Day */
const card=document.getElementById("potd"),grid=document.getElementById("grid");
const paint=()=>{
 if(!card||typeof CONFIG==="undefined"||!CONFIG.photos||!CONFIG.photos.length||!grid.querySelector(".item"))return false;
 const now=new Date(),day=Math.floor((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/864e5);
 const i=(day*7+3)%CONFIG.photos.length,p=CONFIG.photos[i],bn=lang==="bn";
 const img=document.getElementById("potdImg"),src=typeof thumbOf==="function"?thumbOf(p.src):p.src;
 if(img.dataset.src!==src){img.dataset.src=src;img.onerror=()=>{if(img.src.indexOf("/thumbs/")>-1)img.src=p.src};img.src=src}
 img.alt=p.title;document.getElementById("potdTitle").textContent=p.title;
 document.getElementById("potdDate").textContent=now.toLocaleDateString(bn?"bn-BD":"en-GB",{day:"numeric",month:"long",year:"numeric"});
 card.setAttribute("aria-label",T[lang].potd_aria);card.dataset.index=i;card.classList.remove("hide");return true};
if(card&&grid){
 if(!paint()){const mo=new MutationObserver(()=>{if(paint())mo.disconnect()});mo.observe(grid,{childList:true})}
 card.addEventListener("click",()=>{const i=+card.dataset.index;if(Number.isNaN(i))return;if(!visible.includes(i))visible.push(i);openLb(i)});
}
/* keep new texts in sync with language switch */
if(typeof applyLang==="function"){const orig=applyLang;window.applyLang=applyLang=function(){orig.apply(this,arguments);try{paint()}catch(e){}}}
try{document.querySelectorAll("[data-i^=now_],[data-i=potd_k]").forEach(e=>{const v=T[lang][e.dataset.i];if(v)e.textContent=v});const sb=document.getElementById("sound");if(sb){sb.title=T[lang].sound_title;sb.setAttribute("aria-label",T[lang].sound_title)}}catch(e){}

/* Ambient sound (generated in-browser, off by default, starts only on click) */
const btn=document.getElementById("sound");let ctx=null,master=null,on=false,nodes=[];
const start=()=>{
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!ctx){ctx=new AC();master=ctx.createGain();master.gain.value=0;
  const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=900;lp.Q.value=.6;lp.connect(master);master.connect(ctx.destination);
  const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.05;lg.gain.value=420;lfo.connect(lg);lg.connect(lp.frequency);lfo.start();
  [110,164.81,220,261.63,329.63,392].forEach((f,k)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.createOscillator(),tg=ctx.createGain();
   o.type=k%2?"sine":"triangle";o.frequency.value=f;o.detune.value=(k%3-1)*6;g.gain.value=.11/(1+k*.35);
   t.frequency.value=.07+k*.023;tg.gain.value=g.gain.value*.7;t.connect(tg);tg.connect(g.gain);o.connect(g);g.connect(lp);o.start();t.start();nodes.push(o,t)})}
 ctx.resume();const n=ctx.currentTime;master.gain.cancelScheduledValues(n);master.gain.setValueAtTime(master.gain.value,n);master.gain.linearRampToValueAtTime(.16,n+2.2)};
const stop=()=>{if(!ctx)return;const n=ctx.currentTime;master.gain.cancelScheduledValues(n);master.gain.setValueAtTime(master.gain.value,n);master.gain.linearRampToValueAtTime(0,n+.9);setTimeout(()=>{if(!on)ctx.suspend()},1000)};
if(btn){btn.addEventListener("click",()=>{on=!on;btn.setAttribute("aria-pressed",String(on));btn.classList.toggle("on",on);on?start():stop()});
 document.addEventListener("visibilitychange",()=>{if(!on||!ctx)return;document.hidden?ctx.suspend():ctx.resume()})}

/* Easter egg: click the big footer name 5 times quickly */
const brand=document.querySelector(".footer-brand");let hits=[];
if(brand){brand.style.cursor="default";brand.addEventListener("click",()=>{const t=Date.now();hits=hits.filter(x=>t-x<2500);hits.push(t);if(hits.length<5)return;hits=[];
 if(!reduced()){brand.querySelectorAll(".ch").forEach((c,k)=>{c.classList.remove("egg-jump");void c.offsetWidth;c.style.animationDelay=(k*55)+"ms";c.classList.add("egg-jump")})}
 let toast=document.getElementById("egg-toast");if(!toast){toast=document.createElement("div");toast.id="egg-toast";toast.className="glass";toast.setAttribute("role","status");document.body.appendChild(toast)}
 toast.textContent=T[lang].egg;toast.classList.remove("show");void toast.offsetWidth;toast.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove("show"),3600)})}
})();
/* v5.6: install button — hidden when already installed; iOS gets Add-to-Home-Screen hint */
(()=>{const b=document.getElementById("installApp");if(!b)return;
const sa=matchMedia("(display-mode: standalone)").matches||navigator.standalone;if(sa){b.hidden=true;return}
const bn=()=>document.documentElement.lang==="bn";const t=()=>{b.title=b.ariaLabel=bn()?"অ্যাপ হিসেবে ইনস্টল":"Install app"};t();
new MutationObserver(t).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
if(ios){b.hidden=false;b.onclick=()=>{let o=document.getElementById("egg-toast");if(!o){o=document.createElement("div");o.id="egg-toast";o.className="glass";o.setAttribute("role","status");document.body.appendChild(o)}
 o.textContent=bn()?"Share ⬆️ চাপুন → “Add to Home Screen” বেছে নিন":"Tap Share ⬆️ → “Add to Home Screen”";o.classList.add("show");clearTimeout(o._t);o._t=setTimeout(()=>o.classList.remove("show"),4200)}}
})();
/* v5.7: grain, entry sheen, section numbers, custom cursor */
(()=>{
const R=document.documentElement,off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
const g=document.createElement("div");g.className="og-grain";g.setAttribute("aria-hidden","true");document.body.appendChild(g);
const sheen=()=>{if(off())return;const s=document.createElement("div");s.className="og-sheen";s.setAttribute("aria-hidden","true");document.body.appendChild(s);setTimeout(()=>s.remove(),1700)};
if(document.body.classList.contains("entered"))sheen();else new MutationObserver((m,o)=>{if(document.body.classList.contains("entered")){o.disconnect();setTimeout(sheen,120)}}).observe(document.body,{attributes:true,attributeFilter:["class"]});
const hs=[...document.querySelectorAll("main section:not(#home):not(#now-card-wrap)")].map(s=>s.querySelector("h2")).filter(Boolean);
const num=()=>{const bn=R.lang==="bn";hs.forEach((h,i)=>{let n=String(i+1).padStart(2,"0");if(bn)n=n.replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);let e=h.querySelector(":scope>.sec-no");if(!e){e=document.createElement("span");e.className="sec-no";e.setAttribute("aria-hidden","true");h.prepend(e)}e.textContent=n})};num();
new MutationObserver(num).observe(R,{attributes:true,attributeFilter:["lang"]});
if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
const c=document.createElement("div"),r=document.createElement("div");c.className="og-cur";r.className="og-ring";r.appendChild(document.createElement("i"));[c,r].forEach(e=>{e.setAttribute("aria-hidden","true");document.body.appendChild(e)});
let x=-100,y=-100,rx=-100,ry=-100,raf=0;
const loop=()=>{raf=0;rx+=(x-rx)*.2;ry+=(y-ry)*.2;c.style.transform=`translate3d(${x}px,${y}px,0)`;r.style.transform=`translate3d(${rx.toFixed(2)}px,${ry.toFixed(2)}px,0)`;if(Math.abs(x-rx)+Math.abs(y-ry)>.3)raf=requestAnimationFrame(loop)};
const HOT="a,button,[role=button],label,select,.item,.potd,.skill-chip,.cell,summary";
addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;if(off()||R.classList.contains("no-ogcur")){R.classList.remove("og-on");return}x=e.clientX;y=e.clientY;R.classList.add("og-on");const t=e.target.closest?e.target.closest(HOT):null;r.classList.toggle("big",!!t);const txt=e.target.closest&&e.target.closest("input,textarea,[contenteditable]");c.style.opacity=r.style.opacity=txt?"0":"";if(!raf)raf=requestAnimationFrame(loop)},{passive:true});
document.addEventListener("pointerleave",()=>R.classList.remove("og-on"));
addEventListener("blur",()=>R.classList.remove("og-on"));
addEventListener("pointerdown",()=>r.classList.add("down"),{passive:true});addEventListener("pointerup",()=>r.classList.remove("down"),{passive:true});
})();

/* v5.8 footer motto */
(()=>{const box=document.querySelector(".footer-motto"),line=box&&box.querySelector(".fm-line");if(!line)return;
const seg=window.Intl&&Intl.Segmenter?new Intl.Segmenter(undefined,{granularity:"grapheme"}):null;let busy=false,shown=false;
function split(){if(busy)return;busy=true;const t=line.textContent;line.setAttribute("aria-label",t);line.textContent="";const parts=document.documentElement.lang==="bn"?t.split(/( )/).filter(Boolean):(seg?[...seg.segment(t)].map(x=>x.segment):[...t]);const f=document.createDocumentFragment();
parts.forEach((ch,i)=>{const c=document.createElement("span");c.className="fm-c"+(ch===" "?" sp":"");c.setAttribute("aria-hidden","true");c.style.setProperty("--i",i);const s=document.createElement("i");s.textContent=ch===" "?"\u00a0":ch;c.appendChild(s);f.appendChild(c)});
line.appendChild(f);if(shown){box.classList.add("fm-in","fm-done")}busy=false}
split();new MutationObserver(m=>{if(!busy&&m.some(r=>[...r.addedNodes].some(n=>n.nodeType===3)))split()}).observe(line,{childList:true});
const reveal=()=>{if(shown)return;shown=true;box.classList.add("fm-in");const n=line.children.length;setTimeout(()=>box.classList.add("fm-done"),n*38+750)};
if(matchMedia("(prefers-reduced-motion:reduce)").matches){reveal();box.classList.add("fm-done")}
else if("IntersectionObserver"in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){reveal();io.disconnect()}},{threshold:.6});io.observe(box)}else reveal();
line.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"||!box.classList.contains("fm-done"))return;const cs=[...line.children];let k=0,b=1e9;cs.forEach((c,i)=>{const r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-e.clientX);if(d<b){b=d;k=i}});
cs.forEach((c,i)=>{c.classList.remove("tw");c.style.setProperty("--d",Math.abs(i-k))});void line.offsetWidth;cs.forEach(c=>c.classList.add("tw"))},{passive:true});
line.addEventListener("animationend",e=>{const c=e.target.parentNode;c&&c.classList.remove("tw")});})();

/* v5.9 hero typing line */
(()=>{const rw=document.getElementById("roleword"),caret=document.querySelector(".tw-caret");if(!rw||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const seg=window.Intl&&Intl.Segmenter?new Intl.Segmenter(undefined,{granularity:"grapheme"}):null,gs=t=>seg?[...seg.segment(t)].map(x=>x.segment):[...t];
const words=()=>[...document.querySelectorAll(".roles .role[data-i]")].map(e=>e.textContent.trim()).filter(Boolean);
let wi=0,ci=0,del=false,tm=0,vis=true,gen=0;
function step(){tm=0;if(!vis||document.hidden)return;const w=words();if(!w.length)return;const g=gs(w[wi%w.length]);
 if(!del){ci++;rw.textContent=g.slice(0,ci).join("");caret&&caret.classList.add("typing");if(ci>=g.length){del=true;caret&&caret.classList.remove("typing");tm=setTimeout(step,1800);return}tm=setTimeout(step,75+Math.random()*45)}
 else{ci--;rw.textContent=g.slice(0,Math.max(ci,0)).join("");caret&&caret.classList.add("typing");if(ci<=0){del=false;wi++;caret&&caret.classList.remove("typing");tm=setTimeout(step,380);return}tm=setTimeout(step,38)}}
const kick=()=>{if(!tm&&vis&&!document.hidden)tm=setTimeout(step,120)};
const start=()=>{const w=words();ci=w.length?gs(w[0]).length:0;del=true;wi=0;rw.textContent=w[0]||rw.textContent;clearTimeout(tm);tm=setTimeout(step,2200)};
start();
new MutationObserver(()=>{clearTimeout(tm);tm=0;start()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)kick()});
if("IntersectionObserver"in window)new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)kick()}).observe(rw);})();
