/* v6.5: extra preferences, footer credit translations */
(()=>{
const R=document.documentElement,$=s=>document.querySelector(s),bn=()=>R.lang==="bn"||(typeof lang!=="undefined"&&lang==="bn");
const EN={credit_dev:"Developed by Mahmud Uday.",credit_built:"Built with",pref_temp:"Temperature unit",temp_c:"Celsius (°C)",temp_f:"Fahrenheit (°F)",pref_contrast:"High contrast text",pref_nocursor:"Use normal mouse cursor",pref_nograin:"Turn off film grain texture",pref_nosecnav:"Hide side section dots",pref_hidenow:"Hide Currently & Quote cards"};
const BN={credit_dev:"ডেভেলপ করেছেন মাহমুদ উদয়।",credit_built:"ভালোবাসা দিয়ে তৈরি",pref_temp:"তাপমাত্রার একক",temp_c:"সেলসিয়াস (°C)",temp_f:"ফারেনহাইট (°F)",pref_contrast:"উচ্চ কনট্রাস্ট লেখা",pref_nocursor:"সাধারণ মাউস কার্সর ব্যবহার করুন",pref_nograin:"ফিল্ম গ্রেইন টেক্সচার বন্ধ",pref_nosecnav:"পাশের সেকশন ডট লুকান",pref_hidenow:"Currently ও Quote কার্ড লুকান"};
if(typeof T!=="undefined"){Object.assign(T.en,EN);Object.assign(T.bn,BN)}
const sync=()=>{const L=bn()?BN:EN;Object.keys(L).forEach(k=>document.querySelectorAll('[data-i="'+k+'"]').forEach(e=>e.textContent=L[k]))};sync();
if(typeof applyLang==="function"){const o=applyLang;window.applyLang=applyLang=function(){o.apply(this,arguments);try{sync()}catch(e){}}}
const g=k=>{try{return localStorage.getItem(k)}catch(e){return null}},s=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},rm=k=>{try{localStorage.removeItem(k)}catch(e){}};
const C=[["pref-contrast","hi-contrast"],["pref-nocursor","no-ogcur"],["pref-nograin","no-grain"],["pref-nosecnav","no-secnav"],["pref-hidenow","hide-now"]];
C.forEach(([id,cls])=>{const el=document.getElementById(id);if(!el)return;const K="orion_"+id.replace("-","_")+"_v1";el.checked=g(K)==="1";R.classList.toggle(cls,el.checked);
 el.addEventListener("change",()=>{s(K,el.checked?"1":"0");R.classList.toggle(cls,el.checked);if(cls==="no-ogcur"&&el.checked)R.classList.remove("og-on")})});
const tp=$("#pref-temp"),TK="orion_pref_temp_v1";
if(tp){tp.value=g(TK)==="f"?"f":"c";tp.addEventListener("change",()=>{s(TK,tp.value);window.orionPaintW&&window.orionPaintW()})}
const rs=$("#pref-reset");rs&&rs.addEventListener("click",()=>{C.forEach(([id,cls])=>{const el=document.getElementById(id);if(el)el.checked=false;R.classList.remove(cls);rm("orion_"+id.replace("-","_")+"_v1")});if(tp){tp.value="c";rm(TK);window.orionPaintW&&window.orionPaintW()}});
})();
