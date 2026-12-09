/* v6.0: Dhaka live weather (Open-Meteo, no key) + bilingual Quote of the Day. */
(()=>{
if(typeof T==="undefined")return;
Object.assign(T.en,{wx_k:"Dhaka weather now",qotd_k:"QUOTE OF THE DAY"});
Object.assign(T.bn,{wx_k:"ঢাকার এখনকার আবহাওয়া",qotd_k:"আজকের উক্তি"});
const Q=[
["Verily, with hardship comes ease.","নিশ্চয়ই কষ্টের সাথেই রয়েছে স্বস্তি।","Qur'an 94:6","আল-কুরআন ৯৪:৬"],
["Allah does not burden a soul beyond that it can bear.","আল্লাহ কাউকে তার সাধ্যের বাইরে বোঝা দেন না।","Qur'an 2:286","আল-কুরআন ২:২৮৬"],
["Photography is the story I fail to put into words.","ছবি হলো সেই গল্প, যা আমি কথায় বলতে পারি না।","Destin Sparks","ডেস্টিন স্পার্কস"],
["The best way to predict the future is to create it.","ভবিষ্যৎ জানার সবচেয়ে ভালো উপায় হলো তা নিজেই গড়ে তোলা।","Peter Drucker","পিটার ড্রাকার"],
["Simplicity is the ultimate sophistication.","সরলতাই সর্বোচ্চ পরিশীলন।","Leonardo da Vinci","লিওনার্দো দা ভিঞ্চি"],
["Light makes photography. Embrace light.","আলোই ছবি গড়ে। আলোকে আপন করো।","George Eastman","জর্জ ইস্টম্যান"],
["Nothing in life is to be feared, it is only to be understood.","জীবনে ভয়ের কিছু নেই, শুধু বোঝার আছে।","Marie Curie","মেরি কুরি"],
["Small deeds done are better than great deeds planned.","বড় পরিকল্পনার চেয়ে ছোট কাজ করে ফেলা ভালো।","Peter Marshall","পিটার মার্শাল"],
["Be patient. Indeed, Allah is with the patient.","ধৈর্য ধরো। নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।","Qur'an 8:46","আল-কুরআন ৮:৪৬"],
["Stay curious. Keep learning. Keep creating.","কৌতূহলী থাকো। শিখতে থাকো। সৃষ্টি করতে থাকো।","Mahmud Uday","মাহমুদ উদয়"]
];
const qEl=document.getElementById("qotd");
const paintQ=()=>{if(!qEl)return;const d=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Dhaka"}));const n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);const q=Q[n%Q.length],bn=lang==="bn";
 const set=()=>{document.getElementById("qotdTxt").textContent=bn?q[1]:q[0];document.getElementById("qotdBy").textContent="— "+(bn?q[3]:q[2]);qEl.classList.remove("swap")};
 if(qEl.dataset.l&&qEl.dataset.l!==lang){qEl.classList.add("swap");setTimeout(set,220)}else set();qEl.dataset.l=lang};
/* Weather */
const W={0:["☀️","Clear","পরিষ্কার আকাশ"],1:["🌤️","Mostly clear","প্রায় পরিষ্কার"],2:["⛅","Partly cloudy","আংশিক মেঘলা"],3:["☁️","Cloudy","মেঘলা"],45:["🌫️","Foggy","কুয়াশা"],48:["🌫️","Foggy","কুয়াশা"],51:["🌦️","Drizzle","গুঁড়ি গুঁড়ি বৃষ্টি"],53:["🌦️","Drizzle","গুঁড়ি গুঁড়ি বৃষ্টি"],55:["🌦️","Drizzle","গুঁড়ি গুঁড়ি বৃষ্টি"],61:["🌧️","Light rain","হালকা বৃষ্টি"],63:["🌧️","Rain","বৃষ্টি"],65:["🌧️","Heavy rain","ভারী বৃষ্টি"],80:["🌦️","Showers","ঝিরঝিরে বৃষ্টি"],81:["🌧️","Showers","বৃষ্টি"],82:["⛈️","Heavy showers","ভারী বৃষ্টি"],95:["⛈️","Thunderstorm","বজ্রঝড়"],96:["⛈️","Thunderstorm","বজ্রঝড়"],99:["⛈️","Thunderstorm","বজ্রঝড়"]};
const li=document.getElementById("wx"),K="orion_wx_v1";let data=null;
const paintW=()=>{if(!li||!data)return;const w=W[data.c]||["🌡️","Weather","আবহাওয়া"],bn=lang==="bn",t=Math.round(data.t);
 document.getElementById("wxIc").textContent=w[0];document.getElementById("wxTxt").textContent=(bn?t.toLocaleString("bn-BD"):t)+"°C · "+(bn?w[2]:w[1]);li.classList.remove("hide")};
const load=()=>{try{const c=JSON.parse(localStorage.getItem(K)||"null");if(c&&Date.now()-c.at<18e5){data=c;paintW();return}if(c){data=c;paintW()}}catch(e){}
 if(!navigator.onLine)return;
 fetch("https://api.open-meteo.com/v1/forecast?latitude=23.8103&longitude=90.4125&current=temperature_2m,weather_code&timezone=Asia%2FDhaka",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.current)return;data={t:j.current.temperature_2m,c:j.current.weather_code,at:Date.now()};try{localStorage.setItem(K,JSON.stringify(data))}catch(e){}paintW()}).catch(()=>{})};
const start=()=>{paintQ();"requestIdleCallback" in window?requestIdleCallback(load,{timeout:2500}):setTimeout(load,1200)};
if(document.readyState==="complete")start();else addEventListener("load",start,{once:true});
if(typeof applyLang==="function"){const orig=applyLang;window.applyLang=applyLang=function(){orig.apply(this,arguments);try{document.querySelectorAll("[data-i=wx_k],[data-i=qotd_k]").forEach(e=>e.textContent=T[lang][e.dataset.i]);paintQ();paintW()}catch(e){}}}
document.querySelectorAll("[data-i=wx_k],[data-i=qotd_k]").forEach(e=>e.textContent=T[lang][e.dataset.i]);
})();
