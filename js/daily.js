/* v6.2: Dhaka live weather (Open-Meteo, no key) + time-of-day quotes. */
(()=>{
if(typeof T==="undefined")return;
Object.assign(T.en,{wx_k:"Dhaka weather now"});
Object.assign(T.bn,{wx_k:"ঢাকার এখনকার আবহাওয়া"});
const bnN=n=>lang==="bn"?String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]):String(n);
const dhaka=()=>new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Dhaka"}));
/* ---- Quotes by time of day ---- */
const SL={
morning:["🌅","MORNING QUOTE","সকালের উক্তি",[
 ["Verily, with hardship comes ease.","নিশ্চয়ই কষ্টের সাথেই রয়েছে স্বস্তি।","Qur'an 94:6","আল-কুরআন ৯৪:৬"],
 ["Light makes photography. Embrace light.","আলোই ছবি গড়ে। আলোকে আপন করো।","George Eastman","জর্জ ইস্টম্যান"],
 ["Well begun is half done.","ভালো শুরু মানেই অর্ধেক কাজ শেষ।","Aristotle","অ্যারিস্টটল"]]],
noon:["☀️","NOON QUOTE","দুপুরের উক্তি",[
 ["Simplicity is the ultimate sophistication.","সরলতাই সর্বোচ্চ পরিশীলন।","Leonardo da Vinci","লিওনার্দো দা ভিঞ্চি"],
 ["Small deeds done are better than great deeds planned.","বড় পরিকল্পনার চেয়ে ছোট কাজ করে ফেলা ভালো।","Peter Marshall","পিটার মার্শাল"],
 ["It always seems impossible until it's done.","কাজটি শেষ না হওয়া পর্যন্ত সবসময় অসম্ভবই মনে হয়।","Nelson Mandela","নেলসন ম্যান্ডেলা"]]],
afternoon:["🌤️","AFTERNOON QUOTE","বিকেলের উক্তি",[
 ["Nothing in life is to be feared, it is only to be understood.","জীবনে ভয়ের কিছু নেই, শুধু বোঝার আছে।","Marie Curie","মেরি কুরি"],
 ["The best way to predict the future is to create it.","ভবিষ্যৎ জানার সবচেয়ে ভালো উপায় হলো তা নিজেই গড়ে তোলা।","Peter Drucker","পিটার ড্রাকার"],
 ["Photography is the story I fail to put into words.","ছবি হলো সেই গল্প, যা আমি কথায় বলতে পারি না।","Destin Sparks","ডেস্টিন স্পার্কস"]]],
evening:["🌇","EVENING QUOTE","সন্ধ্যার উক্তি",[
 ["Verily, in the remembrance of Allah do hearts find rest.","নিশ্চয়ই আল্লাহর স্মরণেই অন্তর প্রশান্তি পায়।","Qur'an 13:28","আল-কুরআন ১৩:২৮"],
 ["Be patient. Indeed, Allah is with the patient.","ধৈর্য ধরো। নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।","Qur'an 8:46","আল-কুরআন ৮:৪৬"],
 ["Allah does not burden a soul beyond that it can bear.","আল্লাহ কাউকে তার সাধ্যের বাইরে বোঝা দেন না।","Qur'an 2:286","আল-কুরআন ২:২৮৬"]]],
night:["🌙","NIGHT QUOTE","রাতের উক্তি",[
 ["And He is with you wherever you are.","তোমরা যেখানেই থাকো, তিনি তোমাদের সাথেই আছেন।","Qur'an 57:4","আল-কুরআন ৫৭:৪"],
 ["Stay curious. Keep learning. Keep creating.","কৌতূহলী থাকো। শিখতে থাকো। সৃষ্টি করতে থাকো।","Mahmud Uday","মাহমুদ উদয়"],
 ["Rest is not idleness.","বিশ্রাম মানে অলসতা নয়।","John Lubbock","জন লাবক"]]]};
const slot=h=>h>=5&&h<12?"morning":h<15&&h>=12?"noon":h>=15&&h<17?"afternoon":h>=17&&h<20?"evening":"night";
const qEl=document.getElementById("qotd");let qKey="";
const words=(el,txt)=>{el.textContent="";txt.split(" ").forEach((w,i)=>{const s=document.createElement("span");s.className="qw";s.style.setProperty("--i",i);s.textContent=w;el.appendChild(s);el.appendChild(document.createTextNode(" "))})};
const paintQ=force=>{if(!qEl)return;const d=dhaka(),k=slot(d.getHours()),S=SL[k],day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),q=S[3][day%S[3].length],bn=lang==="bn",key=k+day+lang;
 if(key===qKey&&!force)return;const first=!qKey;qKey=key;
 const set=()=>{document.getElementById("qotdK").innerHTML='<i aria-hidden="true">'+S[0]+'</i> '+(bn?S[2]:S[1]);words(document.getElementById("qotdTxt"),bn?q[1]:q[0]);document.getElementById("qotdBy").textContent="— "+(bn?q[3]:q[2]);qEl.dataset.slot=k;qEl.classList.remove("swap");void qEl.offsetWidth;qEl.classList.add("qin")};
 if(!first){qEl.classList.add("swap");qEl.classList.remove("qin");setTimeout(set,260)}else set()};
/* ---- Weather ---- */
const W={0:["☀️","Clear","পরিষ্কার আকাশ"],1:["🌤️","Mostly clear","প্রায় পরিষ্কার"],2:["⛅","Partly cloudy","আংশিক মেঘলা"],3:["☁️","Cloudy","মেঘলা"],45:["🌫️","Foggy","কুয়াশা"],48:["🌫️","Foggy","কুয়াশা"],51:["🌦️","Drizzle","গুঁড়ি গুঁড়ি বৃষ্টি"],53:["🌦️","Drizzle","গুঁড়ি গুঁড়ি বৃষ্টি"],55:["🌦️","Drizzle","গুঁড়ি গুঁড়ি বৃষ্টি"],61:["🌧️","Light rain","হালকা বৃষ্টি"],63:["🌧️","Rain","বৃষ্টি"],65:["🌧️","Heavy rain","ভারী বৃষ্টি"],80:["🌦️","Showers","ঝিরঝিরে বৃষ্টি"],81:["🌧️","Showers","বৃষ্টি"],82:["⛈️","Heavy showers","ভারী বৃষ্টি"],95:["⛈️","Thunderstorm","বজ্রঝড়"],96:["⛈️","Thunderstorm","বজ্রঝড়"],99:["⛈️","Thunderstorm","বজ্রঝড়"]};
const li=document.getElementById("wx"),K="orion_wx_v2";let data=null;
const hm=s=>{if(!s)return"—";const m=s.match(/T(\d\d):(\d\d)/);if(!m)return"—";let h=+m[1];const ap=h>=12?"PM":"AM";h=h%12||12;return bnN(h+":"+m[2])+(lang==="bn"?"":" "+ap)};
const paintW=()=>{if(!li||!data)return;const bn=lang==="bn",night=data.d===0&&(data.c===0||data.c===1),w=W[data.c]||["🌡️","Weather","আবহাওয়া"],ic=night?"🌙":w[0],r=v=>bnN(Math.round(v)),F=(()=>{try{return localStorage.getItem("orion_pref_temp_v1")==="f"}catch(e){return false}})(),tc=v=>r(F?v*9/5+32:v);
 document.getElementById("wxIc").textContent=ic;document.getElementById("wxTxt").textContent=tc(data.t)+(F?"°F · ":"°C · ")+(bn?w[2]:w[1]);
 const ago=Math.max(0,Math.round((Date.now()-data.at)/6e4));document.getElementById("wxUpd").textContent=bn?(ago<1?"এইমাত্র আপডেট":bnN(ago)+" মিনিট আগে আপডেট"):(ago<1?"Updated just now":"Updated "+ago+" min ago");
 const st=[["🌡️",bn?"অনুভূত":"Feels like",tc(data.f)+"°"],["💧",bn?"আর্দ্রতা":"Humidity",r(data.h)+"%"],["🍃",bn?"বাতাস":"Wind",r(data.w)+(bn?" কিমি/ঘ":" km/h")],["↕️",bn?"সর্বোচ্চ / সর্বনিম্ন":"High / Low",tc(data.hi)+"° / "+tc(data.lo)+"°"],["☔",bn?"বৃষ্টির সম্ভাবনা":"Rain chance",r(data.p||0)+"%"],[data.d?"🌇":"🌅",data.d?(bn?"সূর্যাস্ত":"Sunset"):(bn?"সূর্যোদয়":"Sunrise"),hm(data.d?data.ss:data.sr)]];
 document.getElementById("wxStats").innerHTML=st.map((s,i)=>'<div class="wx-s" style="--i:'+i+'"><span aria-hidden="true">'+s[0]+'</span><small>'+s[1]+'</small><b>'+s[2]+'</b></div>').join("");
 li.classList.remove("hide")};window.orionPaintW=()=>{try{paintW()}catch(e){}};
const load=()=>{try{const c=JSON.parse(localStorage.getItem(K)||"null");if(c){data=c;paintW();if(Date.now()-c.at<18e5)return}}catch(e){}
 if(!navigator.onLine)return;
 fetch("https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&forecast_days=1&timezone=Asia%2FDhaka",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.current)return;const c=j.current,dl=j.daily||{},g=a=>a&&a[0];
  data={t:c.temperature_2m,f:c.apparent_temperature,h:c.relative_humidity_2m,w:c.wind_speed_10m,c:c.weather_code,d:c.is_day,hi:g(dl.temperature_2m_max),lo:g(dl.temperature_2m_min),p:g(dl.precipitation_probability_max),sr:g(dl.sunrise),ss:g(dl.sunset),at:Date.now()};
  try{localStorage.setItem(K,JSON.stringify(data))}catch(e){}paintW()}).catch(()=>{})};
const start=()=>{paintQ();const idle=window.requestIdleCallback?cb=>window.requestIdleCallback(cb,{timeout:2500}):cb=>setTimeout(cb,1200);idle(load);
 setInterval(()=>{if(document.hidden)return;paintQ();paintW()},6e4)};
document.addEventListener("visibilitychange",()=>{if(!document.hidden){paintQ();if(data&&Date.now()-data.at>18e5)load()}});
if(document.readyState==="complete")start();else addEventListener("load",start,{once:true});
if(typeof applyLang==="function"){const orig=applyLang;window.applyLang=applyLang=function(){orig.apply(this,arguments);try{document.querySelectorAll("[data-i=wx_k]").forEach(e=>e.textContent=T[lang][e.dataset.i]);paintQ(true);paintW()}catch(e){}}}
document.querySelectorAll("[data-i=wx_k]").forEach(e=>e.textContent=T[lang][e.dataset.i]);
})();
