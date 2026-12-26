/* ===== main.js ===== */
/* ============ EDIT THIS PART ============ */
const CONFIG = {
  email: "mahmududay.info@gmail.com",
  socials: [
    {name:"Instagram", icon:"instagram", url:"https://instagram.com/mahmududay.info"},
    {name:"Facebook",  icon:"facebook",  url:"https://facebook.com/mahmududay.info"},
    {name:"WhatsApp",  icon:"whatsapp",  url:"https://wa.me/8801680856340"},
    {name:"Telegram",  icon:"telegram",  url:"https://t.me/DarkIGKnight"},
    {name:"Email",     icon:"email",     url:"mailto:mahmududay.info@gmail.com"}
  ],
  // AUTO GALLERY: just upload photos to the images folder.
  // portrait-1.jpg, nature-1.jpg, street-1.jpg, wedding-1.jpg, travel-1.jpg, event-1.jpg  (with category)
  // photo1.jpg, photo2.jpg ... (without category). Keep numbers continuous.
  categories: ["portrait","nature","sky","city","street","wedding","travel","event","other"],
  max: 150,
  photos: []
};
/* ======================================== */

const T = {
 en:{nav_home:"Home",nav_about:"About",nav_skills:"Skills",nav_journey:"Journey",nav_projects:"Projects",nav_gallery:"Gallery",nav_social:"Social",nav_contact:"Contact",
  apps_t:"Selected",apps_e:"Apps",apps_s:"A collection of four Android applications built around useful ideas, thoughtful details and everyday experiences.",app_highlights:"HIGHLIGHTS",app_android:"ANDROID APPLICATION",app_native:"NATIVE EXPERIENCE",app_utility:"UTILITY",app_reference:"MOTORCYCLE REFERENCE",apps_note:"Independent projects by Mahmud Uday · More updates and release details will be added here.",waqt_kicker:"ISLAMIC DAILY COMPANION",waqt_desc:"An offline-first Islamic companion designed to bring essential daily prayer routines and important timings together in one calm, focused experience.",waqt_f1:"Daily prayer times with scheduled reminders",waqt_f2:"Tahajjud planning and Sehri–Iftar timings",waqt_f3:"Offline-first experience for everyday use",orionfiles_kicker:"PERSONAL FILE MANAGEMENT",orionfiles_desc:"A dedicated Android file manager created for the ORION ecosystem, focused on making everyday file access and organisation straightforward.",orionfiles_f1:"A focused space to browse device files",orionfiles_f2:"Practical file and folder organisation",orionfiles_f3:"A purpose-built utility for Android",moto_kicker:"BANGLADESH MOTORCYCLE GUIDE",moto_desc:"A Bangladesh-focused motorcycle discovery platform bringing bike information, model research and ownership knowledge into one organised place.",moto_f1:"Explore motorcycle models and specifications",moto_f2:"Compare models and available variants",moto_f3:"Bangladesh market context and ownership guides",calendar_kicker:"MULTI-CALENDAR PLANNER",calendar_desc:"A bilingual calendar app bringing Gregorian, Bangla and Hijri dates together with Ramadan planning and everyday event reminders.",calendar_f1:"English, Bangla and Hijri calendar views",calendar_f2:"Bangladesh holidays and Ramadan timetable",calendar_f3:"Personal events, reminders and offline support",  loc:"Bangladesh",
  tag:"Hobby Photographer",
  hero_p:"Welcome to my world. I freeze light, emotion and stories into frames that last forever...",
  view:"View My Gallery",hire:"Get in touch",about_t:"Who am",about_e:"I",about_s:"Chemist by profession, creator by passion.",
  about_p1:"I’m Mahmud Uday, a chemist working in an industrial environment where precision, analytical thinking and consistency matter every day. My role continues to strengthen my approach to problem-solving, quality-focused work and continuous learning.",
  about_p2:"Beyond my professional responsibilities, I explore digital creativity through WordPress development and content writing. I enjoy turning ideas into clear, accessible web experiences and purposeful content, with a focus on usability, detail and thoughtful presentation.",
  about_p3:"Photography is one of the ways I express my creativity. As a hobby photographer, I’m drawn to natural light, everyday details and genuine moments — always learning, experimenting and developing my own visual perspective.",
  r1:"Hobby Photographer",r2:"Chemist",r3:"WordPress Developer",r4:"Content Writer",iam:"I am a",
  sv_t:"What I",sv_e:"Do",sv_s:"Skills I bring to every project.",
  sv1_t:"Photography",sv1_p:"Light, emotion and honest moments, framed with care.",
  sv2_t:"WordPress Development",sv2_p:"Clean, fast and responsive websites that work everywhere.",
  sv3_t:"Content Writing",sv3_p:"Words that connect with people and explain things clearly.",sv4_t:"AI App & Web Development",sv4_p:"Exploring AI-assisted tools and building practical app and web experiences with a focus on usability, performance and thoughtful design.",
  gal_t:"ORION",gal_e:"GRAPHY",gal_s:"A selection of my favourite frames. Tap any photo to view it large.",
  soc_t:"Find me on",soc_e:"Social",soc_s:"Follow my journey and daily shots.",
  con_t:"Let's",con_e:"Talk",con_s:"Want a shoot or collaboration? Send me a message.",con_kicker:"OPEN FOR CONVERSATIONS",con_card_title:"Have an idea in mind?",con_card_copy:"Whether it’s a creative collaboration, a photography conversation or a simple hello — I’d be glad to hear from you.",con_email_label:"EMAIL ME",con_whatsapp_label:"WHATSAPP",con_whatsapp_value:"Let’s chat directly",con_location:"Bangladesh",con_form_kicker:"SEND A MESSAGE",
  showall:"See all",lk_t:"Orion Graphy Collection",lk_s:"Slide or tap to unlock",sl:"Slide to open",
  cg_k:"PLEASE READ BEFORE VIEWING",cg_t:"Copyright Notice",cg_1:"All photographs in the Orion Graphy Collection are original works of Mahmud Uday and are protected by copyright.",cg_2:"Downloading, copying, editing, reposting or using any image for personal or commercial purposes without prior permission is strictly prohibited.",cg_3:"For permission, please contact me through the Let’s Talk section.",cg_n:"By selecting “I Agree”, you confirm that you will respect these terms.",cg_yes:"I Agree",cg_no:"I Disagree",send_hint:"Fill in your name, a valid email and a message to unlock the button.",send_ok:"All set — you can send your message now ✓",
  send:"Send Message",rights:"All rights reserved.",quote_1:"“I am whatever I am,",quote_2:"Only Allah can judge me.”",motto:"I AM WHATEVER I AM, ONLY ALLAH CAN JUDGE ME",all:"All",portrait:"Portrait",nature:"Nature",sky:"Sky & Water",city:"City",street:"Street & Life",
  ph_name:"Your name",ph_email:"Your email",ph_msg:"Your message",
  skills_t:"Skills &",skills_e:"Interests",skills_s:"A balanced mix of professional knowledge and creative work.",
  skill_chem:"Chemistry",skill_chem_p:"Professional work and analytical thinking.",skill_photo:"Photography",skill_photo_p:"Capturing light, details and meaningful moments.",skill_web:"WordPress & Web",skill_web_p:"Building and exploring responsive web experiences.",skill_write:"Content Writing",skill_write_p:"Clear writing and creative communication.",skill_ai:"AI App & Web Development",skill_ai_p:"Exploring AI-assisted apps, tools and practical web experiences.",skill_team:"Team Management",skill_team_p:"Coordination, task planning and collaborative problem-solving.",sv5_t:"Technical Chemistry",sv5_p:"Industrial chemistry, electroplating bath analysis, chemical parameter monitoring and quality-focused documentation.",sv6_t:"Team Management",sv6_p:"Organizing team responsibilities, coordinating daily tasks, clear communication and follow-up to support smooth teamwork.",ai_interest:"AI App & Web Development",
  journey_t:"My",journey_e:"Journey",journey_s:"Professional and creative interests that shape my work.",journey_chem:"Professional Life",journey_chem_p:"Working as a chemist in an industrial environment, with a focus on precision and problem-solving.",journey_creative:"Creative Life",journey_creative_p:"Photography, WordPress development and content writing are part of my creative journey.",journey_note:"A journey shaped by learning, professional experience and continuous growth.",
  edu_heading:"Education",career_heading:"Career Experience",edu_msc:"Master of Science (M.Sc.)",edu_bsc:"Bachelor of Science (B.Sc.)",edu_hsc:"Higher Secondary Certificate (HSC)",edu_ssc:"Secondary School Certificate (SSC)",edu_nu:"National University of Bangladesh",passed_2022:"Passed · 2022",passed_2020:"Passed · 2020",passed_2014:"Passed · 2014",passed_2012:"Passed · 2012",present:"Present",former:"Former",job_chemist:"Technical Chemist",job_current_note:"Current position",job_bkash:"Customer Service Officer",job_writer:"Content Writer",job_qc:"Quality Control Officer",former_role:"Previous experience",projects_t:"Featured",projects_e:"Project",projects_s:"A look at a personal digital project.",project_desc:"A personal portfolio bringing together photography, professional identity and creative work.",project_live:"View Live Website ↗",mail_note:"Your message comes straight to my inbox.",whatsapp_btn:"WhatsApp Me",copy_email:"Copy Email",cv_request:"Request CV",creative_space:"A PERSONAL CREATIVE SPACE",bangladesh_caps:"BANGLADESH",creative_projects:"Creative Projects",digital_experiences:"Digital Experiences",visual_storytelling:"Visual Storytelling",technology:"Technology",sonar_college:"Sonar Bangla University College",sonaimuri_school:"Sonaimuri Govt. Model High School",weixing_company:"Weixing Industrial (BD) Co., Ltd. — SAB",bkash_company:"bKash Limited",nexton_company:"Nexton Digital",ayu_company:"Herbs & Health Laboratories (AYU)",personal_portfolio:"Personal Portfolio",photography:"Photography",web_design:"Web Design",founder:"Founder of ORION GRAPHY",footer_note:"A little space for moments, ideas & experiments.",install_app:"Install app",preferences_title:"Website Preferences",pref_language:"Language",english:"English",pref_appearance:"Appearance",dark:"Dark",light:"Light",pref_motion:"Animation intensity",normal:"Normal",low:"Low",off:"Off",reduce_motion:"Reduce motion",autoplay:"Start slideshow automatically",pref_note:"Preferences are saved on this device.",pref_reset:"Reset preferences",skill_modal_kicker:"SKILLS & INTERESTS",details:"Details",skip_content:"Skip to content",photo_viewer:"Photo viewer",close_viewer:"Close photo viewer",previous_photo:"Previous photo",next_photo:"Next photo",photo_controls:"Photo controls",zoom_out:"Zoom out",zoom_reset:"Reset zoom",zoom_in:"Zoom in",download_photo:"Download photo",add_favorite:"Add to favorites",photo_details:"Photo details",start_slideshow:"Start slideshow",back_top:"Back to top",total_visitors:"Total visitors",close_preferences:"Close preferences",close_details:"Close details",open_chemistry:"Open Chemistry details",open_photography:"Open Photography details",open_web:"Open WordPress and Web details",open_writing:"Open Content Writing details",open_ai:"Open AI App and Web Development details",open_team_management:"Open Team Management details",interest_areas:"Areas of interest",footer_navigation:"Footer navigation",social_links:"Social links",change_language:"Change language",toggle_theme:"Toggle dark and light mode",website_preferences:"Website preferences",full_name:"Mahmud Uday",language_title:"Language",theme_title:"Theme",local_datetime:"Bangladesh local date and time",open_gallery:"Open gallery",identity_ribbon:"Mahmud Uday — Bangladesh",project_artwork:"Artwork by Mahmud Uday",verified:"Verified",profile_alt:"Mahmud Uday profile photo",currency:"BDT",pref_textsize:"Text size",size_s:"Small",size_m:"Normal",size_l:"Large",pref_clock:"Clock format",clock12:"12-hour",clock24:"24-hour",pref_skipintro:"Skip welcome intro next time",pref_nohover:"Turn off card tilt & glow effects",pref_hidevisits:"Hide visitor counter",mahmud:"MAHMUD",uday:"UDAY",orion:"ORION",graphy:"GRAPHY",orion_graphy:"Mahmud Uday",instagram:"Instagram",facebook:"Facebook",whatsapp:"WhatsApp",change_welcome_language:"Change welcome language",wedding:"Wedding",travel:"Travel",event:"Event",bangla:"Bangla"},
 bn:{nav_home:"হোম",nav_about:"পরিচিতি",nav_skills:"দক্ষতা",nav_journey:"যাত্রা",nav_projects:"কাজের নমুনা",nav_gallery:"গ্যালারি",nav_social:"সামাজিক যোগাযোগ",nav_contact:"যোগাযোগ",
  apps_t:"নির্বাচিত",apps_e:"অ্যাপস",apps_s:"প্রয়োজনীয় ধারণা, যত্নশীল নকশা ও দৈনন্দিন ব্যবহারের কথা মাথায় রেখে তৈরি আমার চারটি অ্যান্ড্রয়েড অ্যাপ।",app_highlights:"প্রধান বৈশিষ্ট্য",app_android:"অ্যান্ড্রয়েড অ্যাপ্লিকেশন",app_native:"নেটিভ অভিজ্ঞতা",app_utility:"ইউটিলিটি",app_reference:"মোটরসাইকেল তথ্যভান্ডার",apps_note:"মাহমুদ উদয়ের নিজস্ব উদ্যোগ · নতুন আপডেট ও রিলিজের তথ্য এখানে যোগ করা হবে।",waqt_kicker:"দৈনন্দিন ইসলামিক সঙ্গী",waqt_desc:"নামাজের দৈনন্দিন সময়সূচি ও গুরুত্বপূর্ণ সময়গুলোকে একটি সহজ, মনোযোগী অভিজ্ঞতায় একত্র করা অফলাইন-প্রথম ইসলামিক অ্যাপ।",waqt_f1:"নামাজের সময়সূচি ও নির্ধারিত রিমাইন্ডার",waqt_f2:"তাহাজ্জুদের পরিকল্পনা এবং সেহরি–ইফতারের সময়",waqt_f3:"দৈনন্দিন ব্যবহারের জন্য অফলাইন-প্রথম অভিজ্ঞতা",orionfiles_kicker:"ব্যক্তিগত ফাইল ব্যবস্থাপনা",orionfiles_desc:"ORION ইকোসিস্টেমের জন্য তৈরি একটি স্বতন্ত্র অ্যান্ড্রয়েড ফাইল ম্যানেজার, যা ডিভাইসের ফাইল খুঁজে পাওয়া ও সাজানোকে সহজ করার লক্ষ্য নিয়ে তৈরি।",orionfiles_f1:"ডিভাইসের ফাইল ব্রাউজ করার সুবিধা",orionfiles_f2:"ফাইল ও ফোল্ডার গুছিয়ে রাখার ব্যবস্থা",orionfiles_f3:"অ্যান্ড্রয়েডের জন্য বিশেষভাবে তৈরি ইউটিলিটি",moto_kicker:"বাংলাদেশের মোটরসাইকেল গাইড",moto_desc:"বাংলাদেশের বাজারকে কেন্দ্র করে তৈরি মোটরসাইকেল আবিষ্কার ও তথ্যভিত্তিক প্ল্যাটফর্ম—যেখানে বাইকের তথ্য, মডেল গবেষণা ও মালিকানা-সংক্রান্ত জ্ঞান এক জায়গায় সাজানো।",moto_f1:"মোটরসাইকেলের মডেল ও স্পেসিফিকেশন খুঁজে দেখা",moto_f2:"মডেল ও উপলভ্য ভ্যারিয়েন্ট তুলনা",moto_f3:"বাংলাদেশের বাজারভিত্তিক তথ্য ও মালিকানা গাইড",calendar_kicker:"একাধিক ক্যালেন্ডার",calendar_desc:"বাংলা ও English সমর্থিত একটি ক্যালেন্ডার অ্যাপ—যেখানে ইংরেজি, বাংলা ও হিজরি তারিখের পাশাপাশি রমজান এবং দৈনন্দিন ইভেন্ট রিমাইন্ডার রয়েছে।",calendar_f1:"ইংরেজি, বাংলা ও হিজরি ক্যালেন্ডার",calendar_f2:"বাংলাদেশের সরকারি ছুটি ও রমজানের সময়সূচি",calendar_f3:"নিজস্ব ইভেন্ট, রিমাইন্ডার ও অফলাইন সুবিধা",  loc:"বাংলাদেশ",
  tag:"শখের আলোকচিত্রী",
  hero_p:"আমার জগতে স্বাগতম। আমি আলো, অনুভূতি আর গল্পকে ফ্রেমে বন্দী করি, যা চিরকাল থেকে যায়...",
  view:"আমার গ্যালারি দেখুন",hire:"যোগাযোগ করুন",about_t:"আমি",about_e:"কে?",about_s:"পেশায় কেমিস্ট, নেশায় স্রষ্টা।",
  about_p1:"আমি মাহমুদ উদয়। শিল্পপ্রতিষ্ঠানের পরিবেশে কেমিস্ট হিসেবে কাজ করি, যেখানে নির্ভুলতা, বিশ্লেষণধর্মী চিন্তা ও ধারাবাহিকভাবে শেখার মানসিকতা অত্যন্ত গুরুত্বপূর্ণ। এই অভিজ্ঞতা আমার সমস্যা সমাধানের দক্ষতা, কাজের মান বজায় রাখা এবং প্রতিটি বিষয়ে মনোযোগী হওয়ার অভ্যাসকে আরও সমৃদ্ধ করছে।",
  about_p2:"পেশাগত দায়িত্বের পাশাপাশি ওয়ার্ডপ্রেসে ওয়েবসাইট তৈরি ও লেখালেখি নিয়ে কাজ করতে এবং নতুন কিছু শিখতে ভালোবাসি। একটি ভাবনাকে সহজ, ব্যবহারবান্ধব ওয়েব অভিজ্ঞতা কিংবা উদ্দেশ্যপূর্ণ লেখায় রূপ দেওয়াই আমার আগ্রহের জায়গা।",
  about_p3:"আলোকচিত্র আমার সৃজনশীলতার একটি প্রিয় মাধ্যম। শখের আলোকচিত্রী হিসেবে প্রাকৃতিক আলো, দৈনন্দিন জীবনের ছোট ছোট দৃশ্য এবং স্বতঃস্ফূর্ত মুহূর্ত নিজের দৃষ্টিভঙ্গিতে ক্যামেরাবন্দি করতে ভালোবাসি। প্রতিটি ছবির মাধ্যমে নতুনভাবে দেখা ও শেখার চেষ্টা করি।",
  r1:"শখের আলোকচিত্রী",r2:"রসায়নবিদ",r3:"ওয়ার্ডপ্রেস ওয়েব নির্মাতা",r4:"লেখক",iam:"আমি একজন",
  sv_t:"আমি যা",sv_e:"করি",sv_s:"প্রতিটি প্রজেক্টে আমার দক্ষতার ছোঁয়া।",
  sv1_t:"ফটোগ্রাফি",sv1_p:"আলো, অনুভূতি আর সত্যিকারের মুহূর্ত, যত্ন করে ফ্রেমে বন্দী।",
  sv2_t:"ওয়ার্ডপ্রেস ওয়েবসাইট তৈরি",sv2_p:"পরিচ্ছন্ন, দ্রুত ও সব পর্দায় মানানসই ওয়েবসাইট।",
  sv3_t:"লেখালেখি",sv3_p:"এমন লেখা, যা মানুষের সঙ্গে সংযোগ গড়ে এবং সহজে বিষয় বোঝায়।",sv4_t:"এআই অ্যাপ ও ওয়েব ডেভেলপমেন্ট",sv4_p:"এআই-সহায়ক টুল নিয়ে শেখা এবং ব্যবহারবান্ধব, দ্রুত ও কার্যকর অ্যাপ ও ওয়েব অভিজ্ঞতা তৈরি করা।",
  gal_t:"অরিয়ন",gal_e:"গ্রাফি",gal_s:"আমার প্রিয় কিছু ফ্রেম। যেকোনো ছবিতে ট্যাপ করে বড় করে দেখুন।",
  soc_t:"আমাকে পাবেন",soc_e:"সোশ্যালে",soc_s:"আমার যাত্রা ও প্রতিদিনের ছবি ফলো করুন।",
  con_t:"চলুন",con_e:"কথা বলি",con_s:"শুট বা কাজের জন্য মেসেজ দিন।",con_kicker:"কথা বলার জন্য প্রস্তুত",con_card_title:"তোমার কি কোনো ভাবনা আছে?",con_card_copy:"সৃজনশীল কাজ, আলোকচিত্র নিয়ে আলোচনা কিংবা শুধু শুভেচ্ছা জানাতে—তোমার বার্তা পেলে ভালো লাগবে।",con_email_label:"ইমেইল পাঠান",con_whatsapp_label:"হোয়াটসঅ্যাপ",con_whatsapp_value:"সরাসরি কথা বলুন",con_location:"বাংলাদেশ",con_form_kicker:"একটি বার্তা পাঠান",
  showall:"সব দেখুন",lk_t:"অরিয়ন গ্রাফির আলোকচিত্র সংগ্রহ",lk_s:"খুলতে টেনে নিন অথবা স্পর্শ করুন",sl:"টেনে খুলুন",
  cg_k:"দেখার আগে অনুগ্রহ করে পড়ুন",cg_t:"কপিরাইট সতর্কবার্তা",cg_1:"অরিয়ন গ্রাফি সংগ্রহের সব ছবি মাহমুদ উদয়ের নিজস্ব সৃষ্টি এবং কপিরাইট দ্বারা সংরক্ষিত।",cg_2:"পূর্বানুমতি ছাড়া কোনো ছবি ডাউনলোড, কপি, সম্পাদনা, পুনরায় পোস্ট কিংবা ব্যক্তিগত বা বাণিজ্যিক কোনো কাজে ব্যবহার সম্পূর্ণরূপে নিষিদ্ধ।",cg_3:"অনুমতির জন্য “চলুন কথা বলি” অংশের মাধ্যমে যোগাযোগ করুন।",cg_n:"“আমি সম্মত” নির্বাচন করে আপনি এই শর্তগুলো মেনে চলার নিশ্চয়তা দিচ্ছেন।",cg_yes:"আমি সম্মত",cg_no:"আমি সম্মত নই",send_hint:"বাটনটি চালু করতে আপনার নাম, সঠিক ইমেইল ও মেসেজ লিখুন।",send_ok:"সব ঠিক আছে — এখন মেসেজ পাঠাতে পারবেন ✓",
  send:"মেসেজ পাঠান",rights:"সর্বস্বত্ব সংরক্ষিত।",quote_1:"“আমি যেমন, ঠিক তেমনই।",quote_2:"আমার বিচার করার মালিক একমাত্র আল্লাহ।”",motto:"আমি যেমন, ঠিক তেমনই। আমার বিচার করার মালিক একমাত্র আল্লাহ।",all:"সব",portrait:"পোর্ট্রেট",nature:"প্রকৃতি",sky:"আকাশ ও জল",city:"শহর",street:"জীবন ও পথ",
  ph_name:"আপনার নাম",ph_email:"আপনার ইমেইল",ph_msg:"আপনার মেসেজ",
  skills_t:"দক্ষতা ও",skills_e:"আগ্রহ",skills_s:"পেশাগত জ্ঞান ও সৃজনশীল কাজের সমন্বয়।",
  skill_chem:"রসায়ন",skill_chem_p:"পেশাগত কাজ ও বিশ্লেষণধর্মী চিন্তাভাবনা।",skill_photo:"ফটোগ্রাফি",skill_photo_p:"আলো, বিস্তারিত ও অর্থবহ মুহূর্ত ধারণ।",skill_web:"ওয়ার্ডপ্রেস ও ওয়েবসাইট",skill_web_p:"রেসপন্সিভ ওয়েব অভিজ্ঞতা তৈরি ও শেখা।",skill_write:"লেখালেখি",skill_write_p:"সহজ, পরিষ্কার লেখা ও সৃজনশীল যোগাযোগ।",skill_ai:"এআই অ্যাপ ও ওয়েব ডেভেলপমেন্ট",skill_ai_p:"এআই-সহায়ক অ্যাপ, টুল ও কার্যকর ওয়েব অভিজ্ঞতা নিয়ে শেখা ও কাজ করা।",skill_team:"টিম ম্যানেজমেন্ট",skill_team_p:"সমন্বয়, কাজের পরিকল্পনা ও দলগতভাবে সমস্যা সমাধান।",sv5_t:"টেকনিক্যাল কেমিস্ট্রি",sv5_p:"শিল্প রসায়ন, ইলেক্ট্রোপ্লেটিং বাথ বিশ্লেষণ, রাসায়নিক উপাদান পর্যবেক্ষণ ও মানভিত্তিক ডকুমেন্টেশন।",sv6_t:"টিম ম্যানেজমেন্ট",sv6_p:"দায়িত্ব বণ্টন, দৈনন্দিন কাজের সমন্বয়, স্পষ্ট যোগাযোগ ও কাজের অগ্রগতি অনুসরণ।",ai_interest:"এআই অ্যাপ ও ওয়েব ডেভেলপমেন্ট",
  journey_t:"আমার",journey_e:"যাত্রা",journey_s:"আমার কাজকে গড়ে তোলা পেশাগত ও সৃজনশীল আগ্রহ।",journey_chem:"কর্মজীবন",journey_chem_p:"শিল্প-পরিবেশে কেমিস্ট হিসেবে কাজ, যেখানে নির্ভুলতা ও সমস্যা সমাধানে গুরুত্ব দিই।",journey_creative:"সৃজনশীল জীবন",journey_creative_p:"আলোকচিত্র, ওয়ার্ডপ্রেসে ওয়েবসাইট তৈরি ও লেখালেখি আমার সৃজনশীল যাত্রার অংশ।",journey_note:"শেখা, পেশাগত অভিজ্ঞতা ও ধারাবাহিক উন্নতির মধ্য দিয়ে গড়ে ওঠা এক যাত্রা।",
  edu_heading:"শিক্ষাগত যোগ্যতা",career_heading:"কর্মজীবনের অভিজ্ঞতা",edu_msc:"বিজ্ঞান বিষয়ে স্নাতকোত্তর ডিগ্রি",edu_bsc:"বিজ্ঞান বিষয়ে স্নাতক ডিগ্রি",edu_hsc:"উচ্চ মাধ্যমিক সনদ",edu_ssc:"মাধ্যমিক স্কুল সনদ",edu_nu:"জাতীয় বিশ্ববিদ্যালয়, বাংলাদেশ",passed_2022:"উত্তীর্ণ · ২০২২",passed_2020:"উত্তীর্ণ · ২০২০",passed_2014:"উত্তীর্ণ · ২০১৪",passed_2012:"উত্তীর্ণ · ২০১২",present:"বর্তমান",former:"সাবেক",job_chemist:"কারিগরি রসায়নবিদ",job_current_note:"বর্তমানে কর্মরত",job_bkash:"গ্রাহকসেবা কর্মকর্তা",job_writer:"লেখক",job_qc:"মান নিয়ন্ত্রণ কর্মকর্তা",former_role:"পূর্ববর্তী কর্ম-অভিজ্ঞতা",projects_t:"নির্বাচিত",projects_e:"কাজ",projects_s:"আমার একটি ব্যক্তিগত ডিজিটাল উদ্যোগ।",project_desc:"আলোকচিত্র, পেশাগত পরিচয় ও সৃজনশীল কাজকে একত্র করা ব্যক্তিগত পরিচিতিমূলক ওয়েবসাইট।",project_live:"ওয়েবসাইটটি দেখুন ↗",mail_note:"আপনার মেসেজ সরাসরি আমার ইনবক্সে পৌঁছাবে।",whatsapp_btn:"হোয়াটসঅ্যাপে বার্তা পাঠান",copy_email:"ইমেইল ঠিকানা কপি করুন",cv_request:"জীবনবৃত্তান্ত চাইতে ইমেইল পাঠান",skip_content:"মূল কনটেন্টে যান",creative_space:"আমার সৃজনশীল পরিসর",bangladesh_caps:"বাংলাদেশ",creative_projects:"সৃজনশীল কাজ",digital_experiences:"ডিজিটাল অভিজ্ঞতা",visual_storytelling:"ছবিতে গল্প বলা",technology:"প্রযুক্তি",sonar_college:"সোনার বাংলা ইউনিভার্সিটি কলেজ",sonaimuri_school:"সোনাইমুড়ী সরকারি মডেল উচ্চ বিদ্যালয়",weixing_company:"ওয়েইশিং ইন্ডাস্ট্রিয়াল (বিডি) কোম্পানি লিমিটেড — এসএবি",bkash_company:"বিকাশ লিমিটেড",nexton_company:"নেক্সটন ডিজিটাল",ayu_company:"হার্বস অ্যান্ড হেলথ ল্যাবরেটরিজ (আয়ু)",personal_portfolio:"ব্যক্তিগত পরিচিতিমূলক ওয়েবসাইট",photography:"আলোকচিত্র",web_design:"ওয়েবসাইট নকশা",founder:"অরিয়ন গ্রাফির প্রতিষ্ঠাতা",footer_note:"মুহূর্ত, ভাবনা আর সৃজনশীলতার ছোট্ট এক পরিসর।",install_app:"অ্যাপটি স্থাপন করুন",preferences_title:"ওয়েবসাইটের পছন্দসমূহ",pref_language:"ভাষা",english:"ইংরেজি",pref_appearance:"দেখার ধরন",dark:"গাঢ়",light:"হালকা",pref_motion:"অ্যানিমেশনের মাত্রা",normal:"স্বাভাবিক",low:"কম",off:"বন্ধ",reduce_motion:"চলাচলের প্রভাব কমান",autoplay:"স্বয়ংক্রিয়ভাবে স্লাইডশো চালু করুন",pref_note:"আপনার পছন্দগুলো এই ডিভাইসে সংরক্ষিত থাকবে।",pref_reset:"পছন্দগুলো নতুন করে নির্ধারণ করুন",skill_modal_kicker:"দক্ষতা ও আগ্রহ",details:"বিস্তারিত",photo_viewer:"ছবি দেখার পর্দা",close_viewer:"ছবি দেখার পর্দা বন্ধ করুন",previous_photo:"আগের ছবি",next_photo:"পরের ছবি",photo_controls:"ছবির নিয়ন্ত্রণ",zoom_out:"ছোট করে দেখুন",zoom_reset:"স্বাভাবিক আকারে দেখুন",zoom_in:"বড় করে দেখুন",download_photo:"ছবি সংরক্ষণ করুন",add_favorite:"পছন্দের তালিকায় যোগ করুন",photo_details:"ছবির বিস্তারিত",start_slideshow:"ছবির প্রদর্শনী চালু করুন",back_top:"ওপরে ফিরে যান",total_visitors:"মোট দর্শক",close_preferences:"পছন্দের সেটিংস বন্ধ করুন",close_details:"বিস্তারিত বন্ধ করুন",open_chemistry:"রসায়নের বিস্তারিত খুলুন",open_photography:"আলোকচিত্রের বিস্তারিত খুলুন",open_web:"ওয়েবসাইট তৈরির বিস্তারিত খুলুন",open_writing:"লেখালেখির বিস্তারিত খুলুন",open_ai:"এআই অ্যাপ ও ওয়েব ডেভেলপমেন্টের বিস্তারিত খুলুন",open_team_management:"টিম ম্যানেজমেন্টের বিস্তারিত খুলুন",interest_areas:"আগ্রহের বিষয়সমূহ",footer_navigation:"নিচের অংশের নেভিগেশন",social_links:"সামাজিক যোগাযোগের মাধ্যম",change_language:"ভাষা পরিবর্তন করুন",toggle_theme:"গাঢ় ও হালকা রূপ বদলান",website_preferences:"ওয়েবসাইটের পছন্দসমূহ",full_name:"মাহমুদ উদয়",language_title:"ভাষা",theme_title:"দেখার রূপ",local_datetime:"বাংলাদেশের স্থানীয় তারিখ ও সময়",open_gallery:"আলোকচিত্রের সংগ্রহ খুলুন",identity_ribbon:"মাহমুদ উদয় — বাংলাদেশ",project_artwork:"মাহমুদ উদয়ের কাজের চিত্র",verified:"যাচাইকৃত",profile_alt:"মাহমুদ উদয়ের ছবি",currency:"বাংলাদেশ সময়",pref_textsize:"লেখার আকার",size_s:"ছোট",size_m:"স্বাভাবিক",size_l:"বড়",pref_clock:"ঘড়ির ফরম্যাট",clock12:"১২ ঘণ্টা",clock24:"২৪ ঘণ্টা",pref_skipintro:"পরের বার স্বাগত ইন্ট্রো বাদ দাও",pref_nohover:"কার্ডের টিল্ট ও গ্লো ইফেক্ট বন্ধ",pref_hidevisits:"ভিজিটর কাউন্টার লুকাও",mahmud:"মাহমুদ",uday:"উদয়",orion:"অরিয়ন",graphy:"গ্রাফি",orion_graphy:"মাহমুদ উদয়",instagram:"ইনস্টাগ্রাম",facebook:"ফেসবুক",whatsapp:"হোয়াটসঅ্যাপ",change_welcome_language:"স্বাগতম পর্দার ভাষা পরিবর্তন করুন",wedding:"বিয়ে",travel:"ভ্রমণ",event:"অনুষ্ঠান",bangla:"বাংলা"}
};

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
/* Defensive cleanup: strip legacy section links if an older cached shell is served. */
(()=>{const n=document.getElementById("nav");if(!n)return;n.querySelectorAll(".links, a[href^=\"#\"]:not(.logo)").forEach(el=>el.remove());})();
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
let lang=store.get("lang")||"en", theme=store.get("theme")||"dark", cur="all", visible=[], idx=0, expanded=false, shown=6;
const LIMIT=6;
let ri=0;const rw=$("#roleword");

/* ---------- minimal sequential welcome intro ---------- */
function enterWebsite(){
  const screen=$("#welcome");
  if(!screen||document.body.classList.contains("entered"))return;
  document.body.classList.add("entered","ready");
  screen.classList.add("dismissed");
  screen.setAttribute("aria-hidden","true");
  screen.inert=true;
  const home=$("#home");
  home.setAttribute("tabindex","-1");
  home.focus({preventScroll:true});
  requestAnimationFrame(()=>{
    /* The hero is the first visible section; reveal its date, time and greeting
       immediately after the welcome sequence so they never remain opacity:0. */
    $$("#home .rv").forEach(el=>el.classList.add("in"));
    /* Re-arm the original IntersectionObserver after the welcome overlay is dismissed.
       Each lower section keeps its normal in-view scroll reveal animation. */
    $$(".rv").filter(el=>!el.closest("#home")).forEach(el=>{
      el.classList.remove("in");
      io.unobserve(el);
      io.observe(el);
    });
    $$("#grid .item.rv").forEach(el=>{io.unobserve(el);io.observe(el)});
  });
  setTimeout(()=>screen.remove(),760);
}
(()=>{
  const screen=$("#welcome");
  if(!screen)return;
  const scenes=$$("#welcome .wx-scene"),dots=$$("#welcome .wx-dots i");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seg=typeof Intl.Segmenter==="function"?new Intl.Segmenter(undefined,{granularity:"grapheme"}):null;
  const isBn=lang==="bn";
  if(isBn){
    screen.classList.add("wx-bn");screen.setAttribute("aria-label","মাহমুদ উদয়ের জগতে স্বাগতম");
    const W=$$("#welcome .wx-word");W[0].textContent="আসসালামু আলাইকুম!";W[1].textContent="আমি উদয়!";W[2].textContent="আমার পোর্টফোলিওতে স্বাগতম...";
    const bnRoles=["একজন রসায়নবিদ","একজন ফটোগ্রাফার","একজন ওয়ার্ডপ্রেস ডিজাইনার","একজন কনটেন্ট রাইটার","একজন এআই অ্যাপ ও ওয়েব ডেভেলপার","একজন স্বপ্নদ্রষ্টা"];
    $$("#welcome .wx-role").forEach((r,k)=>{if(bnRoles[k])r.textContent=bnRoles[k]});
  }
  $$("#welcome .wx-word").forEach(w=>{
    const txt=w.textContent;w.setAttribute("aria-label",txt);w.textContent="";let i=0;
    txt.split(/(\s+)/).forEach(part=>{
      if(!part)return;
      if(/^\s+$/.test(part)){w.appendChild(document.createTextNode(" "));return}
      const wd=document.createElement("span");wd.className="wx-w";wd.setAttribute("aria-hidden","true");
      (isBn?[part]:(seg?[...seg.segment(part)].map(x=>x.segment):[...part])).forEach(ch=>{
        const c=document.createElement("span");c.className="wx-c";c.style.setProperty("--i",i++);c.textContent=ch;wd.appendChild(c)});
      w.appendChild(wd);
    });
  });
  const holds=reduced?[700,1100,900]:[2150,3900,2300];
  let idx=-1;
  const show=n=>{
    if(idx>=0){scenes[idx].classList.remove("on");scenes[idx].classList.add("out")}
    idx=n;const sc=scenes[n];sc.classList.remove("out");void sc.offsetWidth;sc.classList.add("on");
    dots.forEach((d,k)=>d.classList.toggle("on",k===n));
    window.setTimeout(()=>{if(n<scenes.length-1)show(n+1);else{screen.classList.add("wx-exit");window.setTimeout(enterWebsite,reduced?150:520)}},holds[n]);
  };
  requestAnimationFrame(()=>show(0));
})();
$(".skip-link").addEventListener("click",enterWebsite);
$("#welcome").addEventListener("keydown",e=>{if(e.key==="Escape")e.preventDefault()});

/* ---------- reveal observer ---------- */
let revealQueue=[],revealFrame=0;
const io=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting) continue;
    revealQueue.push(entry.target);
    io.unobserve(entry.target);
  }
  if(!revealFrame&&revealQueue.length){
    revealFrame=requestAnimationFrame(()=>{
      const batch=revealQueue;
      revealQueue=[];
      revealFrame=0;
      for(const el of batch)el.classList.add("in");
    });
  }
},{root:null,threshold:0,rootMargin:"0px 0px 12% 0px"});

/* ---------- language / theme / menu ---------- */
function applyLang(){
  const d=T[lang]||T.en, fallback=T.en;
  const tr=key=>typeof d[key]==="string"?d[key]:(typeof fallback[key]==="string"?fallback[key]:null);
  document.documentElement.lang=lang;document.body.classList.toggle("bn",lang==="bn");
  $$('[data-i]').forEach(e=>{const value=tr(e.dataset.i);if(value!==null)e.textContent=value});
  $$('[data-ph]').forEach(e=>{const value=tr(e.dataset.ph);if(value!==null)e.placeholder=value});
  $$('[data-aria]').forEach(e=>{const value=tr(e.dataset.aria);if(value!==null)e.setAttribute('aria-label',value)});
  $$('[data-title]').forEach(e=>{const value=tr(e.dataset.title);if(value!==null)e.title=value});
  $$('[data-alt]').forEach(e=>{const value=tr(e.dataset.alt);if(value!==null)e.alt=value});
  document.title=lang==="bn"?"Mahmud Uday - The official website":"Mahmud Uday - The official website";
  const wl=$("#welcome-lang");if(wl)wl.setAttribute("aria-label",lang==="bn"?"স্বাগতম পর্দার ভাষা পরিবর্তন করুন":"Change welcome language");
  $("#lang").textContent=lang==="en"?"BN":"EN";
  const yearNode=$("#yr");if(yearNode)yearNode.textContent=String(new Date().getFullYear());
  const cachedVisits=store.get("orion_vcount"),visitNode=$("#vcount");if(visitNode&&cachedVisits!==null&&/^\d+$/.test(cachedVisits))visitNode.textContent=Number(cachedVisits).toLocaleString(lang==="bn"?"bn-BD":"en-US");
  $$("#soc .s-card").forEach((el,i)=>{const name=CONFIG.socials[i]?.name||"";const local=lang==="bn"?({Instagram:"ইনস্টাগ্রাম",Facebook:"ফেসবুক",WhatsApp:"হোয়াটসঅ্যাপ",Telegram:"টেলিগ্রাম",Email:"ইমেইল"}[name]||name):name;el.title=local;el.setAttribute("aria-label",local)});
  rw.textContent=d["r"+(ri+1)];
  if(typeof tickClock==="function")tickClock();
  else if(typeof updateHeroGreeting==="function")updateHeroGreeting();
  if(CONFIG.photos.length){

    CONFIG.photos.forEach((p,i)=>{const n=lang==="bn"?(i+1).toLocaleString("bn-BD"):i+1;p.title=(lang==="bn"?"ছবি":"Photo")+" "+n;const m=(window.PHOTO_META||{})[p.src.replace(/^images\//,"")];if(m){const t=lang==="bn"?(m.title_bn||m.title):m.title,pl=lang==="bn"?(m.place_bn||m.place):m.place;if(t)p.title=t;if(pl)p.title=(t||p.title)+" · "+pl}});
    buildFilters();buildGrid();
  } else buildFilters();
}
$("#lang").onclick=()=>{lang=lang==="en"?"bn":"en";store.set("lang",lang);applyLang()};
function applyTheme(){document.documentElement.dataset.theme=theme;$("#theme").textContent=theme==="dark"?"☀":"🌙"}
$("#theme").onclick=()=>{theme=theme==="dark"?"light":"dark";store.set("theme",theme);applyTheme()};

/* Bangladesh clock + time-aware hero greeting */
const bdTimeFmt=()=>new Intl.DateTimeFormat(lang==="bn"?"bn-BD":"en-US",{hour:"numeric",minute:"2-digit",hour12:store.get("orion_pref_clock_v1")!=="24",hourCycle:store.get("orion_pref_clock_v1")==="24"?"h23":undefined,timeZone:"Asia/Dhaka"});
const bdHourFmt=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",hourCycle:"h23",timeZone:"Asia/Dhaka"});
function updateHeroGreeting(now=new Date()){
  const hour=Number(bdHourFmt.format(now));
  let key;
  if(hour>=5&&hour<12)key="morning";
  else if(hour>=12&&hour<16)key="afternoon";
  else if(hour>=16&&hour<21)key="evening";
  else key="night";
  const copy=lang==="bn"
    ?{
      morning:{greeting:"শুভ সকাল",kicker:"নতুন দিনের শুরু",note:"নতুন দিন, নতুন সম্ভাবনা—দিনটি সুন্দর কাটুক।"},
      afternoon:{greeting:"শুভ দুপুর",kicker:"দিনের মাঝপথে",note:"আশা করি তোমার দিনটি ভালো কাটছে।"},
      evening:{greeting:"শুভ সন্ধ্যা",kicker:"একটু নিজের জন্য",note:"ব্যস্ততার মাঝে একটু থেমে মুহূর্তটা উপভোগ করো।"},
      night:{greeting:"শুভ রাত্রি",kicker:"নীরব রাতের শুভেচ্ছা",note:"রাতটা কাটুক শান্তি আর প্রশান্তিতে।"}
    }
    :{
      morning:{greeting:"Good morning",kicker:"A FRESH START",note:"A new day, a fresh perspective. Make it a good one."},
      afternoon:{greeting:"Good afternoon",kicker:"MIDDAY MOMENT",note:"Hope your day is moving along beautifully."},
      evening:{greeting:"Good evening",kicker:"A MOMENT TO UNWIND",note:"Pause for a moment and enjoy the little things."},
      night:{greeting:"Good night",kicker:"A QUIET NIGHT",note:"Wishing you a calm, peaceful night ahead."}
    };
  const d=copy[key];
  const home=$("#home");if(home)home.dataset.timePeriod=key;
  const greeting=$("#hero-greeting"),kicker=$("#hero-time-kicker"),note=$("#hero-time-copy");
  if(greeting&&greeting.textContent!==d.greeting)greeting.textContent=d.greeting;
  if(kicker&&kicker.textContent!==d.kicker)kicker.textContent=d.kicker;
  if(note&&note.textContent!==d.note)note.textContent=d.note;
}
const bdDateFmt=()=>new Intl.DateTimeFormat(lang==="bn"?"bn-BD":"en-GB",{day:"2-digit",month:"short",year:"numeric",timeZone:"Asia/Dhaka"});
const tickClock=()=>{
  const now=new Date();
  $("#clock").textContent=lang==="bn"?bdTimeFmt().format(now).replace("AM","এএম").replace("PM","পিএম"):bdTimeFmt().format(now);
  $("#bd-date").textContent=bdDateFmt().format(now);
  updateHeroGreeting(now);
};
tickClock();setInterval(tickClock,20000);

/* ---------- gallery: auto-detect photos (fast HEAD checks) ---------- */
const exists=src=>fetch(src,{method:"HEAD"}).then(r=>r.ok).catch(()=>false);
const grads=["#2f6bff,#00c2ff","#0a3cff,#6a5cff","#00c2ff,#2ee6a6","#1a2a6c,#2f6bff"];
const ratios=["4/5","1/1","3/4","4/3","2/3"];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
async function scan(cat){
  const names=n=>cat==="other"?[`photo${n}`,`photo-${n}`]:[`${cat}-${n}`];
  const find=async n=>{for(const b of names(n)){const s=`images/${b}.jpg`;if(await exists(s))return s}return null};
  const catBn={portrait:"প্রতিকৃতি",nature:"প্রকৃতি",street:"পথঘাট",wedding:"বিয়ে",travel:"ভ্রমণ",event:"অনুষ্ঠান",other:"ছবি"};
  const mk=(src,n)=>({src,cat,title:(lang==="bn"?(catBn[cat]||"ছবি"):(cat==="other"?"Photo":cap(cat)))+" "+(lang==="bn"?n.toLocaleString("bn-BD"):n)});
  const first=await find(1);if(!first)return[];
  const out=[mk(first,1)];let n=2;
  while(n<=CONFIG.max){
    const batch=await Promise.all(Array.from({length:12},(_,k)=>find(n+k)));
    let stop=false;
    for(let k=0;k<batch.length;k++){if(batch[k])out.push(mk(batch[k],n+k));else{stop=true;break}}
    if(stop)break;n+=12;
  }
  return out;
}
async function loadPhotos(){
  /* Fast path: images/photos.json lists the gallery files (no probing). Falls back to auto-detect. */
  let listed=null;
  try{const r=await fetch("images/photos.json",{cache:"no-cache"});if(r.ok){const j=await r.json();if(Array.isArray(j.photos)&&j.photos.length){window.PHOTO_META=j.details||{};listed=j.photos.map(x=>typeof x==="string"?x:(x&&x.file?(window.PHOTO_META[x.file]=Object.assign({},window.PHOTO_META[x.file],x),x.file):"")).filter(f=>typeof f==="string"&&/^[\w\-. \/]{1,120}\.(jpe?g|png|webp|avif)$/i.test(f)&&!/\.\.|^\/|:/.test(f))}}}catch(e){}
  /* If a newer photoN.jpg was uploaded but not added to the list, auto-detect everything instead. */
  if(listed){const nums=listed.map(f=>(/^photo-?(\d+)\./i.exec(f)||[])[1]).filter(Boolean).map(Number);const next=(nums.length?Math.max(...nums):0)+1;if(await exists(`images/photo${next}.jpg`))listed=null}
  if(listed){
    
    /* v6.8: category from photos.json details[file].cat, else from file name prefix; keeps listed order and "Photo N" titles */
    const PM=window.PHOTO_META||{};
    CONFIG.photos=listed.map((f,k)=>{const m=/^([a-z]+)-?(\d+)\.(jpe?g|png|webp)$/i.exec(f);const mc=(PM[f]&&PM[f].cat||"").toLowerCase();const c=CONFIG.categories.includes(mc)?mc:(m&&CONFIG.categories.includes(m[1].toLowerCase())?m[1].toLowerCase():"other");const n=k+1;return{src:`images/${f}`,cat:c,title:(lang==="bn"?"ছবি":"Photo")+" "+(lang==="bn"?n.toLocaleString("bn-BD"):n)}});
    const M=window.PHOTO_META||{},bn=lang==="bn";CONFIG.photos.forEach(p=>{const m=M[p.src.replace(/^images\//,"")];if(!m)return;const t=bn?(m.title_bn||m.title):m.title,pl=bn?(m.place_bn||m.place):m.place;if(t)p.title=t;if(pl){p.place=pl;p.title=(t||p.title)+" · "+pl}});
  }else{
    const groups=await Promise.all(CONFIG.categories.map(scan));
    CONFIG.photos=groups.flat();
  }
  if(!CONFIG.photos.length){
    CONFIG.photos=["portrait","nature","street","portrait","nature","street","nature","portrait","street"]
      .map((c,i)=>({src:`images/demo${i}.jpg`,cat:c,title:(lang==="bn"?({portrait:"প্রতিকৃতি",nature:"প্রকৃতি",street:"পথঘাট"}[c]||"ছবি"):cap(c))+" "+(lang==="bn"?(i+1).toLocaleString("bn-BD"):i+1)}));
  }
}
function buildFilters(){
  const cats=["all",...new Set(CONFIG.photos.map(p=>p.cat))];
  if(cats.length<=2){$("#filters").innerHTML="";return}
  $("#filters").innerHTML=cats.map(c=>`<button class="fbtn ${c===cur?"active":""}" data-c="${escH(c)}">${escH(T[lang][c]||c)}</button>`).join("");
  $$(".fbtn").forEach(b=>b.onclick=()=>{if(cur===b.dataset.c)return;cur=b.dataset.c;buildFilters();filter(true)});
}
/* audit: escape text from photos.json before it goes into HTML (titles with quotes/& broke the markup) */
const escH=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const thumbOf=s=>/^images\/[^/]+\.jpg$/.test(s)?s.replace(/^images\//,"images/thumbs/").replace(/\.jpg$/,".webp"):s;
function buildGrid(){
  $("#grid").innerHTML=CONFIG.photos.map((p,i)=>`
   <div class="item rv fx-z" role="button" tabindex="0" aria-label="${escH(p.title)}" style="transition-delay:${(i%3)*80}ms" data-cat="${escH(p.cat)}" data-index="${i}">
     <div class="im"><img src="${escH(thumbOf(p.src))}" data-full="${escH(p.src)}" alt="${escH(p.title)}" loading="lazy" decoding="async" data-fbi="${i}"><div class="cap">${escH(p.title)}</div></div>
   </div>`).join("");
  $$(".item").forEach(el=>{el.onclick=()=>openLb(+el.dataset.index);el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openLb(+el.dataset.index)}};io.observe(el)});
  filter(false);
}
window.fb=(img,i)=>{
  const it=img.closest(".item"),im=it.querySelector(".im");
  it.classList.add("fallback");it.style.setProperty("--r",ratios[i%ratios.length]);
  im.style.background=`linear-gradient(135deg,${grads[i%grads.length]})`;img.remove();
};
function filter(anim){
  const items=$$(".item");
  const apply=()=>{
    visible=[];let total=0;
    items.forEach(el=>{
      const match=cur==="all"||el.dataset.cat===cur;
      let show=match;
      if(match){total++;if(!expanded&&total>shown)show=false}
      el.classList.toggle("hide",!show);if(show)visible.push(+el.dataset.index);
    });
    const rest=total-shown;
    $("#moreWrap").classList.toggle("hide",expanded||rest<=0);
    $("#moreN").textContent=rest>0?`(+${lang==="bn"?rest.toLocaleString("bn-BD"):rest})`:"";
  };
  if(!anim){apply();return}
  items.forEach(el=>el.classList.add("out"));
  setTimeout(()=>{
    apply();
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      items.forEach((el,k)=>{el.style.transitionDelay=(k*50)+"ms";el.classList.remove("out");el.classList.add("in")});
      setTimeout(()=>items.forEach(el=>el.style.transitionDelay=""),900);
    }));
  },320);
}
$("#moreBtn").onclick=()=>{expanded=true;filter(false)};
/* v5.9: no auto-load; remaining photos load only via "See all". */

/* ---------- lightbox ---------- */
let lbScale=1,lbStartDist=0,lbStartScale=1,lastTap=0;
function applyLbZoom(){const im=$("#lbimg img");if(!im)return;im.style.transform=`scale(${lbScale})`;im.classList.toggle("zoomed",lbScale>1.02)}
function resetLbZoom(){lbScale=1;applyLbZoom()}
let lbDir=0;
const lbPreload=()=>{if(!visible.length)return;[1,-1].forEach(d=>{const p=CONFIG.photos[visible[(idx+d+visible.length)%visible.length]];if(p){const i=new Image();i.decoding="async";i.src=p.src}})};
function showLb(){
  const p=CONFIG.photos[visible[idx]],g=grads[visible[idx]%grads.length];lbScale=1;
  $("#lbimg").innerHTML=`<img id="lbPhoto" src="${escH(p.src)}" alt="${escH(p.title)}" decoding="async" draggable="false">`;
  {const im0=$("#lbPhoto");if(im0)im0.onerror=()=>{const d=document.createElement("div");d.className="fb";d.style.background=`linear-gradient(135deg,${g})`;d.textContent=p.title;im0.replaceWith(d)}}
  const currentNo=lang==="bn"?(idx+1).toLocaleString("bn-BD"):idx+1,totalNo=lang==="bn"?visible.length.toLocaleString("bn-BD"):visible.length;
  $("#lbc").textContent=`${p.title}  •  ${currentNo}/${totalNo}`;
  const im=$("#lbPhoto");if(im){im.style.animation="none";im.style.opacity="1";if(lbDir&&im.animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches)im.animate([{opacity:0,transform:`translate3d(${lbDir*46}px,0,0)`},{opacity:1,transform:"translate3d(0,0,0)"}],{duration:280,easing:"cubic-bezier(.22,1,.36,1)"});lbDir=0;im.addEventListener("dblclick",()=>{lbScale=lbScale>1.05?1:2;applyLbZoom()});im.addEventListener("wheel",e=>{e.preventDefault();lbScale=Math.max(1,Math.min(4,lbScale+(e.deltaY<0?.2:-.2)));applyLbZoom()},{passive:false});
    im.addEventListener("touchstart",e=>{if(e.touches.length===2){lbStartDist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);lbStartScale=lbScale}},{passive:true});
    im.addEventListener("touchmove",e=>{if(e.touches.length===2&&lbStartDist>0){e.preventDefault();const dist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);lbScale=Math.max(1,Math.min(4,lbStartScale*dist/lbStartDist));applyLbZoom()}},{passive:false});
    im.addEventListener("touchend",e=>{if(e.touches.length<2)lbStartDist=0;if(e.changedTouches.length!==1)return;const now=Date.now();if(now-lastTap<300){lbScale=lbScale>1.05?1:2;applyLbZoom();e.preventDefault()}lastTap=now},{passive:false});}
}
let lbReturnFocus=null;
function openLb(i){lbReturnFocus=document.activeElement;idx=Math.max(0,visible.indexOf(i));showLb();lbPreload();$("#lb").classList.add("open");$("#lb").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#lbx").focus({preventScroll:true})}
function closeLb(){$("#lb").classList.remove("open");$("#lb").setAttribute("aria-hidden","true");document.body.style.overflow="";resetLbZoom();if(lbReturnFocus&&lbReturnFocus.focus)lbReturnFocus.focus({preventScroll:true})}
const lbNav=d=>{idx=(idx+d+visible.length)%visible.length;lbDir=d;showLb();lbPreload()};
$("#lbZoomIn").onclick=()=>{lbScale=Math.min(4,lbScale+.35);applyLbZoom()};
$("#lbZoomOut").onclick=()=>{lbScale=Math.max(1,lbScale-.35);applyLbZoom()};
$("#lbZoomReset").onclick=resetLbZoom;
$("#lbx").onclick=closeLb;$("#lbp").onclick=()=>lbNav(-1);$("#lbn").onclick=()=>lbNav(1);
$("#lb").onclick=e=>{if(e.target.id==="lb")closeLb()};
document.addEventListener("keydown",e=>{if(!$("#lb").classList.contains("open"))return;
  if(e.key==="Escape")closeLb();if(e.key==="ArrowLeft")lbNav(-1);if(e.key==="ArrowRight")lbNav(1)});
let sx=0,sy=0,swipeReady=false;$("#lb").addEventListener("touchstart",e=>{swipeReady=e.touches.length===1&&lbScale<=1.02;if(swipeReady){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
$("#lb").addEventListener("touchend",e=>{if(!swipeReady||e.changedTouches.length!==1||lbScale>1.02)return;const d=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(dy>90&&dy>Math.abs(d)*1.3){swipeReady=false;closeLb();return}if(Math.abs(d)>55)lbNav(d>0?-1:1);swipeReady=false},{passive:true});

/* ---------- locked gallery: slide or tap ---------- */
const vault=$("#vault"),knob=$("#knob"),sl=$("#slider"),fill=$("#fill");
let dragging=false,downX=0,offX=0,moved=0,x=0,max=0;
const setX=v=>{x=Math.max(0,Math.min(max,v));knob.style.transform=`translateX(${x}px)`;fill.style.width=(x+64)+"px";sl.style.setProperty("--p",max?x/max:0)};
/* v9.1: copyright consent gate — gallery opens only after "I Agree" */
const cgM=$("#cgModal"),cgYes=$("#cgYes"),cgNo=$("#cgNo");let cgCb=null,cgFocus=null;
function cgClose(){cgM.classList.remove("open");cgM.setAttribute("aria-hidden","true");document.body.style.overflow="";if(cgFocus&&cgFocus.focus)cgFocus.focus({preventScroll:true})}
function requestConsent(cb){if(vault.classList.contains("open")){cb&&cb();return}
  try{if(sessionStorage.getItem("ug_cg")==="1"){openVault();cb&&setTimeout(cb,80);return}}catch{}cgCb=cb||null;cgFocus=document.activeElement;
  cgM.classList.add("open");cgM.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";setTimeout(()=>cgYes.focus({preventScroll:true}),60)}
cgYes.onclick=()=>{try{sessionStorage.setItem("ug_cg","1")}catch{};const cb=cgCb;cgCb=null;cgClose();openVault();cb&&setTimeout(cb,80)};
const cgDeny=()=>{try{sessionStorage.removeItem("ug_cg")}catch{};cgCb=null;cgClose();vault.classList.remove("open");vault.classList.add("locked");vault.style.removeProperty("max-height");vault.style.removeProperty("overflow");setX(0)};
cgNo.onclick=cgDeny;cgM.querySelector(".cg-backdrop").onclick=()=>{cgM.querySelector(".cg-panel").classList.remove("cg-shake");void cgM.offsetWidth;cgM.querySelector(".cg-panel").classList.add("cg-shake")};
document.addEventListener("keydown",e=>{if(!cgM.classList.contains("open"))return;if(e.key==="Escape"){e.preventDefault();cgDeny()}
  if(e.key==="Tab"){e.preventDefault();(document.activeElement===cgYes?cgNo:cgYes).focus()}});
window.requestGalleryConsent=requestConsent;
function unlock(){
  if(vault.classList.contains("open"))return;
  max=Math.max(0,sl.clientWidth-64);setX(max);requestConsent();
}
function openVault(){
  if(vault.classList.contains("open"))return;
  max=Math.max(0,sl.clientWidth-64);setX(max);
  /* Expand once; avoid animating max-height across a large masonry image grid. */
  vault.style.transition="none";
  vault.style.maxHeight="none";
  vault.style.overflow="visible";
  vault.classList.remove("locked");vault.classList.add("open");
  requestAnimationFrame(()=>{vault.style.removeProperty("transition")});
}
knob.addEventListener("pointerdown",e=>{
  dragging=true;moved=0;downX=e.clientX;max=sl.clientWidth-64;offX=e.clientX-x;
  sl.classList.add("dragging");knob.setPointerCapture(e.pointerId);
});
knob.addEventListener("pointermove",e=>{if(!dragging)return;moved=Math.max(moved,Math.abs(e.clientX-downX));setX(e.clientX-offX)});
knob.addEventListener("pointerup",()=>{
  if(!dragging)return;dragging=false;sl.classList.remove("dragging");
  if(moved<8||x>max*.78)unlock();else setX(0);
});
knob.addEventListener("pointercancel",()=>{dragging=false;sl.classList.remove("dragging");setX(0)});
knob.addEventListener("click",e=>{if(e.detail===0)unlock()});
sl.addEventListener("click",e=>{if(!knob.contains(e.target))unlock()});
addEventListener("resize",()=>{max=sl.clientWidth-64;if(!vault.classList.contains("open"))setX(0)});

/* ---------- socials (icons only) ---------- */
const ICONS={
 instagram:`<svg viewBox="0 0 24 24"><defs><radialGradient id="ig" cx="30%" cy="107%" r="140%"><stop offset="0" stop-color="#fdf497"/><stop offset=".12" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".62" stop-color="#d6249f"/><stop offset="1" stop-color="#285AEB"/></radialGradient></defs><rect width="24" height="24" rx="6.5" fill="url(#ig)"/><rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16.1" cy="7.9" r="1" fill="#fff"/></svg>`,
 facebook:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M16.67 15.47l.53-3.47h-3.33V9.75c0-.95.47-1.88 1.96-1.88h1.51V4.92s-1.37-.23-2.68-.23c-2.74 0-4.53 1.66-4.53 4.67V12H7.07v3.47h3.06V24h3.74v-8.53h2.8z"/></svg>`,
 whatsapp:`<svg viewBox="0 0 24 24"><path fill="#25D366" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`,
 telegram:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#229ED9"/><path d="M18.8 6.9 16.4 18c-.18.78-.64.97-1.3.6l-3.6-2.65-1.74 1.68c-.19.19-.35.35-.72.35l.26-3.67 6.68-6.04c.29-.26-.06-.4-.45-.14l-8.26 5.2-3.56-1.11c-.77-.24-.78-.77.16-1.14L17.8 6.1c.65-.24 1.22.16 1 .8Z" fill="#fff"/></svg>`,
 email:`<svg viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="3" fill="#fff"/><path d="M1 7.2l11 7.6 11-7.6" fill="none" stroke="#EA4335" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M1 7v10a3 3 0 003 3h1.5V9.4z" fill="#4285F4"/><path d="M23 7v10a3 3 0 01-3 3h-1.5V9.4z" fill="#34A853"/><path d="M5.5 9.4L12 14l6.5-4.6V6.2L12 10.8 5.5 6.2z" fill="#EA4335"/></svg>`
};
const SOCIAL_BRAND={instagram:"#d62976",facebook:"#1877f2",whatsapp:"#25d366",telegram:"#229ed9",email:"#ea4335"};
const SOCIAL_BN={Instagram:"ইনস্টাগ্রাম",Facebook:"ফেসবুক",WhatsApp:"হোয়াটসঅ্যাপ",Telegram:"টেলিগ্রাম",Email:"ইমেইল"};
$("#soc").innerHTML=CONFIG.socials.map((s,i)=>{
  const label=lang==="bn"?(SOCIAL_BN[s.name]||s.name):s.name;
  return `<div class="rv fx-z" style="transition-delay:${i*90}ms"><a class="s-card glass gl tilt" data-social="${s.icon}" style="--social-brand:${SOCIAL_BRAND[s.icon]||"#9aa1aa"}" href="${s.url}" target="_blank" rel="noopener noreferrer" title="${label}" aria-label="${label}"><span class="ic">${ICONS[s.icon]}</span></a></div>`;
}).join("");

/* v9.1: Send button stays locked & dodges the mouse until the form is properly filled */
(()=>{const f=$("#form"),b=$("#sendBtn"),h=$("#sendHint"),wrap=f;if(!f||!b)return;let dx=0,dy=0,lockedNow=null;
 const filled=()=>!!($("#fn").value.trim()&&$("#fm").value.trim()&&$("#fe").value.trim()&&$("#fe").checkValidity());
 const place=(x,y)=>{dx=x;dy=y;b.style.setProperty("--dx",x.toFixed(1)+"px");b.style.setProperty("--dy",y.toFixed(1)+"px")};
 const upd=()=>{const ok=filled();if(ok===lockedNow)return;lockedNow=ok;
  b.classList.toggle("send-locked",!ok);b.setAttribute("aria-disabled",String(!ok));if(ok)place(0,0);
  if(h){h.setAttribute("data-i",ok?"send_ok":"send_hint");h.textContent=tx(ok?"send_ok":"send_hint");h.classList.toggle("ok",ok)}};
 const tx=k=>(T[lang]||T.en)[k]||T.en[k];
 const dodge=(px,py)=>{const fr=wrap.getBoundingClientRect(),br=b.getBoundingClientRect(),bw=br.width,bh=br.height;
  const rx=Math.max(0,(fr.width-bw)/2),ry=Math.min(18,bh*.35);const cx0=br.left+bw/2-dx,cy0=br.top+bh/2-dy;let best=null,bd=-1;
  for(let n=0;n<16;n++){const x=(Math.random()*2-1)*rx,y=(Math.random()*2-1)*ry,d=Math.hypot(cx0+x-px,cy0+y-py)+Math.min(60,Math.abs(x-dx))*.5;if(d>bd){bd=d;best=[x,y]}}
  place(best[0],best[1]);b.classList.remove("send-nudge");void b.offsetWidth;b.classList.add("send-nudge")};
 f.addEventListener("input",upd);f.addEventListener("change",upd);f.addEventListener("reset",()=>setTimeout(()=>{lockedNow=null;upd()},0));
 f.addEventListener("pointermove",e=>{if(!b.classList.contains("send-locked")||e.pointerType!=="mouse")return;const r=b.getBoundingClientRect(),pad=26;
  if(e.clientX>r.left-pad&&e.clientX<r.right+pad&&e.clientY>r.top-pad&&e.clientY<r.bottom+pad)dodge(e.clientX,e.clientY)},{passive:true});
 b.addEventListener("pointerdown",e=>{if(!b.classList.contains("send-locked"))return;e.preventDefault();dodge(e.clientX,e.clientY)});
 b.addEventListener("click",e=>{if(!b.classList.contains("send-locked"))return;e.preventDefault();e.stopImmediatePropagation();if(h){h.classList.remove("flash");void h.offsetWidth;h.classList.add("flash")}},true);
 f.addEventListener("submit",e=>{if(filled())return;e.preventDefault();e.stopImmediatePropagation();dodge(-9999,-9999)},true);
 upd();setTimeout(()=>{lockedNow=null;upd()},1200);})();
/* contact: sends directly via FormSubmit; falls back to the email app if sending fails */
$("#form").onsubmit=async e=>{e.preventDefault();
  const form=e.currentTarget,btn=form.querySelector('button[type="submit"]'),note=form.querySelector(".form-note"),bn=lang==="bn";
  const name=$("#fn").value.trim(),email=$("#fe").value.trim(),msg=$("#fm").value.trim();
  if(btn.disabled)return;
  /* v9.2 anti-spam: honeypot, too-fast submit, 60s rate limit */
  const hp=$("#fh");if(hp&&hp.value){form.reset();note.textContent=bn?"ধন্যবাদ! আপনার মেসেজ পাঠানো হয়েছে ✓":"Thank you! Your message has been sent ✓";return}
  if(performance.now()<3000){note.textContent=bn?"একটু অপেক্ষা করে আবার চেষ্টা করুন।":"Please wait a moment and try again.";return}
  let last=0;try{last=+localStorage.getItem("ug_last_send")||0}catch{}
  const wait=Math.ceil((60000-(Date.now()-last))/1000);
  if(wait>0){note.textContent=bn?`আবার পাঠাতে ${wait.toLocaleString("bn-BD")} সেকেন্ড অপেক্ষা করুন।`:`Please wait ${wait}s before sending another message.`;return}
  btn.disabled=true;note.textContent=bn?"পাঠানো হচ্ছে…":"Sending…";
  try{
    const r=await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({name,email,message:msg,_subject:(bn?"ওয়েবসাইটের বার্তা — ":"Portfolio message from ")+name,_replyto:email,_template:"table",_captcha:"false"})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||String(d.success)!=="true")throw new Error(d.message||"send failed");
    try{localStorage.setItem("ug_last_send",String(Date.now()))}catch{}
    form.reset();note.textContent=bn?"ধন্যবাদ! আপনার মেসেজ পাঠানো হয়েছে ✓":"Thank you! Your message has been sent ✓";
  }catch(err){
    note.textContent=bn?"সরাসরি পাঠানো যায়নি, ইমেইল অ্যাপ খোলা হচ্ছে…":"Couldn't send directly, opening your email app…";
    const b=encodeURIComponent(`${msg}\n\n${bn?"প্রেরক: ":"From: "}${name} (${email})`);
    location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent((bn?"ওয়েবসাইটের বার্তা — ":"Portfolio message from ")+name)}&body=${b}`;
  }finally{btn.disabled=false}
};
$("#copyEmail").onclick=async()=>{try{await navigator.clipboard.writeText(CONFIG.email);$("#copyEmail").textContent=lang==="bn"?"কপি হয়েছে ✓":"Copied ✓"}catch(e){location.href=`mailto:${CONFIG.email}`}};

/* Section-link navigation intentionally removed; no scroll spy required. */

/* ---------- scroll: minimal rAF-throttled handler ---------- */
const prog=$("#prog"),navEl=$("#nav"),topBtn=$("#top"),pg=$("#pg");
let ticking=false,lastShow=false,lastSm=false,lastProgress=-1,footVis=false;
{const ft=document.querySelector("footer");if(ft)new IntersectionObserver(es=>{footVis=es[0].isIntersecting;if(!ticking){ticking=true;requestAnimationFrame(onScroll)}}).observe(ft)}
function onScroll(){
  ticking=false;
  const de=document.documentElement;
  const st=de.scrollTop||document.body.scrollTop;
  if(!window.__shC){window.__shC=1;const u=()=>{window.__sh=de.scrollHeight};u();if("ResizeObserver"in window)new ResizeObserver(u).observe(document.body);addEventListener("load",u)}
  const mx=Math.max(0,(window.__sh||de.scrollHeight)-de.clientHeight);
  const p=mx>0?Math.min(1,Math.max(0,st/mx)):0;
  if(prog&&Math.abs(p-lastProgress)>.001){lastProgress=p;prog.style.transform=`scaleX(${p})`}
  const sm=st>60;
  if(sm!==lastSm){lastSm=sm;if(navEl)navEl.classList.toggle("sm",sm)}
  const footerVisible=footVis;
  const show=footerVisible&&st>120;
  if(show!==lastShow){lastShow=show;if(topBtn)topBtn.classList.toggle("show",show)}
  if(show&&pg)pg.style.strokeDashoffset=144.5*(1-p);
}
addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
if(topBtn)topBtn.onclick=()=>scrollTo({top:0,behavior:"auto"});

/* ---------- pointer effects disabled in the performance build ----------
   Mouse-follow glow and per-card tilt caused extra layout/paint work.
   Static hover states remain available through CSS. */
/* ---------- PWA: update-aware registration + install affordance ---------- */
let deferredInstallPrompt=null;
const installBtn=$("#installApp");
addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstallPrompt=e;if(installBtn)installBtn.hidden=false});
if(installBtn)installBtn.onclick=async()=>{if(!deferredInstallPrompt)return;deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;installBtn.hidden=true};
addEventListener("appinstalled",()=>{if(installBtn)installBtn.hidden=true});
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js?v=4400",{updateViaCache:"none"}).then(reg=>reg.update()).catch(()=>{}));

/* ---------- Interactive journey and skills ---------- */
function activateCard(el,group){const active=!el.classList.contains("is-active");group.forEach(x=>{x.classList.remove("is-active");x.setAttribute(group[0].classList.contains("timeline-item")?"aria-expanded":"aria-pressed","false")});if(active){el.classList.add("is-active");el.setAttribute("aria-pressed","true")}}
const journeyCards=$$(".timeline-item"),skillCards=$$(".extra-card");
/* v9.0: journey cards open a details popup (handled in the journey-details block below) */

const skillModal=$("#skill-modal"),skillModalTitle=$("#skill-modal-title"),skillModalIcon=$("#skill-modal-icon"),skillModalCopy=$("#skill-modal-copy"),skillModalTags=$("#skill-modal-tags");
const skillModalKicker=skillModal.querySelector(".skill-modal-kicker");
const skillDetails={
 chemistry:{icon:"⚗",title:{en:"Chemistry",bn:"কেমিস্ট্রি"},body:{en:["I work as a Technical Chemist at Weixing Industrial (BD) Co., Ltd. (SAB), Cumilla EPZ.","My professional work is connected with industrial electroplating processes, routine bath analysis, monitoring chemical parameters and supporting consistent production quality.","I value careful measurement, documentation, safe laboratory practice and practical problem-solving."],bn:["আমি কুমিল্লা রপ্তানি প্রক্রিয়াকরণ অঞ্চলে ওয়েইশিং ইন্ডাস্ট্রিয়াল (বিডি) কোম্পানি লিমিটেডে কারিগরি রসায়নবিদ হিসেবে কাজ করি।","আমার পেশাগত কাজের সঙ্গে শিল্পকারখানার ধাতব প্রলেপ প্রক্রিয়া, নিয়মিত দ্রবণ বিশ্লেষণ, রাসায়নিক উপাদানের মাত্রা পর্যবেক্ষণ এবং উৎপাদনের মান বজায় রাখতে সহায়তা করা জড়িত।","সঠিক পরিমাপ, ডকুমেন্টেশন, নিরাপদ ল্যাবরেটরি অনুশীলন ও বাস্তবভিত্তিক সমস্যা সমাধানকে গুরুত্ব দিই।"]},tags:{en:["Technical Chemist","Electroplating","Bath Analysis","Quality Focus"],bn:["কারিগরি রসায়নবিদ","ধাতব প্রলেপ","দ্রবণ বিশ্লেষণ","মান নিয়ন্ত্রণ"]}},
 photography:{icon:"📷",title:{en:"Photography",bn:"ফটোগ্রাফি"},body:{en:["Photography is a personal hobby and a creative outlet for me — not a professional photography service.","I enjoy noticing natural light, colours, textures and everyday moments, then experimenting with framing and composition to tell a simple visual story.","I keep learning through practice and exploring different scenes with my camera."],bn:["আলোকচিত্র আমার ব্যক্তিগত শখ এবং সৃজনশীলতার একটি মাধ্যম—এটি আমার পেশাদার আলোকচিত্র সেবা নয়।","প্রাকৃতিক আলো, রং, বুনট ও দৈনন্দিন জীবনের ছোট ছোট মুহূর্ত খেয়াল করতে ভালোবাসি। ছবির বিন্যাসের মাধ্যমে সহজ একটি দৃশ্যকে গল্পের মতো তুলে ধরার চেষ্টা করি।","নিয়মিত অনুশীলন ও বিভিন্ন দৃশ্য ক্যামেরাবন্দি করার মাধ্যমে শিখে যাচ্ছি।"]},tags:{en:["Hobby Photography","Natural Light","Composition","Visual Storytelling"],bn:["শখের আলোকচিত্র","প্রাকৃতিক আলো","ছবির বিন্যাস","ছবিতে গল্প বলা"]}},
 web:{icon:"⌘",title:{en:"WordPress & the Web",bn:"ওয়ার্ডপ্রেস ও ওয়েব"},body:{en:["I am interested in WordPress and modern web experiences, especially clean layouts, responsive behaviour and practical features.","I enjoy learning by building and improving personal web projects, exploring how design, usability and performance work together.","This website is my personal space to experiment with these ideas."],bn:["ওয়ার্ডপ্রেস ও আধুনিক ওয়েব অভিজ্ঞতা নিয়ে আমার আগ্রহ রয়েছে—বিশেষ করে পরিচ্ছন্ন বিন্যাস, সব পর্দায় মানানসই নকশা ও ব্যবহারিক সুবিধা।","নিজের ওয়েবসাইট তৈরি ও উন্নত করার মাধ্যমে শিখতে ভালোবাসি; নকশা, ব্যবহারযোগ্যতা ও গতি কীভাবে একসঙ্গে কাজ করে তা অন্বেষণ করি।","এই ওয়েবসাইটটিই এসব বিষয় নিয়ে পরীক্ষা-নিরীক্ষা করার আমার ব্যক্তিগত জায়গা।"]},tags:{en:["WordPress","Responsive Design","Web UI","Personal Projects"],bn:["ওয়ার্ডপ্রেস","সব পর্দায় মানানসই নকশা","ওয়েবসাইটের দৃশ্যরূপ","ব্যক্তিগত কাজ"]}},
 writing:{icon:"✍",title:{en:"Content Writing",bn:"কনটেন্ট রাইটিং"},body:{en:["I have previous experience as a Content Writer at Nexton Digital.","I enjoy presenting information in a clear, structured and reader-friendly way, adapting the tone to the purpose and audience.","I am interested in useful digital content, thoughtful communication and continuously improving my writing."],bn:["আমি আগে নেক্সটন ডিজিটালে লেখক হিসেবে কাজ করেছি।","তথ্যকে সহজ, গোছানো ও পাঠকবান্ধবভাবে উপস্থাপন করতে ভালোবাসি। বিষয় ও পাঠকের প্রয়োজন অনুযায়ী লেখার ধরন মানিয়ে নেওয়ার চেষ্টা করি।","উপকারী ডিজিটাল কনটেন্ট, অর্থবহ যোগাযোগ এবং লেখার মান ধারাবাহিকভাবে উন্নত করার বিষয়ে আগ্রহী।"]},tags:{en:["Content Writing","Clear Communication","Digital Content","Editing"],bn:["লেখালেখি","স্পষ্ট যোগাযোগ","ডিজিটাল লেখা","সম্পাদনা"]}},
 ai:{icon:"✦",title:{en:"AI App & Web Development",bn:"এআই অ্যাপ ও ওয়েব ডেভেলপমেন্ট"},body:{en:["I am learning to build practical digital tools and web experiences with AI-assisted development workflows.","My interests include turning ideas into useful apps, improving websites, working with APIs and databases, and creating clear, responsive user interfaces.","I focus on learning step by step, with performance and usability in mind, and testing features before considering them complete."],bn:["এআই-সহায়ক ডেভেলপমেন্টের মাধ্যমে ব্যবহারিক ডিজিটাল টুল ও ওয়েব অভিজ্ঞতা তৈরি করা শিখছি।","আইডিয়াকে কার্যকর অ্যাপে রূপ দেওয়া, ওয়েবসাইট উন্নত করা, API ও ডেটাবেস নিয়ে কাজ করা এবং সহজ ও রেসপন্সিভ ইন্টারফেস তৈরির প্রতি আমার আগ্রহ রয়েছে।","ধাপে ধাপে শেখা, পারফরম্যান্স ও ব্যবহারযোগ্যতার দিকে নজর রাখা এবং ফিচার সম্পূর্ণ বলার আগে পরীক্ষা করাকে গুরুত্ব দিই।"]},tags:{en:["AI-Assisted Development","App Concepts","Web Development","APIs & Databases"],bn:["এআই-সহায়ক ডেভেলপমেন্ট","অ্যাপ আইডিয়া","ওয়েব ডেভেলপমেন্ট","এপিআই ও ডেটাবেস"]}},
 team_management:{icon:"◈",title:{en:"Team Management",bn:"টিম ম্যানেজমেন্ট"},body:{en:["I value clear role distribution, practical task planning and consistent communication when working with a team.","Good coordination means understanding responsibilities, following up on progress, sharing important updates and helping the team resolve day-to-day issues.","My approach is to keep work organized, support collaboration and maintain clear records so everyone can understand priorities."],bn:["দলের সঙ্গে কাজ করার সময় দায়িত্ব স্পষ্টভাবে বণ্টন, বাস্তবসম্মত কাজের পরিকল্পনা এবং নিয়মিত যোগাযোগকে গুরুত্ব দিই।","ভালো সমন্বয়ের মধ্যে রয়েছে দায়িত্ব বোঝা, কাজের অগ্রগতি অনুসরণ, গুরুত্বপূর্ণ তথ্য ভাগ করা এবং দৈনন্দিন সমস্যা সমাধানে সহযোগিতা করা।","কাজ গুছিয়ে রাখা, পারস্পরিক সহযোগিতা এবং স্পষ্ট রেকর্ড বজায় রাখার মাধ্যমে সবার কাছে অগ্রাধিকারগুলো পরিষ্কার রাখার চেষ্টা করি।"]},tags:{en:["Task Coordination","Team Communication","Planning","Follow-up"],bn:["কাজের সমন্বয়","দলীয় যোগাযোগ","পরিকল্পনা","অগ্রগতি অনুসরণ"]}}
};
let lastSkillTrigger=null;
function closeSkillModal(){skillModal.classList.remove("open");skillModal.setAttribute("aria-hidden","true");document.body.style.overflow="";skillCards.forEach(x=>x.setAttribute("aria-pressed","false"));appDetailCards.forEach(x=>x.setAttribute("aria-pressed","false"));skillModalKicker.textContent=lang==="bn"?"দক্ষতা ও আগ্রহ":"SKILLS & INTERESTS";if(lastSkillTrigger)lastSkillTrigger.focus()}
function openSkillModal(el){const skillKey=el.querySelector("h3")?.getAttribute("data-i");const key=skillKey==="skill_chem"?"chemistry":skillKey==="skill_photo"?"photography":skillKey==="skill_web"?"web":skillKey==="skill_ai"?"ai":skillKey==="skill_team"?"team_management":"writing";const d=skillDetails[key],L=lang==="bn"?"bn":"en";lastSkillTrigger=el;skillCards.forEach(x=>x.setAttribute("aria-pressed",String(x===el)));skillModalIcon.textContent=d.icon;skillModalTitle.textContent=d.title[L];skillModalCopy.innerHTML=d.body[L].map(t=>`<p>${t}</p>`).join("");skillModalTags.innerHTML=d.tags[L].map(t=>`<span>${t}</span>`).join("");skillModal.classList.add("open");skillModal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";skillModal.querySelector(".skill-modal-panel").focus()}
skillCards.forEach(el=>{el.addEventListener("click",()=>openSkillModal(el));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openSkillModal(el)}})});
skillModal.querySelectorAll("[data-skill-close]").forEach(el=>el.addEventListener("click",closeSkillModal));
/* v9.0: My Journey detail popups (reuse the skills modal shell) */
const journeyDetails={
 edu_msc:{icon:"🎓",tags:{en:["Master's Degree","Science","National University"],bn:["স্নাতকোত্তর","বিজ্ঞান","জাতীয় বিশ্ববিদ্যালয়"]},body:{en:["Master of Science (M.Sc.) completed under the National University of Bangladesh.","The programme deepened my scientific knowledge through advanced coursework, practical laboratory work and analytical study.","It built the strong technical foundation I now use every day in my professional work as a chemist."],bn:["জাতীয় বিশ্ববিদ্যালয়, বাংলাদেশের অধীনে বিজ্ঞান বিষয়ে স্নাতকোত্তর (এম.এসসি.) ডিগ্রি সম্পন্ন করেছি।","উচ্চতর পাঠ্যক্রম, ব্যবহারিক ল্যাবরেটরি কাজ ও বিশ্লেষণধর্মী পড়াশোনার মাধ্যমে বিজ্ঞানের জ্ঞান আরও গভীর হয়েছে।","এই পড়াশোনাই আজ রসায়নবিদ হিসেবে আমার পেশাগত কাজের মজবুত ভিত্তি।"]}},
 edu_bsc:{icon:"🎓",tags:{en:["Bachelor's Degree","Science","Laboratory Practice"],bn:["স্নাতক","বিজ্ঞান","ল্যাবরেটরি অনুশীলন"]},body:{en:["Bachelor of Science (B.Sc.) completed under the National University of Bangladesh.","These years introduced me to core scientific concepts, laboratory methods, careful measurement and accurate documentation.","It was the stage where my interest in chemistry turned into a clear career direction."],bn:["জাতীয় বিশ্ববিদ্যালয়, বাংলাদেশের অধীনে বিজ্ঞান বিষয়ে স্নাতক (বি.এসসি.) ডিগ্রি সম্পন্ন করেছি।","এই সময়ে বিজ্ঞানের মৌলিক ধারণা, ল্যাবরেটরির কাজের পদ্ধতি, নির্ভুল পরিমাপ ও সঠিকভাবে তথ্য সংরক্ষণ শিখেছি।","এখান থেকেই রসায়নের প্রতি আগ্রহ একটি স্পষ্ট পেশাগত লক্ষ্যে রূপ নেয়।"]}},
 edu_hsc:{icon:"🏫",tags:{en:["Higher Secondary","College Life","Science Foundation"],bn:["উচ্চ মাধ্যমিক","কলেজ জীবন","বিজ্ঞানের ভিত্তি"]},body:{en:["Higher Secondary Certificate (HSC) completed at Sonar Bangla University College.","College life helped me build discipline, stronger study habits and a solid base in science subjects.","It prepared me for university-level study and shaped many of my early goals."],bn:["সোনার বাংলা ইউনিভার্সিটি কলেজ থেকে উচ্চ মাধ্যমিক সনদ (এইচএসসি) অর্জন করেছি।","কলেজ জীবন আমাকে শৃঙ্খলা, ভালো পড়াশোনার অভ্যাস এবং বিজ্ঞান বিষয়ে শক্ত ভিত্তি গড়তে সাহায্য করেছে।","বিশ্ববিদ্যালয় পর্যায়ের পড়াশোনার প্রস্তুতি এবং শুরুর দিকের অনেক লক্ষ্য এখান থেকেই তৈরি।"]}},
 edu_ssc:{icon:"🏫",tags:{en:["Secondary School","Sonaimuri","School Memories"],bn:["মাধ্যমিক","সোনাইমুড়ী","স্কুলের স্মৃতি"]},body:{en:["Secondary School Certificate (SSC) completed at Sonaimuri Govt. Model High School, Sonaimuri, Noakhali.","My school years gave me my first foundation in learning, friendship, discipline and curiosity.","Many of my favourite memories and the values I carry today began here."],bn:["নোয়াখালীর সোনাইমুড়ী সরকারি মডেল উচ্চ বিদ্যালয় থেকে মাধ্যমিক স্কুল সনদ (এসএসসি) অর্জন করেছি।","স্কুলের দিনগুলো আমাকে শেখা, বন্ধুত্ব, শৃঙ্খলা ও কৌতূহলের প্রথম ভিত্তি দিয়েছে।","প্রিয় অনেক স্মৃতি আর আজকের মূল্যবোধগুলোর শুরু এখান থেকেই।"]}},
 job_chemist:{icon:"⚗",tags:{en:["Electroplating","Bath Analysis","Quality","Cumilla EPZ"],bn:["ইলেক্ট্রোপ্লেটিং","দ্রবণ বিশ্লেষণ","মান নিয়ন্ত্রণ","কুমিল্লা ইপিজেড"]},body:{en:["Currently working as a Technical Chemist at Weixing Industrial (BD) Co., Ltd. (SAB), Cumilla EPZ.","My work involves industrial electroplating processes, routine bath analysis and monitoring chemical parameters.","I support consistent production quality through careful testing, documentation and safe laboratory practice."],bn:["বর্তমানে কুমিল্লা ইপিজেডে ওয়েইশিং ইন্ডাস্ট্রিয়াল (বিডি) কোম্পানি লিমিটেডে (এসএবি) কারিগরি রসায়নবিদ হিসেবে কর্মরত আছি।","শিল্পকারখানার ইলেক্ট্রোপ্লেটিং প্রক্রিয়া, নিয়মিত দ্রবণ বিশ্লেষণ এবং রাসায়নিক মাত্রা পর্যবেক্ষণ আমার কাজের অংশ।","সতর্ক পরীক্ষা, সঠিক নথিভুক্তি ও নিরাপদ ল্যাবরেটরি অনুশীলনের মাধ্যমে উৎপাদনের মান ধরে রাখতে সহায়তা করি।"]}},
 job_bkash:{icon:"☎",tags:{en:["Customer Service","Communication","Problem Solving"],bn:["গ্রাহকসেবা","যোগাযোগ","সমস্যা সমাধান"]},body:{en:["Worked as a Customer Service Officer at bKash Limited, Bangladesh's leading mobile financial service.","I helped customers with account and transaction queries and guided them through services clearly and politely.","The role sharpened my communication, patience and quick problem-solving skills."],bn:["দেশের শীর্ষস্থানীয় মোবাইল আর্থিক সেবা প্রতিষ্ঠান বিকাশ লিমিটেডে গ্রাহকসেবা কর্মকর্তা হিসেবে কাজ করেছি।","গ্রাহকদের অ্যাকাউন্ট ও লেনদেন সংক্রান্ত প্রশ্নের সমাধান এবং বিভিন্ন সেবা সহজ ও বিনয়ের সঙ্গে বুঝিয়ে দিতাম।","এই দায়িত্ব আমার যোগাযোগ দক্ষতা, ধৈর্য ও দ্রুত সমস্যা সমাধানের ক্ষমতা বাড়িয়েছে।"]}},
 job_writer:{icon:"✍",tags:{en:["Content Writing","Research","Digital Content"],bn:["কনটেন্ট লেখা","গবেষণা","ডিজিটাল কনটেন্ট"]},body:{en:["Worked as a Content Writer at Nexton Digital.","I researched topics and wrote clear, structured and reader-friendly content for digital platforms.","It taught me to adapt tone to each audience and to present information simply."],bn:["নেক্সটন ডিজিটালে লেখক হিসেবে কাজ করেছি।","বিভিন্ন বিষয়ে তথ্য খুঁজে ডিজিটাল মাধ্যমের জন্য সহজ, গোছানো ও পাঠকবান্ধব লেখা তৈরি করতাম।","পাঠক অনুযায়ী লেখার ধরন বদলানো এবং তথ্য সহজভাবে উপস্থাপন করা এখান থেকেই শিখেছি।"]}},
 job_qc:{icon:"🔬",tags:{en:["Quality Control","Herbal Products","Lab Testing"],bn:["মান নিয়ন্ত্রণ","ভেষজ পণ্য","ল্যাব পরীক্ষা"]},body:{en:["Worked as a Quality Control Officer at Herbs & Health Laboratories (AYU).","I was involved in checking raw materials and products against quality standards and keeping accurate test records.","This was my first hands-on industry experience in laboratory quality work."],bn:["হার্বস অ্যান্ড হেলথ ল্যাবরেটরিজে (আয়ু) মান নিয়ন্ত্রণ কর্মকর্তা হিসেবে কাজ করেছি।","কাঁচামাল ও পণ্য নির্ধারিত মান অনুযায়ী আছে কি না তা পরীক্ষা এবং পরীক্ষার সঠিক রেকর্ড রাখা ছিল আমার দায়িত্ব।","ল্যাবরেটরিভিত্তিক মান নিয়ন্ত্রণে এটিই ছিল আমার প্রথম হাতে-কলমে শিল্প অভিজ্ঞতা।"]}}
};
let journeyOpen=false;
function openJourney(el){const h=el.querySelector("h4"),k=h&&h.getAttribute("data-i"),d=journeyDetails[k];if(!d)return;const L=lang==="bn"?"bn":"en";const sub=el.querySelector(".timeline-content p");lastSkillTrigger=el;journeyOpen=true;
 journeyCards.forEach(x=>x.setAttribute("aria-pressed",String(x===el)));
 skillModalKicker.textContent=L==="bn"?"আমার পথচলা":"MY JOURNEY";skillModalIcon.textContent=d.icon;skillModalTitle.textContent=h.textContent;
 skillModalCopy.innerHTML=(sub?`<p class="jd-org"><b>${sub.textContent}</b></p>`:"")+d.body[L].map(t=>`<p>${t}</p>`).join("");
 skillModalTags.innerHTML=d.tags[L].map(t=>`<span>${t}</span>`).join("");
 skillModal.classList.add("open","jd");skillModal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";skillModal.querySelector(".skill-modal-panel").focus()}
journeyCards.forEach(el=>{el.setAttribute("aria-haspopup","dialog");if(!el.querySelector(".jd-hint")){const hi=document.createElement("span");hi.className="jd-hint";hi.setAttribute("aria-hidden","true");hi.textContent="›";el.appendChild(hi)}if(getComputedStyle(el).position==="static")el.style.position="relative";el.addEventListener("click",()=>openJourney(el));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openJourney(el)}})});
new MutationObserver(()=>{if(!skillModal.classList.contains("open")&&journeyOpen){journeyOpen=false;skillModal.classList.remove("jd");journeyCards.forEach(x=>x.setAttribute("aria-pressed","false"))}}).observe(skillModal,{attributes:true,attributeFilter:["class"]});

addEventListener("keydown",e=>{if(e.key==="Escape"&&skillModal.classList.contains("open"))closeSkillModal()});

/* ---------- app showcase detail popups ---------- */
const appDetailCards=$$("[data-app-detail]");
const appDetails={
 waqt:{
  icon:"✦",title:{en:"WAQT",bn:"ওয়াক্ত"},
  body:{en:[
   "WAQT is an Android Islamic daily companion created to help Muslims organise the five daily prayers and stay aware of each prayer window.",
   "Prayer-time experience: view the daily schedule for Fajr, Dhuhr, Asr, Maghrib and Isha, with a clear emphasis on the current and upcoming prayer. Location-based setup can use device location or a selected district, with calculation preferences such as the Karachi method and Hanafi Asr where configured.",
   "Reminders and alarms: the project includes prayer alerts and configurable reminders before a prayer period ends, including 40-, 20- and 5-minute options. Notification controls let users manage reminder behaviour and sound.",
   "Everyday usability: a focused Home, Settings and About structure, theme controls and reduced-motion considerations keep the experience straightforward. Ramadan Sehri and Iftar timing support is also part of the app's intended daily companion experience.",
   "The goal is simple: make prayer timings easier to follow, encourage consistency and provide useful reminders without turning the app into a cluttered dashboard.",
   "<a href="https://github.com/MahmudUday/WAQT/releases/download/v2.0.0/WAQT-v2.0.0-release.apk" target="_blank" rel="noopener noreferrer">Download WAQT v2.0.0 APK ↗</a>"
  ],bn:[
   "ওয়াক্ত একটি অ্যান্ড্রয়েড ইসলামিক ডেইলি কম্প্যানিয়ন, যার উদ্দেশ্য মুসলিমদের পাঁচ ওয়াক্ত নামাজের সময়সূচি গুছিয়ে রাখতে এবং প্রতিটি ওয়াক্ত সম্পর্কে সচেতন থাকতে সহায়তা করা।",
   "নামাজের সময়সূচি: ফজর, যোহর, আসর, মাগরিব ও এশার দৈনিক সময় দেখা যায়; বর্তমান ও পরবর্তী ওয়াক্তকে গুরুত্ব দিয়ে দেখানোর পরিকল্পনা রয়েছে। লোকেশন হিসেবে ডিভাইসের অবস্থান বা নির্বাচিত জেলা ব্যবহার করা যায়। কনফিগারেশন অনুযায়ী Karachi calculation method ও Hanafi Asr সমর্থন রয়েছে।",
   "রিমাইন্ডার ও অ্যালার্ম: নামাজের নোটিফিকেশন এবং ওয়াক্ত শেষ হওয়ার আগে ৪০, ২০ ও ৫ মিনিটের কনফিগারযোগ্য রিমাইন্ডার অন্তর্ভুক্ত রয়েছে। নোটিফিকেশন ও সাউন্ডের নিয়ন্ত্রণও রাখা হয়েছে।",
   "দৈনন্দিন ব্যবহার: সহজ Home, Settings ও About বিভাগ, থিম নিয়ন্ত্রণ এবং Reduce Motion বিবেচনায় রেখে ইন্টারফেস সাজানো হয়েছে। রমজানের সেহরি ও ইফতারের সময়ও এই দৈনন্দিন সহায়ক অভিজ্ঞতার অংশ।",
   "মূল লক্ষ্য হলো—নামাজের সময় সহজে অনুসরণ করা, নিয়মিততা বাড়ানো এবং অপ্রয়োজনীয় জটিলতা ছাড়াই দরকারি রিমাইন্ডার দেওয়া।",
   "<a href="https://github.com/MahmudUday/WAQT/releases/download/v2.0.0/WAQT-v2.0.0-release.apk" target="_blank" rel="noopener noreferrer">WAQT v2.0.0 APK ডাউনলোড ↗</a>"
  ]},
  tags:{en:["Five Daily Prayers","Prayer Alerts","Location Based","Hanafi Asr","Sehri & Iftar"],bn:["পাঁচ ওয়াক্ত নামাজ","নামাজের অ্যালার্ট","লোকেশনভিত্তিক","হানাফি আসর","সেহরি ও ইফতার"]}
 },
 orion:{
  icon:"▤",title:{en:"ORION FILES",bn:"ORION FILES"},
  body:{en:[
   "ORION FILES is a bilingual Android file-management project designed around privacy, offline access and practical control over files stored on a device. It is intended to work without an account or a permanent internet connection.",
   "File management vision: browse folders and storage locations, search files, switch between grid and list views, sort items, select multiple files, and organise content with create-folder, copy, move, rename and delete actions.",
   "Useful tools in the project scope include storage analysis, duplicate-file discovery, ZIP handling, PDF and media utilities, and QR-related tools. Availability of individual tools depends on the current app build.",
   "Privacy-first direction: the planned Secure Vault is intended to protect selected files behind a PIN or biometric check, with encrypted local storage. Android storage access is requested only when a feature needs it.",
   "ORION FILES is being developed as a personal on-device utility: Bangla and English support, no account requirement and an offline-first approach. Some advanced file operations and Secure Vault elements are still under development, so this popup describes the project scope rather than promising every tool is already available.",
   "<a href="https://github.com/MahmudUday/File-manager/releases/download/v1.0.0/app-release.apk" target="_blank" rel="noopener noreferrer">Download ORION FILES v1.0.0 APK ↗</a>"
  ],bn:[
   "ORION FILES একটি বাংলা ও English সমর্থিত অ্যান্ড্রয়েড ফাইল ম্যানেজমেন্ট প্রজেক্ট। এর মূল লক্ষ্য হলো গোপনীয়তা, অফলাইন ব্যবহার এবং ফোনে থাকা ফাইলের ওপর ব্যবহারকারীর বাস্তব নিয়ন্ত্রণ নিশ্চিত করা। এটি কোনো অ্যাকাউন্ট বা স্থায়ী ইন্টারনেট সংযোগ ছাড়াই কাজ করার উদ্দেশ্যে তৈরি।",
   "ফাইল ব্যবস্থাপনা: ফোল্ডার ও স্টোরেজ ব্রাউজ, ফাইল সার্চ, Grid ও List ভিউ, Sort, একাধিক ফাইল নির্বাচন এবং নতুন ফোল্ডার তৈরি, Copy, Move, Rename ও Delete করার সুবিধা এই প্রজেক্টের পরিকল্পনায় রয়েছে।",
   "অতিরিক্ত টুলের পরিকল্পনায় রয়েছে Storage Analysis, Duplicate File Finder, ZIP ব্যবস্থাপনা, PDF ও Media utility এবং QR-সম্পর্কিত টুল। কোন টুল ব্যবহার করা যাবে তা বর্তমান অ্যাপ বিল্ডের ওপর নির্ভর করবে।",
   "গোপনীয়তা: Secure Vault-এ নির্বাচিত ফাইল PIN বা Biometric যাচাইয়ের মাধ্যমে সুরক্ষিত রাখার পরিকল্পনা রয়েছে; লোকাল এনক্রিপশনও এর নকশার অংশ। কোনো ফিচারের প্রয়োজন হলেই Android storage permission চাওয়া হবে।",
   "ORION FILES-কে ব্যক্তিগত অন-ডিভাইস ইউটিলিটি হিসেবে তৈরি করা হচ্ছে—বাংলা ও English, অ্যাকাউন্টবিহীন ব্যবহার এবং Offline-first পদ্ধতিসহ। কিছু উন্নত ফাইল অপারেশন ও Secure Vault এখনো development পর্যায়ে; তাই এখানে প্রজেক্টের পরিধি তুলে ধরা হয়েছে, সব ফিচার বর্তমান বিল্ডে আছে এমন দাবি করা হচ্ছে না।",
   "<a href="https://github.com/MahmudUday/File-manager/releases/download/v1.0.0/app-release.apk" target="_blank" rel="noopener noreferrer">ORION FILES v1.0.0 APK ডাউনলোড ↗</a>"
  ]},
  tags:{en:["Android File Manager","Offline First","Bangla + English","Secure Vault Roadmap","No Account"],bn:["অ্যান্ড্রয়েড ফাইল ম্যানেজার","অফলাইন ফার্স্ট","বাংলা + English","সিকিউর ভল্ট পরিকল্পনা","অ্যাকাউন্ট লাগবে না"]}
 },
 aiocalendar:{
  icon:"▦",title:{en:"AIO CALENDAR",bn:"AIO CALENDAR"},
  body:{en:[
   "AIO CALENDAR is a bilingual Android calendar designed to bring everyday date information into one clear, easy-to-use place. It supports English (Gregorian), Bangla and Hijri calendar views, along with a dedicated Ramadan view.",
   "Cross-calendar dates: each calendar view can show the corresponding date from the other calendars, making it easier to understand English, Bangla and Hijri dates without switching back and forth. Hijri month names are displayed in English or Bangla script for easier reading.",
   "Bangladesh-focused planning: the app includes Bangladesh public holidays and a Ramadan timetable for Cumilla, helping users keep important dates and seasonal schedules close at hand.",
   "Personal organisation: users can save personal events and set reminders. These entries are stored locally on the device, with offline-friendly access and no account or cloud database requirement.",
   "Comfort and maintenance: separate Dark and Light appearance modes, a Saturday week start default and an in-app update flow help keep the calendar comfortable to use and straightforward to update.",
   "<a href=\"https://github.com/MahmudUday/aio-calendar\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub repository ↗</a> &nbsp;·&nbsp; <a href=\"https://github.com/MahmudUday/aio-calendar/releases/tag/v1.9.0\" target=\"_blank\" rel=\"noopener noreferrer\">Version 1.9.0 release ↗</a> &nbsp;·&nbsp; <a href=\"https://github.com/MahmudUday/aio-calendar/releases/download/v1.9.0/AIO-CALENDAR-v1.9.0.apk\" target=\"_blank\" rel=\"noopener noreferrer\">Download APK ↗</a>"
  ],bn:[
   "AIO CALENDAR বাংলা ও English সমর্থিত একটি অ্যান্ড্রয়েড ক্যালেন্ডার অ্যাপ। দৈনন্দিন তারিখ ও গুরুত্বপূর্ণ দিনগুলো সহজে দেখার জন্য এতে ইংরেজি (Gregorian), বাংলা ও হিজরি ক্যালেন্ডারের পাশাপাশি আলাদা Ramadan view রয়েছে।",
   "একসঙ্গে একাধিক তারিখ: প্রতিটি ক্যালেন্ডারে অন্য ক্যালেন্ডারগুলোর সমসাময়িক তারিখ দেখা যায়। ফলে ইংরেজি, বাংলা ও হিজরি তারিখ মিলিয়ে নিতে বারবার ক্যালেন্ডার পরিবর্তন করতে হয় না। হিজরি মাসের নাম English অথবা বাংলা হরফে দেখানো হয়।",
   "বাংলাদেশকেন্দ্রিক পরিকল্পনা: বাংলাদেশের সরকারি ছুটি এবং কুমিল্লার রমজান সময়সূচি অ্যাপে রয়েছে, যাতে গুরুত্বপূর্ণ দিন ও মৌসুমি সময়সূচি সহজে দেখা যায়।",
   "নিজস্ব ইভেন্ট: ব্যক্তিগত ইভেন্ট সংরক্ষণ ও রিমাইন্ডার সেট করা যায়। তথ্য ফোনেই লোকালি সংরক্ষিত থাকে; অফলাইনেও ব্যবহার করা যায় এবং অ্যাকাউন্ট বা ক্লাউড ডেটাবেসের প্রয়োজন নেই।",
   "ব্যবহারের সুবিধা: আলাদা Dark ও Light mode, সপ্তাহের প্রথম দিন শনিবার এবং অ্যাপের ভেতর থেকেই update করার ব্যবস্থা রাখা হয়েছে।",
   "<a href=\"https://github.com/MahmudUday/aio-calendar\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Repository ↗</a> &nbsp;·&nbsp; <a href=\"https://github.com/MahmudUday/aio-calendar/releases/tag/v1.9.0\" target=\"_blank\" rel=\"noopener noreferrer\">Version 1.9.0 Release ↗</a> &nbsp;·&nbsp; <a href=\"https://github.com/MahmudUday/aio-calendar/releases/download/v1.9.0/AIO-CALENDAR-v1.9.0.apk\" target=\"_blank\" rel=\"noopener noreferrer\">APK ডাউনলোড ↗</a>"
  ]},
  tags:{en:["Gregorian + Bangla + Hijri","Ramadan & Holidays","Local Events & Reminders","Offline Friendly","Dark / Light Mode","v1.9.0"],bn:["ইংরেজি + বাংলা + হিজরি","রমজান ও সরকারি ছুটি","নিজস্ব ইভেন্ট ও রিমাইন্ডার","অফলাইন ব্যবহার","ডার্ক / লাইট মোড","v1.9.0"]}
 },
 motopedia:{
  icon:"⌁",title:{en:"MOTOPEDIA BD",bn:"MOTOPEDIA BD"},
  body:{en:[
   "MOTOPEDIA BD is a Bangladesh-focused motorcycle information platform. Its purpose is to make researching bikes easier by bringing model information, specifications and local-market context into one organised Android experience.",
   "Bangladesh-first catalogue: the project is intended to cover older, currently available and upcoming motorcycles relevant to Bangladesh, with room for official-market models and individually imported or grey-market entries where reliable information is available.",
   "Research and discovery: the app's data structure is built around brands, models and variants, with supporting images, specification details, Bangladesh price information and price-history records. Search, filters and model pages help users narrow down the bikes they want to explore.",
   "Beyond specifications, the wider product plan includes model comparison, favourites, a budget finder, maintenance and ownership guides, a motorcycle encyclopedia, showroom information, news and notifications. Price information is intended to show its verification date and source context rather than presenting an unqualified number.",
   "MOTOPEDIA BD is designed for Bangla and English, works as an online-first service and does not require a user account for browsing. Catalogue coverage and individual tools will continue to depend on verified data and the features available in each release.",
   "<a href="https://github.com/MahmudUday/MotopediaBD/releases/download/v1.0.35/MOTOPEDIA-BD-v1.0.35-release.apk" target="_blank" rel="noopener noreferrer">Download MOTOPEDIA BD v1.0.35 APK ↗</a>"
  ],bn:[
   "MOTOPEDIA BD বাংলাদেশের মোটরসাইকেল বাজারকেন্দ্রিক একটি তথ্যভিত্তিক প্ল্যাটফর্ম। এর উদ্দেশ্য হলো মডেল, স্পেসিফিকেশন ও দেশের বাজার-সম্পর্কিত তথ্যকে একটি গোছানো অ্যান্ড্রয়েড অভিজ্ঞতায় এনে বাইক সম্পর্কে গবেষণা সহজ করা।",
   "বাংলাদেশকেন্দ্রিক ক্যাটালগ: বাংলাদেশে প্রাসঙ্গিক পুরোনো, বর্তমানে বাজারে থাকা এবং আসন্ন মোটরসাইকেল অন্তর্ভুক্ত করার লক্ষ্য রয়েছে। নির্ভরযোগ্য তথ্য পাওয়া গেলে অফিসিয়াল বাজারের মডেলের পাশাপাশি ব্যক্তিগতভাবে আমদানি করা বা গ্রে-মার্কেটের বাইকও তালিকাভুক্ত করা যাবে।",
   "তথ্য খোঁজা ও তুলনা: ডেটা কাঠামোতে Brand, Model ও Variant-এর পাশাপাশি ছবি, স্পেসিফিকেশন, বাংলাদেশের বাজারদর এবং মূল্য-ইতিহাসের তথ্য রাখা হয়েছে। Search, Filter ও Model Page ব্যবহার করে পছন্দের বাইক খুঁজে দেখা সহজ হবে।",
   "স্পেসিফিকেশনের বাইরেও পরিকল্পনায় রয়েছে Model Comparison, Favourite, Budget Finder, Maintenance ও Ownership Guide, Motorcycle Encyclopedia, Showroom তথ্য, News এবং Notification। দামের সঙ্গে যাচাইয়ের তারিখ ও তথ্যের উৎস দেখানোর লক্ষ্য রয়েছে—যাতে যাচাইহীন একটি সংখ্যাকে চূড়ান্ত দাম হিসেবে মনে না হয়।",
   "MOTOPEDIA BD বাংলা ও English সমর্থিত, Online-first এবং সাধারণ তথ্য ব্রাউজ করতে অ্যাকাউন্টের প্রয়োজন হয় না। ক্যাটালগের পরিধি ও আলাদা ফিচারের প্রাপ্যতা যাচাইকৃত ডেটা এবং প্রতিটি রিলিজে থাকা সুবিধার ওপর নির্ভর করবে।",
   "<a href="https://github.com/MahmudUday/MotopediaBD/releases/download/v1.0.35/MOTOPEDIA-BD-v1.0.35-release.apk" target="_blank" rel="noopener noreferrer">MOTOPEDIA BD v1.0.35 APK ডাউনলোড ↗</a>"
  ]},
  tags:{en:["Bangladesh Bike Database","Models & Variants","Local Price Context","Compare & Discover","Bangla + English"],bn:["বাংলাদেশি বাইক ডেটাবেস","মডেল ও ভ্যারিয়েন্ট","স্থানীয় বাজারদর","তুলনা ও অনুসন্ধান","বাংলা + English"]}
 }
};
function openAppDetail(el){
 const d=appDetails[el.dataset.appDetail];if(!d)return;
 const L=lang==="bn"?"bn":"en";lastSkillTrigger=el;
 skillCards.forEach(x=>x.setAttribute("aria-pressed","false"));
 appDetailCards.forEach(x=>x.setAttribute("aria-pressed",String(x===el)));
 skillModalKicker.textContent=L==="bn"?"অ্যাপ পরিচিতি":"APP OVERVIEW";
 skillModalIcon.textContent=d.icon;skillModalTitle.textContent=d.title[L];
 skillModalCopy.innerHTML=d.body[L].map(t=>`<p>${t}</p>`).join("");
 skillModalTags.innerHTML=d.tags[L].map(t=>`<span>${t}</span>`).join("");
 skillModal.classList.add("open");skillModal.setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";skillModal.querySelector(".skill-modal-panel").focus();
}
appDetailCards.forEach(el=>{
 el.addEventListener("click",()=>openAppDetail(el));
 el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openAppDetail(el)}});
});


/* ---------- low-end detection: keep glass look, skip blur ---------- */
(()=>{const m=navigator.deviceMemory,c=navigator.hardwareConcurrency;
  if((m&&m<=4)||(c&&c<=4)||matchMedia("(prefers-reduced-motion:reduce)").matches)document.documentElement.classList.add("lite")})();

/* ---------- rotating role word ---------- */
/* Role ticker rotation disabled in performance build to reduce perpetual motion. */

/* ---------- visitor counter: one canonical source + 30-minute visitor sessions ---------- */
(()=>{
  const num=$("#vcount");
  const LAST="orion_last_counted_at_v3"/* kept: browsers already counted are not counted again */,CACHE="orion_vcount";
  const ENDPOINT="https://abacus.jasoncameron.dev";
  const NS="mahmududay-orion-graphy",KEY="visitors";
  const request=async action=>{
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6000);
    try{
      const response=await fetch(`${ENDPOINT}/${action}/${NS}/${KEY}`,{signal:controller.signal,cache:"no-store",credentials:"omit"});
      if(!response.ok)throw new Error(`Counter HTTP ${response.status}`);
      const data=await response.json(),value=Number(data.value);
      if(!Number.isSafeInteger(value)||value<0)throw new Error("Invalid counter response");
      return value;
    }finally{clearTimeout(timer)}
  };
  const show=value=>{
    num.textContent=value.toLocaleString(lang==="bn"?"bn-BD":"en-US");
    num.removeAttribute("aria-busy");
    store.set(CACHE,String(value));
  };
  const cached=Number(store.get(CACHE));
  if(Number.isSafeInteger(cached)&&cached>0){num.textContent=cached.toLocaleString(lang==="bn"?"bn-BD":"en-US");num.title=lang==="bn"?"সর্বশেষ সংরক্ষিত মোট সংখ্যা; হালনাগাদ হচ্ছে…":"Last recorded total; refreshing…"}
  num.setAttribute("aria-busy","true");
  (async()=>{
    const now=Date.now(),last=Number(store.get(LAST));
    /* v4.8: count each real browser once (unique visitor); skip bots, headless, prefetch & local previews */
    const ua=navigator.userAgent||"";
    const isBot=navigator.webdriver||/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|whatsapp|telegram|discord|curl|wget/i.test(ua)||document.visibilityState==="prerender"||!/vercel\.app$|^itsuday\./i.test(location.hostname);
    const isNewSession=!isBot&&!(Number.isFinite(last)&&last>0);
    const action=isNewSession?"hit":"get";
    try{
      const value=await request(action);
      if(isNewSession)store.set(LAST,String(now));
      show(value);
      num.title=lang==="bn"?"মোট ইউনিক দর্শক (প্রতি ব্রাউজার একবার গণনা, বট বাদ)":"Total unique visitors (each browser counted once, bots excluded)";
    }catch(error){
      num.removeAttribute("aria-busy");
      if(!(Number.isSafeInteger(cached)&&cached>0))num.textContent="—";
      num.title=lang==="bn"?"এই মুহূর্তে দর্শকসংখ্যা পাওয়া যাচ্ছে না":"Live visitor count is temporarily unavailable";
    }
  })();
})();

/* ---------- init ---------- */
$("#yr").textContent=new Date().getFullYear();
(()=>{const im=$(".avatar img"),av=$(".avatar");if(!im)return;
  const fit=()=>{if(!im.naturalWidth)return;const r=Math.min(1.25,Math.max(.62,im.naturalWidth/im.naturalHeight));av.style.aspectRatio=r.toFixed(3)};
  if(im.complete)fit();else im.addEventListener("load",fit)})();
applyTheme();applyLang();
loadPhotos().then(()=>{buildFilters();buildGrid()});
$$("h2").forEach(e=>e.classList.add("fx-l"));
$$(".sub").forEach(e=>e.classList.add("fx-l"));
$(".about-grid>.rv")?.classList.add("fx-l");
$(".about-txt")?.classList.add("fx-r");
$(".contact")?.classList.add("fx-z");
$(".identity-ribbon")?.classList.add("rv","fx-z");
$$(".rv").filter(e=>!e.closest("#home")).forEach((e,i)=>{
  if(!e.classList.contains("fx-l")&&!e.classList.contains("fx-r")&&!e.classList.contains("fx-z")&&!e.classList.contains("fx-d"))e.classList.add(i%2===0?"fx-l":"fx-r");
  io.observe(e);
});

/* ---------- V3.10.9: dashboard removed by request ---------- */

/* ---------- V3.10.8: persistent website preferences ---------- */
(()=>{
 const panel=$("#orion-settings"),open=$("#preferences-open"),langSel=$("#pref-language"),themeSel=$("#pref-theme"),motionSel=$("#pref-motion"),reduce=$("#pref-reduced-motion"),auto=$("#pref-autoplay");
 const keys={motion:"orion_pref_motion_v1",reduce:"orion_pref_reduce_v1",autoplay:"orion_pref_autoplay_v1"};
 const getBool=k=>store.get(k)==="1";
 function applyMotion(){document.documentElement.classList.toggle("motion-low",motionSel.value==="low");document.documentElement.classList.toggle("motion-off",motionSel.value==="off");document.documentElement.classList.toggle("reduce-motion",reduce.checked||matchMedia("(prefers-reduced-motion: reduce)").matches);store.set(keys.motion,motionSel.value);store.set(keys.reduce,reduce.checked?"1":"0")}
 motionSel.value=store.get(keys.motion)||"normal";reduce.checked=getBool(keys.reduce);auto.checked=getBool(keys.autoplay);applyMotion();
 function sync(){langSel.value=lang;themeSel.value=theme}
 function close(){panel.classList.remove("open");panel.setAttribute("aria-hidden","true");document.body.style.overflow="";open.focus()}
 open.addEventListener("click",()=>{sync();panel.classList.add("open");panel.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";panel.querySelector(".orion-settings-panel").focus()});
 panel.querySelectorAll("[data-settings-close]").forEach(el=>el.addEventListener("click",close));
 langSel.addEventListener("change",()=>{lang=langSel.value;store.set("lang",lang);applyLang()});themeSel.addEventListener("change",()=>{theme=themeSel.value;store.set("theme",theme);applyTheme()});motionSel.addEventListener("change",applyMotion);reduce.addEventListener("change",applyMotion);auto.addEventListener("change",()=>store.set(keys.autoplay,auto.checked?"1":"0"));
 $("#pref-reset").addEventListener("click",()=>{lang="en";theme="dark";motionSel.value="normal";reduce.checked=false;auto.checked=false;["lang","theme",keys.motion,keys.reduce,keys.autoplay].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});store.set("lang","en");store.set("theme","dark");applyLang();applyTheme();applyMotion();store.set(keys.autoplay,"0");sync()});
 const oldLang=applyLang;applyLang=function(){oldLang();if(panel)langSel.value=lang};const oldTheme=applyTheme;applyTheme=function(){oldTheme();if(panel)themeSel.value=theme};
 addEventListener("keydown",e=>{if(e.key==="Escape"&&panel.classList.contains("open"))close()});
})();

/* ---------- v4.9: extra preferences ---------- */
(()=>{
 const R=document.documentElement,ts=$("#pref-textsize"),ck=$("#pref-clock"),si=$("#pref-skipintro"),nh=$("#pref-nohover"),hv=$("#pref-hidevisits");if(!ts)return;
 const K={ts:"orion_pref_textsize_v1",ck:"orion_pref_clock_v1",si:"orion_pref_skipintro_v1",nh:"orion_pref_nohover_v1",hv:"orion_pref_hidevisits_v1"};
 const apply=()=>{R.classList.toggle("fs-s",ts.value==="s");R.classList.toggle("fs-l",ts.value==="l");R.classList.toggle("no-hover-fx",nh.checked);R.classList.toggle("hide-visits",hv.checked)};
 ts.value=store.get(K.ts)||"m";ck.value=store.get(K.ck)||"12";si.checked=store.get(K.si)==="1";nh.checked=store.get(K.nh)==="1";hv.checked=store.get(K.hv)==="1";apply();
 ts.addEventListener("change",()=>{store.set(K.ts,ts.value);apply()});
 ck.addEventListener("change",()=>{store.set(K.ck,ck.value);try{tickClock()}catch(e){}});
 si.addEventListener("change",()=>store.set(K.si,si.checked?"1":"0"));
 nh.addEventListener("change",()=>{store.set(K.nh,nh.checked?"1":"0");apply()});
 hv.addEventListener("change",()=>{store.set(K.hv,hv.checked?"1":"0");apply()});
 $("#pref-reset")?.addEventListener("click",()=>{ts.value="m";ck.value="12";si.checked=nh.checked=hv.checked=false;Object.values(K).forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});apply();try{tickClock()}catch(e){}});
 if(si.checked&&typeof enterWebsite==="function")setTimeout(enterWebsite,0);
})();

/* ---------- V3.10.8: Gallery favourites, EXIF reader and optional slideshow ---------- */
(()=>{
 const FAVKEY="orion_gallery_favorites_v1",favorites=new Set((()=>{try{return JSON.parse(store.get(FAVKEY)||"[]")}catch(e){return []}})());
 const favBtn=$("#lbFavorite"),exifBtn=$("#lbExif"),exifPanel=$("#lbExifPanel"),slideBtn=$("#lbSlideshow");
 let favFilter=$("#favorites-filter"),favCount=$("#favorites-count");
 if(!favFilter){favFilter=document.createElement("button");favFilter.id="favorites-filter";favFilter.type="button";favFilter.className="fbtn";favCount=document.createElement("span");favCount.id="favorites-count";favFilter.append(favCount)}
 let showFavorites=false,slideTimer=null,exifCache=new Map();
 const persist=()=>store.set(FAVKEY,JSON.stringify([...favorites]));
 const updateFavCount=()=>{favCount.textContent=String(favorites.size);favFilter.classList.toggle("active",showFavorites);favFilter.hidden=!showFavorites&&favorites.size===0};
 const isFav=()=>{const p=CONFIG.photos[visible[idx]];return !!p&&favorites.has(p.src)};
 const updateFavButton=()=>{const yes=isFav();favBtn.classList.toggle("is-favorite",yes);favBtn.textContent=yes?"★":"☆";favBtn.title=yes?(lang==="bn"?"পছন্দের তালিকা থেকে সরাও":"Remove from favorites"):(lang==="bn"?"পছন্দের তালিকায় যোগ করো":"Add to favorites");favBtn.setAttribute("aria-label",favBtn.title)};
 const originalBuildFilters=buildFilters;buildFilters=function(){showFavorites=cur==="favorites";originalBuildFilters();if(favFilter){$("#filters").append(favFilter);favFilter.textContent=(lang==="bn"?"☆ পছন্দের ছবি ":"☆ Favorites ");favFilter.append(favCount);favFilter.onclick=()=>{showFavorites=!showFavorites;cur=showFavorites?"favorites":"all";buildFilters();filter(false);updateFavCount()};favFilter.classList.toggle("active",showFavorites);favFilter.hidden=!showFavorites&&favorites.size===0}};
 const originalFilter=filter;filter=function(anim){if(cur==="favorites"){const items=$$(".item");visible=[];items.forEach(el=>{const i=+el.dataset.index,match=favorites.has(CONFIG.photos[i]?.src);el.classList.toggle("hide",!match);if(match)visible.push(i)});$("#moreWrap").classList.add("hide");return}originalFilter(anim)};
 const originalShowLb=showLb;showLb=function(){originalShowLb();updateFavButton();exifPanel.hidden=true;exifPanel.innerHTML=""};
 favBtn.addEventListener("click",()=>{const p=CONFIG.photos[visible[idx]];if(!p)return;if(favorites.has(p.src))favorites.delete(p.src);else favorites.add(p.src);persist();updateFavCount();updateFavButton();if(cur==="favorites"&&!favorites.has(p.src)){filter(false);if(visible.length)idx=Math.min(idx,visible.length-1);if(visible.length)showLb();else closeLb()}});
 favFilter.addEventListener("click",()=>{});updateFavCount();
 function decodeRational(view,off){const n=view.getUint32(off,true),d=view.getUint32(off+4,true);return d?n/d:null}
 function parseExif(buffer){
   const v=new DataView(buffer);if(v.byteLength<4||v.getUint16(0)!==0xffd8)return null;let off=2,tags={};
   while(off+4<v.byteLength){if(v.getUint8(off)!==0xff)break;const marker=v.getUint8(off+1),len=v.getUint16(off+2);if(len<2||off+2+len>v.byteLength)break;
     if(marker===0xe1&&len>10&&v.getUint32(off+4)===0x45786966){const t=off+10,order=v.getUint16(t);const little=order===0x4949;if(!little&&order!==0x4d4d)return null;const u16=o=>v.getUint16(o,little),u32=o=>v.getUint32(o,little);if(u16(t+2)!==42)return null;const base=t+u32(t+4);const readIfd=(at)=>{const count=u16(at);for(let j=0;j<count;j++){const e=at+2+j*12,tag=u16(e),type=u16(e+2),n=u32(e+4),val=u32(e+8);let data=e+8;if(n>1||type===2)data=base+val;let value=null;if(type===2){let str="";for(let k=0;k<n&&data+k<v.byteLength;k++){const c=v.getUint8(data+k);if(!c)break;str+=String.fromCharCode(c)}value=str.trim()}else if(type===3)value=u16(data);else if(type===4)value=u32(data);else if(type===5)value=decodeRational(v,data);if(value!==null)tags[tag]=value;}}
       readIfd(base);const exifPtr=tags[0x8769];if(exifPtr){const before={...tags};readIfd(base+exifPtr);tags._ifd0=before}return tags;}
     off+=2+len;
   }return null;
 }
 function fmtExposure(v){if(!v)return null;return v<1?`1/${Math.round(1/v)}s`:`${Number(v.toFixed(2))}s`}
 async function loadExif(){const p=CONFIG.photos[visible[idx]];if(!p)return;exifPanel.hidden=false;exifPanel.textContent=lang==="bn"?"ছবির তথ্য দেখা হচ্ছে…":"Reading photo details…";
   try{let d=exifCache.get(p.src);if(!d){const response=await fetch(p.src,{cache:"force-cache"});if(!response.ok)throw new Error("Image unavailable");const buf=await response.arrayBuffer();d=parseExif(buf);exifCache.set(p.src,d)}
     if(!d){exifPanel.textContent=lang==="bn"?"এই ছবিতে সংরক্ষিত তথ্য পাওয়া যায়নি।":"No readable EXIF data found in this image.";return}
     const rows=[];const add=(label,value)=>{if(value!==undefined&&value!==null&&value!=="")rows.push(`<div><b>${label}</b> ${String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]))}</div>`)};
     const i=d._ifd0||d,labels=lang==="bn"?{Camera:"ক্যামেরা",Date:"তারিখ",Exposure:"এক্সপোজার",Aperture:"অ্যাপারচার",ISO:"আইএসও","Focal length":"ফোকাল দৈর্ঘ্য"}:{Camera:"Camera",Date:"Date",Exposure:"Exposure",Aperture:"Aperture",ISO:"ISO","Focal length":"Focal length"};add(labels.Camera,[i[0x010f],i[0x0110]].filter(Boolean).join(" "));add(labels.Date,d[0x9003]||i[0x0132]);add(labels.Exposure,fmtExposure(d[0x829a]));add(labels.Aperture,d[0x829d]?`${lang==="bn"?"এফ/":"f/"}${Number(d[0x829d]).toFixed(1)}`:null);add(labels.ISO,d[0x8827]);add(labels["Focal length"],d[0x920a]?`${Number(d[0x920a]).toFixed(1)} ${lang==="bn"?"মিমি":"mm"}`:null);
     exifPanel.innerHTML=rows.length?`<div class="exif-grid">${rows.join("")}</div>`:(lang==="bn"?"এই ছবিতে দেখানোর মতো কোনো অতিরিক্ত তথ্য নেই।":"No useful EXIF fields are embedded in this photo.");
   }catch(e){exifPanel.textContent=lang==="bn"?"এই ছবির তথ্য পড়া যাচ্ছে না (সম্ভবত ছবিটি অন্য উৎস থেকে এসেছে)।":"Could not read this image's metadata (the file may be cross-origin)."}
 }
 exifBtn.addEventListener("click",()=>{if(exifPanel.hidden)loadExif();else exifPanel.hidden=true});
 const stopSlide=()=>{if(slideTimer)clearInterval(slideTimer);slideTimer=null;slideBtn.classList.remove("is-playing");slideBtn.textContent="▶";slideBtn.title=lang==="bn"?"স্লাইডশো চালু করো":"Start slideshow"};
 const startSlide=()=>{if(slideTimer)clearInterval(slideTimer);slideBtn.classList.add("is-playing");slideBtn.textContent="Ⅱ";slideBtn.title=lang==="bn"?"স্লাইডশো থামাও":"Pause slideshow";slideTimer=setInterval(()=>{if(!$("#lb").classList.contains("open")||visible.length<2){stopSlide();return}lbNav(1)},3500)};
 slideBtn.addEventListener("click",()=>slideTimer?stopSlide():startSlide());
 const oldOpenLb=openLb;openLb=function(i){oldOpenLb(i);if(store.get("orion_pref_autoplay_v1")==="1")startSlide();else stopSlide()};
 const oldCloseLb=closeLb;closeLb=function(){stopSlide();exifPanel.hidden=true;oldCloseLb()};
 $("#lbx").onclick=closeLb;
 addEventListener("keydown",e=>{if(e.key==="Escape")stopSlide()});
})();

;
/* ===== pointer.js ===== */
/* Lightweight pointer parallax: update transforms only on desktop fine pointers. */
(()=> {
 if(!matchMedia("(hover:hover) and (pointer:fine) and (min-width:761px)").matches) return;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 const targets=document.querySelectorAll("#home .night-glass-panel,#about .royal,#about .about-txt,#services .srv>.card,#skills .extra-grid>.extra-card,#journey .timeline-item,#projects .project-card,#gallery #grid .item,#social .s-card,#contact .contact-direct-item");
 targets.forEach(el=>{
  let raf=0;
  el.addEventListener("pointermove",e=>{
   const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   if(raf)cancelAnimationFrame(raf);
   raf=requestAnimationFrame(()=>{el.style.setProperty("--og-pointer-x",(x*4.5).toFixed(2)+"deg");el.style.setProperty("--og-pointer-y",(-y*4.5).toFixed(2)+"deg")});
  },{passive:true});
  el.addEventListener("pointerleave",()=>{if(raf)cancelAnimationFrame(raf);el.style.removeProperty("--og-pointer-x");el.style.removeProperty("--og-pointer-y")},{passive:true});
 });
})();

;
/* ===== dynamic-ui.js ===== */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||root.classList.contains("reduce-motion")||root.classList.contains("motion-off");
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
/* 1: time-of-day palette (Bangladesh time) */
const hourFmt=new Intl.DateTimeFormat("en-US",{hour:"numeric",hour12:false,timeZone:"Asia/Dhaka"});
function daypart(){const h=Number(hourFmt.format(new Date()))%24;root.dataset.daypart=h>=5&&h<12?"morning":h>=12&&h<16?"afternoon":h>=16&&h<21?"evening":"night"}
daypart();setInterval(daypart,60000);
/* 4: hero parallax, only while hero is on screen */
const hero=$("#home"),img=$("#home .night-image");let heroOn=true,tk=false,lastY=-1;
if(hero&&img){
  const upd=()=>{tk=false;if(!heroOn||reduced())return;const y=Math.round(Math.min(scrollY,innerHeight*1.2)*.22);if(y!==lastY){lastY=y;img.style.translate=`0 ${y}px`}};
  addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});
  new IntersectionObserver(es=>{heroOn=es[0].isIntersecting;if(heroOn&&!tk){tk=true;requestAnimationFrame(upd)}},{rootMargin:"100px"}).observe(hero);
}
/* 3 + 7: card ring + spotlight */
/* v6.9: read all positions first, then write (avoids a style recalculation per card on load) */
const dynEls=$$("#services .srv>.card,#skills .extra-grid>.extra-card,#projects .project-card,#journey .timeline-item,#contact .contact-direct-item,#social .s-card").filter(el=>!el.querySelector(":scope>.dyn-fx"));
const dynStatic=dynEls.map(el=>getComputedStyle(el).position==="static");
dynEls.forEach((el,di)=>{
  if(dynStatic[di])el.style.position="relative";
  el.classList.add("dyn-host");const fx=document.createElement("span");fx.className="dyn-fx";fx.setAttribute("aria-hidden","true");el.appendChild(fx);
  if(!fine)return;let raf=0,mx=0,my=0;
  el.addEventListener("pointermove",e=>{const r=el.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;fx.style.setProperty("--mx",mx+"px");fx.style.setProperty("--my",my+"px")})},{passive:true});
});
/* 5: section titles reveal letter by letter (words in Bangla) */
const seg=typeof Intl.Segmenter==="function"?new Intl.Segmenter(undefined,{granularity:"grapheme"}):null;
function split(h){
  if(reduced()||h.dataset.dynBusy)return;h.dataset.dynBusy="1";const orig=h.innerHTML,bn=root.lang==="bn";let n=0;
  const walk=node=>{[...node.childNodes].forEach(c=>{
    if(c.nodeType===3){const parts=bn?c.textContent.split(/(\s+)/):(seg?[...seg.segment(c.textContent)].map(s=>s.segment):[...c.textContent]);
      const f=document.createDocumentFragment();parts.forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}
        const s=document.createElement("span");s.className="dyn-ch";s.style.animationDelay=(n++*(bn?50:20))+"ms";s.textContent=t;f.appendChild(s)});c.replaceWith(f)}
    else if(c.nodeType===1)walk(c)})};
  walk(h);setTimeout(()=>{h.innerHTML=orig;delete h.dataset.dynBusy},n*(bn?50:20)+560);
}
const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){hio.unobserve(e.target);split(e.target)}}),{threshold:0,rootMargin:"0px 0px -2% 0px"});
/* v4.5: heading letter-split removed for smooth reveals */
const vio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("h-vis",e.isIntersecting)),{rootMargin:"60px 0px"});
$$("main section h2").forEach(h=>vio.observe(h));
/* 6: visitor counter counts up */
const vc=$("#vcount"),visits=$(".visits");
if(vc&&visits){
  const toNum=t=>{const d=String(t).replace(/[০-৯]/g,c=>"০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g,"");return d?Number(d):null};
  let done=false,seen=false,animating=false;
  const run=()=>{const target=toNum(vc.textContent);if(done||!seen||target===null||reduced())return;done=true;animating=true;
    const loc=root.lang==="bn"?"bn-BD":"en-US",t0=performance.now(),dur=1300;
    const step=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(target*(1-Math.pow(1-k,3)));vc.textContent=v.toLocaleString(loc);if(k<1)requestAnimationFrame(step);else animating=false};requestAnimationFrame(step)};
  new MutationObserver(()=>{if(!animating)run()}).observe(vc,{childList:true,characterData:true,subtree:true});
  new IntersectionObserver(es=>{if(es[0].isIntersecting){seen=true;run()}},{threshold:.5}).observe(visits);
}
/* 8: circular theme reveal from the theme button */
const tb=$("#theme");
if(tb&&typeof tb.onclick==="function"){const orig=tb.onclick;
  let vt=null;
  tb.onclick=e=>{if(!document.startViewTransition||reduced())return orig.call(tb,e);
    /* audit: never stack transitions on rapid clicks (overlapping snapshots can crash some browsers) */
    if(vt){vt.skipTransition();return orig.call(tb,e)}
    const r=tb.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    const t=vt=document.startViewTransition(()=>orig.call(tb,e));t.finished.finally(()=>{if(vt===t)vt=null});
    t.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:560,easing:"cubic-bezier(.4,0,.2,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{})}}
/* 9: gallery photo grows from its tile into the viewer */
if(typeof window.openLb==="function"){const origOpen=window.openLb;
  window.openLb=function(i){const tile=document.querySelector(`#grid .item[data-index="${i}"] img`),r0=tile&&tile.getBoundingClientRect();
    origOpen.apply(this,arguments);if(!r0||!r0.width||reduced())return;
    const im=document.getElementById("lbPhoto");if(!im)return;
    const go=()=>{const r1=im.getBoundingClientRect();if(!r1.width)return;
      const s=Math.max(r0.width/r1.width,r0.height/r1.height),dx=(r0.left+r0.width/2)-(r1.left+r1.width/2),dy=(r0.top+r0.height/2)-(r1.top+r1.height/2);
      im.animate([{transform:`translate3d(${dx}px,${dy}px,0) scale(${s})`,opacity:.6},{transform:"none",opacity:1}],{duration:440,easing:"cubic-bezier(.2,.8,.2,1)"})};
    if(im.complete&&im.naturalWidth)requestAnimationFrame(go);else im.addEventListener("load",()=>requestAnimationFrame(go),{once:true})}}
})();

;
/* ===== beauty.js ===== */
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
/* v5.4: smooth footer-name wave — pointer tracked on the whole name, letters eased per frame (no hover flicker). */
(()=>{
const b=document.querySelector(".footer-brand");if(!b||!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
const R=document.documentElement,off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
let L=[],px=-1e4,inside=false,raf=0,hot=null;
const measure=()=>{L=[...b.querySelectorAll(".ch")].map(el=>{const r=el.getBoundingClientRect();return{el,x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,c:0}})};
const tick=()=>{raf=0;let moving=false,best=null,bd=1e9;
 const sig=(L[0]?L[0].w:30)*1.15;
 for(const o of L){const d=px-o.x,t=inside?Math.exp(-(d*d)/(2*sig*sig)):0;
  o.c+=(t-o.c)*.18;if(Math.abs(t-o.c)>.002)moving=true;else o.c=t;
  const ad=Math.abs(d);if(inside&&ad<bd){bd=ad;best=o}
  o.el.style.transform=o.c>.001?`translate3d(0,${(-.2*o.c).toFixed(4)}em,0) scale(${(1+.14*o.c).toFixed(4)})`:"";}
 const h=best&&bd<best.w*.9?best.el:null;if(h!==hot){hot&&hot.classList.remove("hot");h&&h.classList.add("hot");hot=h}
 if(moving)raf=requestAnimationFrame(tick);else if(!inside)b.classList.remove("fx-on")};
const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};
b.addEventListener("pointerenter",e=>{if(off())return;const keep=new Map(L.map(o=>[o.el,o.c]));measure();L.forEach(o=>o.c=keep.get(o.el)||0);b.classList.add("fx-on");inside=true;px=e.clientX;go()});
b.addEventListener("pointermove",e=>{if(!inside)return;px=e.clientX;go()},{passive:true});
b.addEventListener("pointerleave",()=>{inside=false;go()});
})();
/* v5.5: touch feedback (springy press) + footer-name tap wave. Passive listeners only. */
(()=>{
if(matchMedia("(hover:hover) and (pointer:fine)").matches)return;
const R=document.documentElement,off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
const SEL=".cell,.skill-chip,.visits,.footer-note,.now-list li,.potd,.btn,.btn-i,.fbtn,.footer-social a,.footer-links a,#services .srv>.card,#skills .extra-card,#journey .timeline-item,#contact .contact-direct-item,#social .s-card,#grid .item";
let cur=null,t0=0;
const up=()=>{if(!cur)return;const el=cur;cur=null;const wait=Math.max(0,90-(performance.now()-t0));setTimeout(()=>{el.classList.remove("tap");el.classList.add("untap");setTimeout(()=>el.classList.remove("untap"),520)},wait)};
document.addEventListener("pointerdown",e=>{if(off()||e.pointerType==="mouse")return;const el=e.target.closest&&e.target.closest(SEL);if(!el)return;cur=el;t0=performance.now();el.classList.remove("untap");el.classList.add("tap")},{passive:true});
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,up,{passive:true}));
addEventListener("scroll",()=>{if(cur)up()},{passive:true,capture:true});
const b=document.querySelector(".footer-brand");
if(b)b.addEventListener("click",e=>{if(off())return;const L=[...b.querySelectorAll(".ch")];if(!L.length)return;
 let k=L.indexOf(e.target.closest(".ch"));if(k<0){let bd=1e9;L.forEach((c,i)=>{const r=c.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));if(d<bd){bd=d;k=i}})}
 L.forEach((c,i)=>{if(c.classList.contains("egg-jump"))return;c.classList.remove("m-wave");void c.offsetWidth;c.style.animationDelay=(Math.abs(i-k)*60)+"ms";c.classList.add("m-wave")});
 setTimeout(()=>L.forEach(c=>{if(c.classList.contains("m-wave")){c.classList.remove("m-wave");c.style.animationDelay=""}}),1400)});
})();

;
/* ===== extras.js ===== */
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
/* v8.7: original dark cinematic synth loop (machine pulse, metal ticks, low drone, minor pads) — soft fade-in, low volume */
let timer=null,nextT=0,step=0,noise=null,padBus=null,hitBus=null;
const CH=[[110,130.81,164.81],[87.31,130.81,174.61],[98,123.47,146.83],[82.41,123.47,164.81]];
const pad=(t)=>{const c=CH[Math.floor(step/32)%CH.length];c.forEach((f,k)=>{[-7,7].forEach(d=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type="sawtooth";o.frequency.value=f;o.detune.value=d;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.022/(1+k*.4),t+3.2);g.gain.setValueAtTime(.022/(1+k*.4),t+6.4);g.gain.linearRampToValueAtTime(0,t+9.6);o.connect(g);g.connect(padBus);o.start(t);o.stop(t+9.8)})})};
const thump=(t,v)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(62,t);o.frequency.exponentialRampToValueAtTime(38,t+.35);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+.55);o.connect(g);g.connect(hitBus);o.start(t);o.stop(t+.6)};
const tick=(t,v)=>{const s=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;bp.type="bandpass";bp.frequency.value=3200;bp.Q.value=9;
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+.09);s.connect(bp);bp.connect(g);g.connect(hitBus);s.start(t);s.stop(t+.1)};
const BEAT=.3,PAT=[1,0,0,1,0,0,1,0,1,0,0,0,1,0,0,0];
const sched=()=>{while(nextT<ctx.currentTime+.6){const i=step%16;if(step%32===0)pad(nextT);
 if(PAT[i])thump(nextT,i===0?.34:.24);if(i%2===1)tick(nextT,i%4===3?.05:.025);nextT+=BEAT;step++}};
const start=()=>{
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 if(!ctx){ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-24;comp.ratio.value=4;comp.connect(master);
  const dl=ctx.createDelay(1),fb=ctx.createGain(),wet=ctx.createGain(),dlp=ctx.createBiquadFilter();dl.delayTime.value=.45;fb.gain.value=.38;wet.gain.value=.35;dlp.type="lowpass";dlp.frequency.value=1400;
  dl.connect(dlp);dlp.connect(fb);fb.connect(dl);dlp.connect(wet);wet.connect(comp);
  const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=650;lp.Q.value=2;lp.connect(comp);lp.connect(dl);
  const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.04;lg.gain.value=300;lfo.connect(lg);lg.connect(lp.frequency);lfo.start();
  padBus=ctx.createGain();padBus.gain.value=1;padBus.connect(lp);hitBus=ctx.createGain();hitBus.gain.value=.8;hitBus.connect(comp);hitBus.connect(dl);
  [55,55.3,82.4].forEach((f,k)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=k===2?"triangle":"sawtooth";o.frequency.value=f;g.gain.value=k===2?.03:.05;o.connect(g);g.connect(lp);o.start();nodes.push(o)});
  noise=ctx.createBuffer(1,ctx.sampleRate*.2,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 ctx.resume();const n=ctx.currentTime;if(!timer){nextT=n+.15;timer=setInterval(sched,200);sched()}
 master.gain.cancelScheduledValues(n);master.gain.setValueAtTime(master.gain.value,n);master.gain.linearRampToValueAtTime(.2,n+5)};
const stop=()=>{if(!ctx)return;const n=ctx.currentTime;master.gain.cancelScheduledValues(n);master.gain.setValueAtTime(master.gain.value,n);master.gain.linearRampToValueAtTime(0,n+1.2);
 setTimeout(()=>{if(!on){clearInterval(timer);timer=null;ctx.suspend()}},1300)};
if(btn){btn.addEventListener("click",()=>{on=!on;btn.setAttribute("aria-pressed",String(on));btn.classList.toggle("on",on);on?start():stop()});
 document.addEventListener("visibilitychange",()=>{if(!on||!ctx)return;if(document.hidden){clearInterval(timer);timer=null;ctx.suspend()}else{ctx.resume().then(()=>{if(on&&!timer){nextT=ctx.currentTime+.15;timer=setInterval(sched,200)}})}})}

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

;
/* ===== daily.js ===== */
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
const paintW=()=>{if(!li||!data)return;data=wxClean(data);if(!data)return;const bn=lang==="bn",night=data.d===0&&(data.c===0||data.c===1),w=W[data.c]||["🌡️","Weather","আবহাওয়া"],ic=night?"🌙":w[0],r=v=>bnN(Math.round(v)),F=(()=>{try{return localStorage.getItem("orion_pref_temp_v1")==="f"}catch(e){return false}})(),tc=v=>r(F?v*9/5+32:v);
 document.getElementById("wxIc").textContent=ic;document.getElementById("wxTxt").textContent=tc(data.t)+(F?"°F · ":"°C · ")+(bn?w[2]:w[1]);
 const ago=Math.max(0,Math.round((Date.now()-data.at)/6e4));document.getElementById("wxUpd").textContent=bn?(ago<1?"এইমাত্র আপডেট":bnN(ago)+" মিনিট আগে আপডেট"):(ago<1?"Updated just now":"Updated "+ago+" min ago");
 const st=[["🌡️",bn?"অনুভূত":"Feels like",tc(data.f)+"°"],["💧",bn?"আর্দ্রতা":"Humidity",r(data.h)+"%"],["🍃",bn?"বাতাস":"Wind",r(data.w)+(bn?" কিমি/ঘ":" km/h")],["↕️",bn?"সর্বোচ্চ / সর্বনিম্ন":"High / Low",tc(data.hi)+"° / "+tc(data.lo)+"°"],["☔",bn?"বৃষ্টির সম্ভাবনা":"Rain chance",r(data.p||0)+"%"],[data.d?"🌇":"🌅",data.d?(bn?"সূর্যাস্ত":"Sunset"):(bn?"সূর্যোদয়":"Sunrise"),hm(data.d?data.ss:data.sr)]];
 document.getElementById("wxStats").innerHTML=st.map((s,i)=>'<div class="wx-s" style="--i:'+i+'"><span aria-hidden="true">'+s[0]+'</span><small>'+s[1]+'</small><b>'+s[2]+'</b></div>').join("");
 li.classList.remove("hide")};window.orionPaintW=()=>{try{paintW()}catch(e){}};
function wxClean(o){if(!o||typeof o!=="object")return null;const n=v=>{v=Number(v);return Number.isFinite(v)&&Math.abs(v)<1e4?v:0},tm=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)?v:"";
 return{t:n(o.t),f:n(o.f),h:n(o.h),w:n(o.w),c:Math.trunc(n(o.c)),d:n(o.d)?1:0,hi:n(o.hi),lo:n(o.lo),p:n(o.p),sr:tm(o.sr),ss:tm(o.ss),at:n(o.at)||Date.now()}}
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

;
/* ===== v61.js ===== */
/* v6.1: glass pointer shape, identity reveal, motto bouncy wave */
(()=>{
const R=document.documentElement,off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
/* glass pointer */
const c=document.querySelector(".og-cur");
if(c&&!c.firstChild){c.innerHTML='<svg viewBox="0 0 26 30"><path class="gp-b" d="M3 2 L3 24.5 L8.6 19.4 L12.4 27.6 L16.4 25.8 L12.7 17.8 L20.2 17.4 Z"/><path class="gp-s" d="M5.4 6.5 L5.4 16"/></svg>';
 const ring=document.querySelector(".og-ring");
 if(ring)new MutationObserver(()=>{c.classList.toggle("big",ring.classList.contains("big"));c.classList.toggle("down",ring.classList.contains("down"))}).observe(ring,{attributes:true,attributeFilter:["class"]});}
/* identity sheen on view */
const rib=document.querySelector(".identity-ribbon");
if(rib&&"IntersectionObserver"in window){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){rib.classList.add("in");io.disconnect()}},{threshold:.5});io.observe(rib)}
/* motto */
const box=document.querySelector(".footer-motto"),line=box&&box.querySelector(".fm-line");
if(!line||!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
box.classList.add("fm-js");
let xs=[],px=null,raf=0,on=false;
const measure=()=>{xs=[...line.children].map(ch=>{const r=ch.getBoundingClientRect();return r.left+r.width/2})};
const paint=()=>{raf=0;const cs=line.children;const w=(line.getBoundingClientRect().width/Math.max(cs.length,1))||14;
 for(let i=0;i<cs.length;i++){const el=cs[i],s=el.firstChild;if(!s)continue;
  if(px===null||el.classList.contains("sp")){s.style.transform="";el.classList.remove("h1","h2");continue}
  const d=(xs[i]-px)/w,k=Math.exp(-d*d/3.2),lift=k*11;
  s.style.transform=lift>.3?`translate3d(0,${(-lift).toFixed(2)}px,0) scale(${(1+k*.18).toFixed(3)})`:"";
  el.classList.toggle("h2",k>.75);el.classList.toggle("h1",k>.35&&k<=.75)}};
const req=()=>{if(!raf)raf=requestAnimationFrame(paint)};
line.addEventListener("pointerenter",e=>{if(e.pointerType!=="mouse"||!box.classList.contains("fm-done")||off())return;on=true;measure()});
line.addEventListener("pointermove",e=>{if(!on)return;px=e.clientX;req()},{passive:true});
line.addEventListener("pointerleave",()=>{if(!on)return;on=false;px=null;req()});
new MutationObserver(()=>{xs=[]}).observe(line,{childList:true});
addEventListener("resize",()=>{if(on)measure()},{passive:true});
})();

;
/* ===== v62.js ===== */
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

;
/* ===== v64.js ===== */
/* v6.4: section nav (desktop), signature, contact note, sound in settings, calmer effects, text de-dup */
(()=>{
const R=document.documentElement,bn=()=>R.lang==="bn"||(typeof lang!=="undefined"&&lang==="bn");
const off=()=>R.classList.contains("reduce-motion")||R.classList.contains("motion-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
if(typeof T!=="undefined"){
 Object.assign(T.en,{now_learn:"Modern web design & AI tools",con_eta:"Usually replies within 24 hours",pref_sound:"Ambient sound (soft dark synth)",nav_home:"Home"});
 Object.assign(T.bn,{now_learn:"আধুনিক ওয়েব ডিজাইন ও এআই টুলস",con_eta:"সাধারণত ২৪ ঘণ্টার মধ্যে উত্তর দিই",pref_sound:"হালকা ডার্ক সিনথ সাউন্ড",nav_home:"হোম"});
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
const ids=["home","about","services","skills","journey","projects","gallery","social","contact"].filter(id=>document.getElementById(id));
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

;
/* ===== v65.js ===== */
/* v6.5: extra preferences, footer credit translations */
(()=>{
const R=document.documentElement,$=s=>document.querySelector(s),bn=()=>R.lang==="bn"||(typeof lang!=="undefined"&&lang==="bn");
const EN={credit_dev:"Developed by Mahmud Uday.",credit_built:"Built with",pref_temp:"Temperature unit",temp_c:"Celsius (°C)",temp_f:"Fahrenheit (°F)",pref_contrast:"High contrast text",pref_nocursor:"Use normal mouse cursor",pref_nograin:"Turn off film grain texture",pref_nosecnav:"Hide side section dots",pref_hidenow:"Hide Currently & Quote cards"};
const BN={credit_dev:"ডেভেলপ করেছেন মাহমুদ উদয়।",credit_built:"ভালোবাসা দিয়ে তৈরি",pref_temp:"তাপমাত্রার একক",temp_c:"সেলসিয়াস (°C)",temp_f:"ফারেনহাইট (°F)",pref_contrast:"উচ্চ কনট্রাস্ট লেখা",pref_nocursor:"সাধারণ মাউস কার্সর ব্যবহার করুন",pref_nograin:"ফিল্ম গ্রেইন টেক্সচার বন্ধ",pref_nosecnav:"পাশের সেকশন ডট লুকান",pref_hidenow:"Currently ও Quote কার্ড লুকান"};
if(typeof T!=="undefined"){Object.assign(T.en,EN);Object.assign(T.bn,BN)}
const sync=()=>{const L=bn()?BN:EN;Object.keys(L).forEach(k=>document.querySelectorAll('[data-i="'+k+'"]').forEach(e=>e.textContent=L[k]))};sync();
if(typeof applyLang==="function"){const o=applyLang;window.applyLang=applyLang=function(){o.apply(this,arguments);try{sync()}catch(e){}}}
const g=k=>{try{return localStorage.getItem(k)}catch(e){return null}},s=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},rm=k=>{try{localStorage.removeItem(k)}catch(e){}};
const C=[["pref-contrast","hi-contrast"],["pref-nograin","no-grain"],["pref-nosecnav","no-secnav"],["pref-hidenow","hide-now"]];
C.forEach(([id,cls])=>{const el=document.getElementById(id);if(!el)return;const K="orion_"+id.replace("-","_")+"_v1";el.checked=g(K)==="1";R.classList.toggle(cls,el.checked);
 el.addEventListener("change",()=>{s(K,el.checked?"1":"0");R.classList.toggle(cls,el.checked);if(cls==="no-ogcur"&&el.checked)R.classList.remove("og-on")})});
const tp=$("#pref-temp"),TK="orion_pref_temp_v1";
if(tp){tp.value=g(TK)==="f"?"f":"c";tp.addEventListener("change",()=>{s(TK,tp.value);window.orionPaintW&&window.orionPaintW()})}
const rs=$("#pref-reset");rs&&rs.addEventListener("click",()=>{C.forEach(([id,cls])=>{const el=document.getElementById(id);if(el)el.checked=false;R.classList.remove(cls);rm("orion_"+id.replace("-","_")+"_v1")});if(tp){tp.value="c";rm(TK);window.orionPaintW&&window.orionPaintW()}});
})();

;
/* ===== v66.js ===== */
/* v6.6 smoothness layer: pause off-screen/looping animations, cheaper scroll work */
(()=>{
const R=document.documentElement,B=document.body;
if(!("IntersectionObserver" in window))return;
/* 1. pause infinite CSS animations in blocks that are not near the viewport */
const io=new IntersectionObserver(es=>{for(const e of es)e.target.classList.toggle("v66-off",!e.isIntersecting)},{rootMargin:"160px 0px"});
document.querySelectorAll("main>section,main>.identity-ribbon,footer").forEach(el=>io.observe(el));
/* 2. pause everything while the browser tab is hidden */
document.addEventListener("visibilitychange",()=>R.classList.toggle("v66-hidden",document.hidden));
/* 3. pause hover/tilt effects while the page is actively scrolling (no style churn mid-scroll) */
let st=0;addEventListener("scroll",()=>{if(!st)B.classList.add("v66-scrolling");clearTimeout(st);st=setTimeout(()=>{B.classList.remove("v66-scrolling");st=0},140)},{passive:true});
})();

;
/* ===== v67.js ===== */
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
if(m){const want=decodeURIComponent(m[1]).replace(/\.[a-z0-9]+$/i,"");let tries=0;
  const go=()=>{tries++;
    const ready=typeof CONFIG!=="undefined"&&CONFIG.photos&&CONFIG.photos.length&&document.querySelector("#grid .item")&&!document.body.classList.contains("welcome-open");
    if(!ready){if(tries<80)setTimeout(go,250);return}
    const i=CONFIG.photos.findIndex(p=>photoName(p)===want);
    if(i<0)return;
    /* audit fix: photos past the first 6 (or in another filter) must be made visible first, else the viewer opened photo 1 */
    if(visible.indexOf(i)<0){cur="all";expanded=true;try{buildFilters();filter(false)}catch{}}
    document.getElementById("gallery")?.scrollIntoView({block:"start"});
    const openIt=()=>{try{openLb(i)}catch{}};if(window.requestGalleryConsent)window.requestGalleryConsent(openIt);else openIt();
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

;
/* ===== v68.js ===== */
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
 ["projects",{en:"Apps",bn:"অ্যাপস"},ic('<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M9 7h6M9 11h6M9 15h3"/>'),["projects"]],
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
addEventListener("scroll",req,{passive:true});addEventListener("resize",()=>{measure();req()},{passive:true});addEventListener("load",()=>{measure();req()});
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

;
/* ===== v69.js ===== */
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

/* v7.1: festival greetings — replaces the time-of-day greeting on special days (Dhaka date) */
const FEST={
 fitr:["Eid Mubarak","EID UL-FITR","May this Eid bring joy, peace and blessings to you and your loved ones.","ঈদ মোবারক","ঈদুল ফিতর","ঈদের আনন্দ, শান্তি আর বরকত ছড়িয়ে পড়ুক সবার ঘরে।"],
 adha:["Eid Mubarak","EID UL-ADHA","May Allah accept your sacrifice and fill your home with blessings.","ঈদ মোবারক","ঈদুল আজহা","আল্লাহ আপনার কুরবানি কবুল করুন, ঘরে ঘরে আসুক বরকত।"],
 ramadan:["Ramadan Mubarak","THE BLESSED MONTH","May this Ramadan bring you peace, patience and blessings.","রমজান মোবারক","রহমতের মাস","এই রমজান আপনার জীবনে শান্তি, ধৈর্য আর বরকত নিয়ে আসুক।"],
 boishakh:["Shubho Noboborsho","POHELA BOISHAKH","A new Bangla year begins. Wishing you joy and fresh beginnings.","শুভ নববর্ষ","পহেলা বৈশাখ","নতুন বছর বয়ে আনুক আনন্দ আর নতুন সম্ভাবনা।"],
 ekushey:["Amar Ekushey","MOTHER LANGUAGE DAY","Remembering the language martyrs of 1952 with deep respect.","অমর একুশে","আন্তর্জাতিক মাতৃভাষা দিবস","ভাষাশহীদদের প্রতি গভীর শ্রদ্ধা ও ভালোবাসা।"],
 independence:["Independence Day","26 MARCH","Honouring the heroes who gave us a free Bangladesh.","স্বাধীনতা দিবস","২৬ মার্চ","স্বাধীন বাংলাদেশের জন্য যাঁরা জীবন দিয়েছেন, তাঁদের প্রতি শ্রদ্ধা।"],
 victory:["Victory Day","16 DECEMBER","Remembering the heroes of 1971 with pride and gratitude.","বিজয় দিবস","১৬ ডিসেম্বর","১৯৭১-এর বীরদের প্রতি গর্ব আর কৃতজ্ঞতা।"],
 newyear:["Happy New Year","A FRESH YEAR","New year, new dreams. Make every day count.","শুভ নতুন বছর","নতুন বছরের শুভেচ্ছা","নতুন বছর, নতুন স্বপ্ন। প্রতিটি দিন হোক সুন্দর।"]
};
const festOf=now=>{const t=dhaka(now),h=hijri(now),md=t.month*100+t.day;
 if(h){if(h.m===9&&h.d<=3)return"fitr";if(h.m===11&&h.d>=10&&h.d<=12)return"adha"}
 return{414:"boishakh",221:"ekushey",326:"independence",1216:"victory",101:"newyear"}[md]||(h&&h.m===8?"ramadan":null)};
if(typeof updateHeroGreeting==="function"){const base=updateHeroGreeting;
 window.updateHeroGreeting=function(now){now=window.__festDate||now||new Date();base(now);const k=festOf(now),home=D.getElementById("home");
  if(home){if(k)home.dataset.fest=k;else delete home.dataset.fest}if(!k)return;
  const f=FEST[k],o=isBn()?3:0,set=(id,v)=>{const e=D.getElementById(id);if(e&&e.textContent!==v)e.textContent=v};
  set("hero-greeting",f[o]);set("hero-time-kicker",f[o+1]);set("hero-time-copy",f[o+2])};
 window.updateHeroGreeting()}
})();

;

/* ===== v7.2: Ramadan sehri & iftar (Dhaka, Cumilla) — visible only during Ramadan ===== */
(function(){const D=document,box=D.getElementById("rmd");if(!box)return;
const CITY=[["Dhaka","ঢাকা",23.7104,90.4074],["Cumilla","কুমিল্লা",23.4607,91.1809]];
const isBn=()=>D.body.classList.contains("bn")||D.documentElement.lang==="bn";
const bnD=s=>String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const hijri=now=>{const p={};try{new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{timeZone:"Asia/Dhaka",day:"numeric",month:"numeric",year:"numeric"}).formatToParts(new Date(now-864e5)).forEach(x=>p[x.type]=parseInt(x.value,10))}catch(e){return null}return p.day&&p.month?{d:p.day,m:p.month-1}:null};
const R=Math.PI/180;
/* NOAA-style solar position; returns minutes after Dhaka midnight. Fajr 18° (Islamic Foundation), sunset 0.833° */
function sun(now,lat,lon){const t=new Date(now.getTime()+216e5),y=t.getUTCFullYear(),m=t.getUTCMonth(),d=t.getUTCDate();
 const n=(Date.UTC(y,m,d)-Date.UTC(2000,0,1))/864e5+.25,g=(357.529+.98560028*n)*R,q=(280.459+.98564736*n)%360,
 L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-3.6e-7*n)*R,
 ra=((Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15)%24+24)%24,dec=Math.asin(Math.sin(e)*Math.sin(L)),
 eq=((q/15-ra)+36)%24-12,noon=(18-lon/15-eq)*60,
 H=a=>Math.acos((-Math.sin(a*R)-Math.sin(lat*R)*Math.sin(dec))/(Math.cos(lat*R)*Math.cos(dec)))/R*4;
 return{sehri:Math.floor(noon-H(18)),iftar:Math.ceil(noon+H(.833))}}
const fmt=min=>{let h=Math.floor(min/60),mm=min%60,ap=h>=12;h=h%12||12;const s=h+":"+String(mm).padStart(2,"0");
 return isBn()?(ap?"সন্ধ্যা ":"ভোর ")+bnD(s):s+(ap?" PM":" AM")};
const dur=m=>{const h=Math.floor(m/60),mm=m%60;return isBn()?bnD((h?h+" ঘণ্টা ":"")+mm+" মিনিট"):(h?h+"h ":"")+mm+"m"};
function render(){const now=window.__festDate||new Date(),h=hijri(now);
 if(!h||h.m!==8){if(!box.hidden){box.hidden=true}return}
 const bn=isBn(),t=new Date(now.getTime()+216e5),cur=t.getUTCHours()*60+t.getUTCMinutes();
 const rows=CITY.map(c=>{const s=sun(now,c[2],c[3]);return{n:bn?c[1]:c[0],s:s.sehri,i:s.iftar}});
 const d=rows[0];let next="";
 if(cur<d.s)next=(bn?"ঢাকায় সেহরির বাকি ":"Sehri ends in Dhaka in ")+dur(d.s-cur);
 else if(cur<d.i)next=(bn?"ঢাকায় ইফতারের বাকি ":"Iftar in Dhaka in ")+dur(d.i-cur);
 else next=bn?"আজকের রোজা সম্পন্ন — আল্লাহ কবুল করুন":"Today's fast is complete — may Allah accept it";
 const html='<div class="rmd-head"><span class="rmd-moon" aria-hidden="true">☪</span><span>'+(bn?"রমজান মোবারক":"RAMADAN MUBARAK")+'</span><b>'+(bn?bnD(h.d)+" রমজান":"Ramadan "+h.d)+'</b></div>'+
  '<div class="rmd-grid">'+rows.map(r=>'<div class="rmd-city"><h3>'+r.n+'</h3><p><small>'+(bn?"সেহরির শেষ সময়":"Sehri ends")+'</small><b>'+fmt(r.s)+'</b></p><p><small>'+(bn?"ইফতার":"Iftar")+'</small><b>'+fmt(r.i)+'</b></p></div>').join("")+'</div>'+
  '<p class="rmd-next">'+next+'</p><p class="rmd-note">'+(bn?"হিসাব করা সময়; ইসলামিক ফাউন্ডেশনের সময়সূচির সাথে ১ মিনিট এদিক-ওদিক হতে পারে।":"Calculated times; may differ from the Islamic Foundation schedule by about a minute.")+'</p>';
 if(box.innerHTML!==html)box.innerHTML=html;box.hidden=false}
window.__rmdRender=render;render();setInterval(render,30000);
D.getElementById("lang")&&D.getElementById("lang").addEventListener("click",()=>setTimeout(render,60));
})();

/* v8.5: run the Who Am I portrait light effects only while the photo is on screen (saves battery and frames elsewhere) */
(()=>{const w=document.querySelector("#about .about-grid>.rv:first-child");if(!w||!("IntersectionObserver" in window)){if(w)w.classList.add("aura-live");return}
 new IntersectionObserver(es=>{for(const e of es)w.classList.toggle("aura-live",e.isIntersecting)},{rootMargin:"120px 0px"}).observe(w)})();

/* v8.6: New Year countdown — shows through December, celebrates Jan 1–7 (Bangladesh time) */
(function(){const D=document,box=D.getElementById("ny");if(!box)return;
const isBn=()=>D.body.classList.contains("bn")||D.documentElement.lang==="bn";
const bnD=s=>String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const bdNow=()=>{const n=new Date();return new Date(n.getTime()+n.getTimezoneOffset()*6e4+6*36e5)};
let built="",els={},tm=0;
const tick=()=>{const bd=bdNow(),M=bd.getMonth(),Y=bd.getFullYear(),bn=isBn();
 let mode=M===11?"count":(M===0&&bd.getDate()<=7?"party":"");
 if(!mode){box.hidden=true;return}
 const yr=mode==="count"?Y+1:Y,yS=bn?bnD(yr):String(yr),key=mode+yr+bn;
 if(built!==key){built=key;
  const L=bn?["দিন","ঘণ্টা","মিনিট","সেকেন্ড"]:["Days","Hours","Minutes","Seconds"];
  box.innerHTML=mode==="count"
   ?'<p class="ny-kicker">'+(bn?"নতুন বছরের কাউন্টডাউন":"COUNTDOWN TO")+' <b>'+yS+'</b></p><div class="ny-grid">'+L.map((l,i)=>'<div class="ny-cell"><span class="ny-num" data-k="'+i+'">00</span><small>'+l+'</small></div>').join("")+'</div>'
     +'<p class="ny-msg">'+(bn?"পুরোনো বছরের সব স্মৃতিকে ভালোবাসায় বিদায় জানিয়ে, নতুন আলো আর নতুন স্বপ্ন নিয়ে এগিয়ে যাই। "+yS+" হোক আপনার জীবনের সবচেয়ে সুন্দর অধ্যায়।":"Let's say goodbye to the old year with gratitude and welcome new light, new dreams and new frames. May "+yS+" be the most beautiful chapter of your life.")+'</p>'
   :'<p class="ny-kicker">'+(bn?"শুভ নববর্ষ":"HAPPY NEW YEAR")+' <b>'+yS+'</b></p><p class="ny-big">🎉</p><p class="ny-msg">'+(bn?"নতুন বছর আপনার জন্য নিয়ে আসুক অফুরন্ত আনন্দ, সুস্থতা আর সাফল্য। শুভ "+yS+"!":"May the new year bring you endless joy, good health and success. Happy "+yS+"!")+'</p>';
  els=[...box.querySelectorAll(".ny-num")];box.hidden=false}
 if(mode==="count"){const t=Date.UTC(yr,0,1,0,0,0)-6*36e5;let d=Math.max(0,Math.floor((t-Date.now())/1000));
  const v=[Math.floor(d/86400),Math.floor(d%86400/3600),Math.floor(d%3600/60),d%60];
  v.forEach((n,i)=>{const s=String(n).padStart(2,"0"),o=bn?bnD(s):s;const e=els[i];if(e&&e.dataset.v!==o){const pv=e.dataset.v||"";e.dataset.v=o;e.setAttribute("aria-label",o);e.innerHTML=[...o].map((c,j)=>{const q=[...pv][j];return q&&q!==c?'<span class="dg roll" aria-hidden="true"><i class="o">'+q+'</i><i class="n">'+c+'</i></span>':'<span class="dg" aria-hidden="true"><i class="n">'+c+'</i></span>'}).join("");if(pv){const cl=e.parentNode;cl.classList.remove("pulse");void cl.offsetWidth;cl.classList.add("pulse")}}})}};
const loop=()=>{clearTimeout(tm);tick();if(!box.hidden)tm=setTimeout(loop,1000-Date.now()%1000+15);else tm=setTimeout(loop,6e5)};
loop();
new MutationObserver(()=>{built="";tick()}).observe(D.documentElement,{attributes:true,attributeFilter:["lang"]});
D.addEventListener("visibilitychange",()=>{if(!D.hidden)loop()});
})();

/* ===== v9.2: photo protection + copy credit ===== */
(()=>{const D=document,R=D.documentElement,sel="#grid img,#lbimg img,#gallery img";
const onImg=e=>e.target&&e.target.closest&&e.target.closest(sel);
D.addEventListener("contextmenu",e=>{if(onImg(e))e.preventDefault()});
D.addEventListener("dragstart",e=>{if(onImg(e))e.preventDefault()});
const lbOpen=()=>{const l=D.getElementById("lb");return l&&l.getAttribute("aria-hidden")==="false"};
const vOpen=()=>{const v=D.getElementById("vault");return v&&v.classList.contains("open")};
const shield=on=>{if(on&&!(vOpen()||lbOpen()))return;R.classList.toggle("photo-shield",on)};
window.addEventListener("blur",()=>shield(true));window.addEventListener("focus",()=>shield(false));
D.addEventListener("visibilitychange",()=>shield(D.hidden));
D.addEventListener("copy",e=>{const t=D.activeElement;if(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName))return;
  const s=String(window.getSelection()||"");if(s.trim().length<20||!e.clipboardData)return;
  e.clipboardData.setData("text/plain",s+"\n\n— Source: https://itsuday.vercel.app");e.preventDefault()});
})();

/* ===== v9.3: CSP-safe image fallbacks (replaces inline onerror) ===== */
(()=>{const D=document,run=img=>{if(!img||img.tagName!=="IMG")return;
  if(img.dataset.fbi!==undefined){if(img.dataset.full&&img.src.indexOf("/thumbs/")>-1){img.src=img.dataset.full}else if(window.fb){window.fb(img,+img.dataset.fbi)}return}
  if(img.dataset.fallback!==undefined){if(!img.dataset.f){img.dataset.f="1";img.src=img.dataset.fallback}else img.style.display="none"}};
D.addEventListener("error",e=>run(e.target),true);
D.querySelectorAll("img[data-fallback],img[data-fbi]").forEach(i=>{if(i.complete&&i.naturalWidth===0&&i.getAttribute("src"))run(i)});})();

/* v9.4: daily prayer times (Dhaka, Cumilla) — Fajr/Isha 18°, Hanafi Asr, calculated in the browser */
(function(){const D=document,box=D.getElementById("pt");if(!box)return;
const CITY=[["Dhaka","ঢাকা",23.7104,90.4074],["Cumilla","কুমিল্লা",23.4607,91.1809]];
const NM=[["Fajr","ফজর"],["Sunrise","সূর্যোদয়"],["Dhuhr","যোহর"],["Asr","আসর"],["Maghrib","মাগরিব"],["Isha","এশা"]];
const isBn=()=>D.body.classList.contains("bn")||D.documentElement.lang==="bn";
const bnD=s=>String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const R=Math.PI/180;
function times(now,lat,lon){const t=new Date(now.getTime()+216e5),y=t.getUTCFullYear(),m=t.getUTCMonth(),d=t.getUTCDate();
 const n=(Date.UTC(y,m,d)-Date.UTC(2000,0,1))/864e5+.25,g=(357.529+.98560028*n)*R,q=(280.459+.98564736*n)%360,
 L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-3.6e-7*n)*R,
 ra=((Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15)%24+24)%24,dec=Math.asin(Math.sin(e)*Math.sin(L)),
 eq=((q/15-ra)+36)%24-12,noon=(18-lon/15-eq)*60,la=lat*R,
 H=alt=>Math.acos((Math.sin(alt*R)-Math.sin(la)*Math.sin(dec))/(Math.cos(la)*Math.cos(dec)))/R*4,
 asrAlt=Math.atan(1/(2+Math.tan(Math.abs(la-dec))))/R;
 return[Math.floor(noon-H(-18)),Math.floor(noon-H(-.833)),Math.ceil(noon+2),Math.ceil(noon+H(asrAlt)),Math.ceil(noon+H(-.833)),Math.ceil(noon+H(-18))]}
const fmt=min=>{let h=Math.floor(min/60),mm=min%60;const ap=h>=12;h=h%12||12;const s=h+":"+String(mm).padStart(2,"0");return isBn()?bnD(s):s+(ap?" PM":" AM")};
const dur=m=>{const h=Math.floor(m/60),mm=m%60;return isBn()?bnD((h?h+" ঘণ্টা ":"")+mm+" মিনিট"):(h?h+"h ":"")+mm+"m"};
let last="";
function render(){const now=window.__festDate||new Date(),bn=isBn(),t=new Date(now.getTime()+216e5),cur=t.getUTCHours()*60+t.getUTCMinutes();
 const rows=CITY.map(c=>({n:bn?c[1]:c[0],t:times(now,c[2],c[3])}));
 const dk=rows[0].t;let ni=[0,2,3,4,5].find(i=>dk[i]>cur),next;
 if(ni===undefined){ni=0;const tm=times(new Date(now.getTime()+864e5),CITY[0][2],CITY[0][3]);next=tm[0]+1440-cur}else next=dk[ni]-cur;
 const nm=NM[ni][bn?1:0];
 const html='<div class="rmd-head"><span class="rmd-moon" aria-hidden="true">🕌</span><span>'+(bn?"নামাজের সময়সূচি":"PRAYER TIMES")+'</span><b>'+(bn?"আজ":"Today")+'</b></div>'+
  '<p class="pt-next">'+(bn?"ঢাকায় পরের ওয়াক্ত: <b>"+nm+"</b> · বাকি "+dur(next):"Next in Dhaka: <b>"+nm+"</b> · in "+dur(next))+'</p>'+
  '<div class="rmd-grid">'+rows.map(r=>'<div class="rmd-city"><h3>'+r.n+'</h3>'+r.t.map((v,i)=>'<p class="'+(i===ni?"pt-on":"")+(i===1?" pt-sun":"")+'"><small>'+NM[i][bn?1:0]+'</small><b>'+fmt(v)+'</b></p>').join("")+'</div>').join("")+'</div>'+
  '<p class="rmd-note">'+(bn?"হিসাব করা সময় (ফজর/এশা ১৮°, হানাফি আসর); স্থানীয় মসজিদের সময়ের সাথে কয়েক মিনিট পার্থক্য হতে পারে।":"Calculated times (Fajr/Isha 18°, Hanafi Asr); may differ from your local mosque by a few minutes.")+'</p>';
 if(html!==last){box.innerHTML=html;last=html}box.hidden=false}
window.__ptRender=render;render();setInterval(()=>{if(!D.hidden)render()},30000);
D.addEventListener("visibilitychange",()=>{if(!D.hidden)render()});
D.getElementById("lang")&&D.getElementById("lang").addEventListener("click",()=>setTimeout(render,60));
D.getElementById("pref-language")&&D.getElementById("pref-language").addEventListener("change",()=>setTimeout(render,60));
})();

/* v9.4: quick search / command palette — Ctrl+K, Cmd+K or "/" */
(function(){const D=document,wrap=D.getElementById("cmdk"),q=D.getElementById("cmdkQ"),list=D.getElementById("cmdkList"),ft=D.getElementById("cmdkFt"),btn=D.getElementById("cmdk-open");if(!wrap||!q||!list)return;
const bn=()=>D.body.classList.contains("bn")||D.documentElement.lang==="bn";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const go=id=>()=>{const el=D.getElementById(id);if(el)el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};
const click=id=>()=>{const el=D.getElementById(id);if(el)el.click()};
const SEC=[["home","Home","হোম","⌂","top start"],["about","Who Am I","আমি কে","☺","about me"],["pt-wrap","Prayer times","নামাজের সময়","🕌","namaz salah waqt"],["now-card-wrap","Currently & weather","এখন ও আবহাওয়া","⛅","now weather quote"],["skills","Skills & Interests","দক্ষতা ও আগ্রহ","✦","skills"],["journey","My Journey","আমার যাত্রা","➜","school college varsity job education"],["projects","Selected Apps","অ্যাপসমূহ","▣","apps waqt orion files motopedia"],["gallery","Orion Graphy gallery","গ্যালারি","▦","photos gallery images"],["social","Social links","সোশ্যাল","☍","instagram facebook whatsapp telegram"],["contact","Let's talk","যোগাযোগ","✉","contact email message"]];
function items(){const b=bn(),out=[];
 SEC.forEach(s=>{if(D.getElementById(s[0])&&!(s[0]==="pt-wrap"&&D.getElementById("pt")?.hidden))out.push({g:b?"সেকশন":"Sections",t:b?s[2]:s[1],k:s[1]+" "+s[2]+" "+s[4],i:s[3],run:go(s[0])})});
 [["theme","Toggle dark / light","ডার্ক / লাইট মোড","◐","theme dark light"],["lang",b?"Switch to English":"বাংলায় দেখুন","","文","language bangla english bn en"],["sound","Ambient sound on/off","অ্যাম্বিয়েন্ট সাউন্ড","♪","sound music audio"],["preferences-open","Website preferences","ওয়েবসাইট সেটিংস","⚙","settings preferences"],["shareSite","Share this site","সাইট শেয়ার করুন","⤴","share link"],["qrSite","QR code","কিউআর কোড","▦","qr code"]].forEach(a=>{const el=D.getElementById(a[0]);if(el&&!el.hidden)out.push({g:b?"কাজ":"Actions",t:a[2]&&b?a[2]:a[1],k:a[1]+" "+a[2]+" "+a[4],i:a[3],run:click(a[0])})});
 try{if(typeof CONFIG!=="undefined"&&CONFIG.photos)CONFIG.photos.forEach((p,i)=>out.push({g:b?"ছবি":"Photos",t:p.title||("Photo "+(i+1)),k:(p.title||"")+" "+(p.cat||"")+" "+(p.place||"")+" photo chobi",i:"◉",run:()=>openPhoto(i)}))}catch(e){}
 return out}
function openPhoto(i){try{if(visible.indexOf(i)<0){cur="all";expanded=true;buildFilters();filter(false)}}catch(e){}
 D.getElementById("gallery")?.scrollIntoView({block:"start"});
 const o=()=>{try{openLb(i)}catch(e){}};setTimeout(()=>{if(window.requestGalleryConsent)window.requestGalleryConsent(o);else o()},80)}
let all=[],shown=[],sel=0,lastFocus=null;
function draw(){const s=q.value.trim().toLowerCase(),b=bn();
 shown=s?all.filter(x=>(x.t+" "+x.k).toLowerCase().includes(s)):all.filter(x=>x.g!==(b?"ছবি":"Photos"));
 shown=shown.slice(0,40);if(sel>=shown.length)sel=0;let g="",h="";
 shown.forEach((x,n)=>{if(x.g!==g){g=x.g;h+='<li class="cmdk-g" role="presentation">'+esc(g)+'</li>'}h+='<li role="option" id="ck'+n+'" class="cmdk-it'+(n===sel?" on":"")+'" aria-selected="'+(n===sel)+'" data-n="'+n+'"><span class="cmdk-ic" aria-hidden="true">'+x.i+'</span><span>'+esc(x.t)+'</span></li>'});
 list.innerHTML=h||'<li class="cmdk-none">'+(b?"কিছু পাওয়া যায়নি":"No results")+'</li>';
 q.setAttribute("aria-activedescendant",shown.length?"ck"+sel:"");
 const on=list.querySelector(".on");if(on)on.scrollIntoView({block:"nearest"})}
function open(){if(!wrap.hidden)return;lastFocus=D.activeElement;all=items();sel=0;q.value="";
 const b=bn();q.placeholder=b?"সেকশন, ছবি বা সেটিং খুঁজুন…":"Search sections, photos or settings…";
 ft.textContent=b?"↑↓ বাছাই · Enter খুলুন · Esc বন্ধ":"↑↓ to move · Enter to open · Esc to close";
 wrap.hidden=false;requestAnimationFrame(()=>wrap.classList.add("show"));draw();q.focus({preventScroll:true})}
function close(){if(wrap.hidden)return;wrap.classList.remove("show");setTimeout(()=>{wrap.hidden=true},180);try{lastFocus&&lastFocus.focus({preventScroll:true})}catch(e){}}
function run(n){const x=shown[n];if(!x)return;close();setTimeout(x.run,200)}
D.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#cmdk-open")){e.preventDefault();open()}});
wrap.addEventListener("click",e=>{if(e.target.closest("[data-close]"))close();const it=e.target.closest(".cmdk-it");if(it)run(+it.dataset.n)});
list.addEventListener("mousemove",e=>{const it=e.target.closest(".cmdk-it");if(it&&+it.dataset.n!==sel){sel=+it.dataset.n;list.querySelectorAll(".cmdk-it").forEach(l=>{const on=+l.dataset.n===sel;l.classList.toggle("on",on);l.setAttribute("aria-selected",on)})}});
q.addEventListener("input",()=>{sel=0;draw()});
q.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(shown.length){sel=(sel+(e.key==="ArrowDown"?1:-1)+shown.length)%shown.length;draw()}}else if(e.key==="Enter"){e.preventDefault();run(sel)}else if(e.key==="Escape"){e.preventDefault();close()}else if(e.key==="Tab")e.preventDefault()});
D.addEventListener("keydown",e=>{const k=(e.key||"").toLowerCase();
 if((e.ctrlKey||e.metaKey)&&k==="k"){e.preventDefault();wrap.hidden?open():close();return}
 if(k==="/"&&wrap.hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const t=e.target;if(t&&(t.isContentEditable||/^(input|textarea|select)$/i.test(t.tagName)))return;if(D.body.classList.contains("welcome-open")||D.querySelector("#lb.open"))return;e.preventDefault();open()}});
})();
