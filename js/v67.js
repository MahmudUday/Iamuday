/* v6.7: photo share links, share/QR for site, update notice */
(()=>{
const bn=()=>document.documentElement.lang==="bn";
const L=(e,b)=>bn()?b:e;
const SITE=location.origin+location.pathname;
let toastEl;
function toast(msg,btnTxt,onBtn,ms=2600){
  if(!toastEl){toastEl=document.createElement("div");toastEl.id="v67-toast";toastEl.className="glass";toastEl.setAttribute("role","status");document.body.appendChild(toastEl)}
  toastEl.innerHTML="";const s=document.createElement("span");s.textContent=msg;toastEl.appendChild(s);
  if(btnTxt){const b=document.createElement("button");b.type="button";b.textContent=btnTxt;b.onclick=onBtn;toastEl.appendChild(b)}
  toastEl.classList.add("show");clearTimeout(toastEl._t);if(ms)toastEl._t=setTimeout(()=>toastEl.classList.remove("show"),ms);
}
async function share(title,url){
  if(navigator.share){try{await navigator.share({title,url});return}catch(e){if(e&&e.name==="AbortError")return}}
  try{await navigator.clipboard.writeText(url);toast(L("Link copied!","লিংক কপি হয়েছে!"))}
  catch{prompt(L("Copy this link:","লিংকটি কপি করুন:"),url)}
}
/* 1) Photo share + deep link */
const photoName=p=>(p&&p.src||"").split("/").pop().replace(/\.[a-z0-9]+$/i,"");
const sb=document.getElementById("lbShare");
if(sb){sb.onclick=()=>{try{const p=CONFIG.photos[visible[idx]];if(!p)return;share(L("Photo by Mahmud Uday","মাহমুদ উদয়ের তোলা ছবি"),SITE+"#photo="+encodeURIComponent(photoName(p)))}catch{}}}
const m=location.hash.match(/^#photo=([\w\-.%]+)/);
if(m){const want=decodeURIComponent(m[1]);let tries=0;
  const go=()=>{tries++;
    const ready=typeof CONFIG!=="undefined"&&CONFIG.photos&&CONFIG.photos.length&&document.querySelector("#grid .item")&&!document.body.classList.contains("welcome-open");
    if(!ready){if(tries<80)setTimeout(go,250);return}
    const i=CONFIG.photos.findIndex(p=>photoName(p)===want);
    if(i<0)return;
    if(typeof visible!=="undefined"&&visible.indexOf(i)<0&&typeof cur!=="undefined"&&cur!=="all"){cur="all";try{buildFilters();filter(false)}catch{}}
    document.getElementById("gallery")?.scrollIntoView({block:"start"});
    try{openLb(i)}catch{}
    history.replaceState(null,"",location.pathname);
  };go()}
/* 2) Share site + QR */
const setTxt=()=>{const a=document.querySelector(".ss-t"),q=document.querySelector(".ss-q");if(a)a.textContent=L("Share this site","সাইটটি শেয়ার করুন");if(q)q.textContent=L("QR code","কিউআর কোড");if(sb){sb.setAttribute("aria-label",L("Share photo","ছবি শেয়ার করুন"));sb.title=sb.getAttribute("aria-label")}};
setTxt();new MutationObserver(setTxt).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
document.getElementById("shareSite")?.addEventListener("click",()=>share("Mahmud Uday - The official website",SITE));
let qr;
function closeQr(){if(!qr)return;qr.classList.remove("open");qr.setAttribute("aria-hidden","true");document.getElementById("qrSite")?.focus({preventScroll:true})}
document.getElementById("qrSite")?.addEventListener("click",()=>{
  if(!qr){qr=document.createElement("div");qr.id="v67-qr";qr.setAttribute("role","dialog");qr.setAttribute("aria-modal","true");
    qr.innerHTML='<div class="qr-back" data-x></div><div class="qr-card glass"><button class="qr-x" type="button" data-x aria-label="Close">×</button><img src="images/site-qr.svg" width="200" height="200" alt="QR code for itsuday.vercel.app"><p class="qr-u">itsuday.vercel.app</p><p class="qr-h"></p></div>';
    document.body.appendChild(qr);qr.querySelectorAll("[data-x]").forEach(x=>x.onclick=closeQr);
    addEventListener("keydown",e=>{if(e.key==="Escape"&&qr.classList.contains("open"))closeQr()})}
  qr.querySelector(".qr-h").textContent=L("Scan with your phone camera to open the site","ফোনের ক্যামেরা দিয়ে স্ক্যান করলেই সাইট খুলবে");
  qr.setAttribute("aria-hidden","false");requestAnimationFrame(()=>qr.classList.add("open"));qr.querySelector(".qr-x").focus({preventScroll:true});
});
/* 3) New version notice */
if("serviceWorker" in navigator&&navigator.serviceWorker.controller){let shown=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(shown)return;shown=true;
    toast(L("A new version of the site is ready.","সাইটের নতুন ভার্সন এসেছে।"),L("Refresh","রিফ্রেশ"),()=>location.reload(),0)})}
})();
