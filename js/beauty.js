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
