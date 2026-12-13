/* v6.9: Bangla (Bongabdo) + Hijri date rotation in the hero date box; Ken Burns slideshow polish */
(()=>{
const D=document,el=D.getElementById("bd-date");
const isBn=()=>D.body.classList.contains("bn");
const bnNum=s=>String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const BM={bn:["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র","আশ্বিন","কার্তিক","অগ্রহায়ণ","পৌষ","মাঘ","ফাল্গুন","চৈত্র"],en:["Boishakh","Joishtho","Asharh","Srabon","Bhadro","Ashwin","Kartik","Agrahayan","Poush","Magh","Falgun","Choitro"]};
const HM={bn:["মহররম","সফর","রবিউল আউয়াল","রবিউস সানি","জমাদিউল আউয়াল","জমাদিউস সানি","রজব","শাবান","রমজান","শাওয়াল","জিলকদ","জিলহজ"],en:["Muharram","Safar","Rabi al-Awwal","Rabi al-Thani","Jumada al-Ula","Jumada al-Akhirah","Rajab","Sha'ban","Ramadan","Shawwal","Dhul Qa'dah","Dhul Hijjah"]};
const dhaka=d=>{const p={};new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(d).forEach(x=>p[x.type]=+x.value);return p};
/* Bangladesh revised calendar (2019): 1 Boishakh = 14 April; first six months 31 days, Falgun 30 in leap years */
const bangla=now=>{const t=dhaka(now),Y=t.year,day=Date.UTC(Y,t.month-1,t.day);let start=Date.UTC(Y,3,14),by=Y;if(day<start){by=Y-1;start=Date.UTC(by,3,14)}
 const leap=y=>(y%4===0&&y%100!==0)||y%400===0,len=[31,31,31,31,31,31,30,30,30,30,leap(by+1)?30:29,30];let n=Math.round((day-start)/864e5),m=0;while(n>=len[m]){n-=len[m];m++}
 return{d:n+1,m,y:by-593}};
/* Hijri: Umm al-Qura, one day behind as usually observed in Bangladesh */
const hijri=now=>{const p={};try{new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"Asia/Dhaka",day:"numeric",month:"numeric",year:"numeric"}).formatToParts(new Date(now-864e5)).forEach(x=>p[x.type]=parseInt(x.value,10))}catch(e){return null}
 return p.day&&p.month?{d:p.day,m:p.month-1,y:p.year}:null};
if(el){
 const wrap=D.createElement("span");wrap.className="bd-rot";wrap.dataset.p="0";el.parentNode.insertBefore(wrap,el);wrap.appendChild(el);
 const a=D.createElement("span"),h=D.createElement("span");a.className=h.className="bd-alt";a.setAttribute("aria-hidden","true");h.setAttribute("aria-hidden","true");wrap.append(a,h);
 const fill=()=>{const now=new Date(),bn=isBn(),b=bangla(now),k=hijri(now);
  a.textContent=bn?`${bnNum(b.d)} ${BM.bn[b.m]} ${bnNum(b.y)}`:`${b.d} ${BM.en[b.m]} ${b.y}`;
  h.textContent=k?(bn?`${bnNum(k.d)} ${HM.bn[k.m]} ${bnNum(k.y)} হি.`:`${k.d} ${HM.en[k.m]} ${k.y} AH`):"";
  a.title=bn?"বঙ্গাব্দ":"Bangla calendar";h.title=bn?"হিজরি":"Hijri"};
 fill();new MutationObserver(fill).observe(D.body,{attributes:true,attributeFilter:["class"]});
 const steps=[["0",6000],["1",4000],["2",4000]];let i=0;
 const next=()=>{i=(i+1)%steps.length;if(steps[i][0]==="2"&&!h.textContent)i=0;if(i===1)fill();wrap.dataset.p=steps[i][0];setTimeout(next,steps[i][1])};
 setTimeout(next,steps[0][1]);
}
/* Ken Burns + progress line while the gallery slideshow plays */
const lb=D.getElementById("lb"),btn=D.getElementById("lbSlideshow"),box=D.getElementById("lbimg");
if(lb&&btn&&box){
 const restart=()=>{if(!lb.classList.contains("kb"))return;requestAnimationFrame(()=>{if(!lb.classList.contains("kb"))return;lb.classList.add("kb-go");lb.getAnimations({subtree:true}).forEach(a=>{if(a.animationName==="kbZoom"||a.animationName==="kbBar")a.currentTime=0})})};
 new MutationObserver(()=>{const on=btn.classList.contains("is-playing");lb.classList.toggle("kb",on);if(on)restart();else lb.classList.remove("kb-go")}).observe(btn,{attributes:true,attributeFilter:["class"]});
 new MutationObserver(restart).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
}
})();
