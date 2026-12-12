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
  loc:"Bangladesh",
  tag:"📷 Hobby Photographer",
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
  send:"Send Message",rights:"All rights reserved.",quote_1:"“I am whatever I am,",quote_2:"Only Allah can judge me.”",motto:"I AM WHATEVER I AM, ONLY ALLAH CAN JUDGE ME",all:"All",portrait:"Portrait",nature:"Nature",sky:"Sky & Water",city:"City",street:"Street & Life",
  ph_name:"Your name",ph_email:"Your email",ph_msg:"Your message",
  skills_t:"Skills &",skills_e:"Interests",skills_s:"A balanced mix of professional knowledge and creative work.",
  skill_chem:"Chemistry",skill_chem_p:"Professional work and analytical thinking.",skill_photo:"Photography",skill_photo_p:"Capturing light, details and meaningful moments.",skill_web:"WordPress & Web",skill_web_p:"Building and exploring responsive web experiences.",skill_write:"Content Writing",skill_write_p:"Clear writing and creative communication.",skill_ai:"AI App & Web Development",skill_ai_p:"Exploring AI-assisted apps, tools and practical web experiences.",skill_team:"Team Management",skill_team_p:"Coordination, task planning and collaborative problem-solving.",sv5_t:"Technical Chemistry",sv5_p:"Industrial chemistry, electroplating bath analysis, chemical parameter monitoring and quality-focused documentation.",sv6_t:"Team Management",sv6_p:"Organizing team responsibilities, coordinating daily tasks, clear communication and follow-up to support smooth teamwork.",ai_interest:"AI App & Web Development",
  journey_t:"My",journey_e:"Journey",journey_s:"Professional and creative interests that shape my work.",journey_chem:"Professional Life",journey_chem_p:"Working as a chemist in an industrial environment, with a focus on precision and problem-solving.",journey_creative:"Creative Life",journey_creative_p:"Photography, WordPress development and content writing are part of my creative journey.",journey_note:"A journey shaped by learning, professional experience and continuous growth.",
  edu_heading:"Education",career_heading:"Career Experience",edu_msc:"Master of Science (M.Sc.)",edu_bsc:"Bachelor of Science (B.Sc.)",edu_hsc:"Higher Secondary Certificate (HSC)",edu_ssc:"Secondary School Certificate (SSC)",edu_nu:"National University of Bangladesh",passed_2022:"Passed · 2022",passed_2020:"Passed · 2020",passed_2014:"Passed · 2014",passed_2012:"Passed · 2012",present:"Present",former:"Former",job_chemist:"Technical Chemist",job_current_note:"Current position",job_bkash:"Customer Service Officer",job_writer:"Content Writer",job_qc:"Quality Control Officer",former_role:"Previous experience",projects_t:"Featured",projects_e:"Project",projects_s:"A look at a personal digital project.",project_desc:"A personal portfolio bringing together photography, professional identity and creative work.",project_live:"View Live Website ↗",mail_note:"Your message comes straight to my inbox.",whatsapp_btn:"WhatsApp Me",copy_email:"Copy Email",cv_request:"Request CV",skip_content:"Skip to content",creative_space:"A PERSONAL CREATIVE SPACE",bangladesh_caps:"BANGLADESH",creative_projects:"Creative Projects",digital_experiences:"Digital Experiences",visual_storytelling:"Visual Storytelling",technology:"Technology",sonar_college:"Sonar Bangla University College",sonaimuri_school:"Sonaimuri Govt. Model High School",weixing_company:"Weixing Industrial (BD) Co., Ltd. — SAB",bkash_company:"bKash Limited",nexton_company:"Nexton Digital",ayu_company:"Herbs & Health Laboratories (AYU)",personal_portfolio:"Personal Portfolio",photography:"Photography",web_design:"Web Design",founder:"Founder of ORION GRAPHY",footer_note:"A little space for moments, ideas & experiments.",install_app:"Install app",preferences_title:"Website Preferences",pref_language:"Language",english:"English",pref_appearance:"Appearance",dark:"Dark",light:"Light",pref_motion:"Animation intensity",normal:"Normal",low:"Low",off:"Off",reduce_motion:"Reduce motion",autoplay:"Start slideshow automatically",pref_note:"Preferences are saved on this device.",pref_reset:"Reset preferences",skill_modal_kicker:"SKILLS & INTERESTS",details:"Details",skip_content:"Skip to content",photo_viewer:"Photo viewer",close_viewer:"Close photo viewer",previous_photo:"Previous photo",next_photo:"Next photo",photo_controls:"Photo controls",zoom_out:"Zoom out",zoom_reset:"Reset zoom",zoom_in:"Zoom in",download_photo:"Download photo",add_favorite:"Add to favorites",photo_details:"Photo details",start_slideshow:"Start slideshow",back_top:"Back to top",total_visitors:"Total visitors",close_preferences:"Close preferences",close_details:"Close details",open_chemistry:"Open Chemistry details",open_photography:"Open Photography details",open_web:"Open WordPress and Web details",open_writing:"Open Content Writing details",open_ai:"Open AI App and Web Development details",open_team_management:"Open Team Management details",interest_areas:"Areas of interest",footer_navigation:"Footer navigation",social_links:"Social links",change_language:"Change language",toggle_theme:"Toggle dark and light mode",website_preferences:"Website preferences",full_name:"Mahmud Uday",language_title:"Language",theme_title:"Theme",local_datetime:"Bangladesh local date and time",open_gallery:"Open gallery",identity_ribbon:"Mahmud Uday — Bangladesh",project_artwork:"Artwork by Mahmud Uday",verified:"Verified",profile_alt:"Mahmud Uday profile photo",currency:"BDT",pref_textsize:"Text size",size_s:"Small",size_m:"Normal",size_l:"Large",pref_clock:"Clock format",clock12:"12-hour",clock24:"24-hour",pref_skipintro:"Skip welcome intro next time",pref_nohover:"Turn off card tilt & glow effects",pref_hidevisits:"Hide visitor counter",mahmud:"MAHMUD",uday:"UDAY",orion:"ORION",graphy:"GRAPHY",orion_graphy:"Mahmud Uday",instagram:"Instagram",facebook:"Facebook",whatsapp:"WhatsApp",change_welcome_language:"Change welcome language",wedding:"Wedding",travel:"Travel",event:"Event",bangla:"Bangla"},
 bn:{nav_home:"হোম",nav_about:"পরিচিতি",nav_skills:"দক্ষতা",nav_journey:"যাত্রা",nav_projects:"কাজের নমুনা",nav_gallery:"গ্যালারি",nav_social:"সামাজিক যোগাযোগ",nav_contact:"যোগাযোগ",
  loc:"বাংলাদেশ",
  tag:"📷 শখের আলোকচিত্রী",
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
  send:"মেসেজ পাঠান",rights:"সর্বস্বত্ব সংরক্ষিত।",quote_1:"“আমি যা, আমি তা-ই,",quote_2:"আমার বিচার কেবল আল্লাহই করতে পারেন।”",motto:"আমি যা, আমি তা-ই — আমার বিচার কেবল আল্লাহই করতে পারেন",all:"সব",portrait:"পোর্ট্রেট",nature:"প্রকৃতি",sky:"আকাশ ও জল",city:"শহর",street:"জীবন ও পথ",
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
},{root:null,threshold:0,rootMargin:"0px 0px 0px 0px"});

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
    const catBn={portrait:"প্রতিকৃতি",nature:"প্রকৃতি",street:"পথঘাট",wedding:"বিয়ে",travel:"ভ্রমণ",event:"অনুষ্ঠান",other:"ছবি"};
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
  try{const r=await fetch("images/photos.json",{cache:"no-cache"});if(r.ok){const j=await r.json();if(Array.isArray(j.photos)&&j.photos.length){window.PHOTO_META=j.details||{};listed=j.photos.map(x=>typeof x==="string"?x:(x&&x.file?(window.PHOTO_META[x.file]=Object.assign({},window.PHOTO_META[x.file],x),x.file):"")).filter(Boolean)}}}catch(e){}
  /* If a newer photoN.jpg was uploaded but not added to the list, auto-detect everything instead. */
  if(listed){const nums=listed.map(f=>(/^photo-?(\d+)\./i.exec(f)||[])[1]).filter(Boolean).map(Number);const next=(nums.length?Math.max(...nums):0)+1;if(await exists(`images/photo${next}.jpg`))listed=null}
  if(listed){
    const catBn={portrait:"প্রতিকৃতি",nature:"প্রকৃতি",street:"পথঘাট",wedding:"বিয়ে",travel:"ভ্রমণ",event:"অনুষ্ঠান",other:"ছবি"},counts={};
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
  $("#filters").innerHTML=cats.map(c=>`<button class="fbtn ${c===cur?"active":""}" data-c="${c}">${T[lang][c]||c}</button>`).join("");
  $$(".fbtn").forEach(b=>b.onclick=()=>{if(cur===b.dataset.c)return;cur=b.dataset.c;buildFilters();filter(true)});
}
const thumbOf=s=>/^images\/[^/]+\.jpg$/.test(s)?s.replace(/^images\//,"images/thumbs/").replace(/\.jpg$/,".webp"):s;
function buildGrid(){
  $("#grid").innerHTML=CONFIG.photos.map((p,i)=>`
   <div class="item rv fx-z" role="button" tabindex="0" aria-label="${p.title}" style="transition-delay:${(i%3)*80}ms" data-cat="${p.cat}" data-index="${i}">
     <div class="im"><img src="${thumbOf(p.src)}" data-full="${p.src}" alt="${p.title}" loading="lazy" decoding="async" onerror="if(this.dataset.full&&this.src.indexOf('/thumbs/')>-1){this.src=this.dataset.full}else fb(this,${i})"><div class="cap">${p.title}</div></div>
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
  $("#lbimg").innerHTML=`<img id="lbPhoto" src="${p.src}" alt="${p.title}" decoding="async" draggable="false" onerror="this.outerHTML='<div class=fb style=background:linear-gradient(135deg,${g})>${p.title}</div>'">`;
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
$("#lbDownload").onclick=()=>{const p=CONFIG.photos[visible[idx]];if(!p)return;const a=document.createElement("a");a.href=p.src;a.download=p.src.split("/").pop()||"mahmud-uday-photo.jpg";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()};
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
function unlock(){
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

/* contact: sends directly via FormSubmit; falls back to the email app if sending fails */
$("#form").onsubmit=async e=>{e.preventDefault();
  const form=e.currentTarget,btn=form.querySelector('button[type="submit"]'),note=form.querySelector(".form-note"),bn=lang==="bn";
  const name=$("#fn").value.trim(),email=$("#fe").value.trim(),msg=$("#fm").value.trim();
  if(btn.disabled)return;btn.disabled=true;note.textContent=bn?"পাঠানো হচ্ছে…":"Sending…";
  try{
    const r=await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({name,email,message:msg,_subject:(bn?"ওয়েবসাইটের বার্তা — ":"Portfolio message from ")+name,_replyto:email,_template:"table",_captcha:"false"})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||String(d.success)!=="true")throw new Error(d.message||"send failed");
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
  const mx=Math.max(0,de.scrollHeight-de.clientHeight);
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
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js?v=4100",{updateViaCache:"none"}).then(reg=>reg.update()).catch(()=>{}));

/* ---------- Interactive journey and skills ---------- */
function activateCard(el,group){const active=!el.classList.contains("is-active");group.forEach(x=>{x.classList.remove("is-active");x.setAttribute(group[0].classList.contains("timeline-item")?"aria-expanded":"aria-pressed","false")});if(active){el.classList.add("is-active");el.setAttribute("aria-pressed","true")}}
const journeyCards=$$(".timeline-item"),skillCards=$$(".extra-card");
journeyCards.forEach(el=>{el.addEventListener("click",()=>activateCard(el,journeyCards));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();activateCard(el,journeyCards)}})});

const skillModal=$("#skill-modal"),skillModalTitle=$("#skill-modal-title"),skillModalIcon=$("#skill-modal-icon"),skillModalCopy=$("#skill-modal-copy"),skillModalTags=$("#skill-modal-tags");
const skillDetails={
 chemistry:{icon:"⚗",title:{en:"Chemistry",bn:"কেমিস্ট্রি"},body:{en:["I work as a Technical Chemist at Weixing Industrial (BD) Co., Ltd. (SAB), Cumilla EPZ.","My professional work is connected with industrial electroplating processes, routine bath analysis, monitoring chemical parameters and supporting consistent production quality.","I value careful measurement, documentation, safe laboratory practice and practical problem-solving."],bn:["আমি কুমিল্লা রপ্তানি প্রক্রিয়াকরণ অঞ্চলে ওয়েইশিং ইন্ডাস্ট্রিয়াল (বিডি) কোম্পানি লিমিটেডে কারিগরি রসায়নবিদ হিসেবে কাজ করি।","আমার পেশাগত কাজের সঙ্গে শিল্পকারখানার ধাতব প্রলেপ প্রক্রিয়া, নিয়মিত দ্রবণ বিশ্লেষণ, রাসায়নিক উপাদানের মাত্রা পর্যবেক্ষণ এবং উৎপাদনের মান বজায় রাখতে সহায়তা করা জড়িত।","সঠিক পরিমাপ, ডকুমেন্টেশন, নিরাপদ ল্যাবরেটরি অনুশীলন ও বাস্তবভিত্তিক সমস্যা সমাধানকে গুরুত্ব দিই।"]},tags:{en:["Technical Chemist","Electroplating","Bath Analysis","Quality Focus"],bn:["কারিগরি রসায়নবিদ","ধাতব প্রলেপ","দ্রবণ বিশ্লেষণ","মান নিয়ন্ত্রণ"]}},
 photography:{icon:"📷",title:{en:"Photography",bn:"ফটোগ্রাফি"},body:{en:["Photography is a personal hobby and a creative outlet for me — not a professional photography service.","I enjoy noticing natural light, colours, textures and everyday moments, then experimenting with framing and composition to tell a simple visual story.","I keep learning through practice and exploring different scenes with my camera."],bn:["আলোকচিত্র আমার ব্যক্তিগত শখ এবং সৃজনশীলতার একটি মাধ্যম—এটি আমার পেশাদার আলোকচিত্র সেবা নয়।","প্রাকৃতিক আলো, রং, বুনট ও দৈনন্দিন জীবনের ছোট ছোট মুহূর্ত খেয়াল করতে ভালোবাসি। ছবির বিন্যাসের মাধ্যমে সহজ একটি দৃশ্যকে গল্পের মতো তুলে ধরার চেষ্টা করি।","নিয়মিত অনুশীলন ও বিভিন্ন দৃশ্য ক্যামেরাবন্দি করার মাধ্যমে শিখে যাচ্ছি।"]},tags:{en:["Hobby Photography","Natural Light","Composition","Visual Storytelling"],bn:["শখের আলোকচিত্র","প্রাকৃতিক আলো","ছবির বিন্যাস","ছবিতে গল্প বলা"]}},
 web:{icon:"⌘",title:{en:"WordPress & the Web",bn:"ওয়ার্ডপ্রেস ও ওয়েব"},body:{en:["I am interested in WordPress and modern web experiences, especially clean layouts, responsive behaviour and practical features.","I enjoy learning by building and improving personal web projects, exploring how design, usability and performance work together.","This website is my personal space to experiment with these ideas."],bn:["ওয়ার্ডপ্রেস ও আধুনিক ওয়েব অভিজ্ঞতা নিয়ে আমার আগ্রহ রয়েছে—বিশেষ করে পরিচ্ছন্ন বিন্যাস, সব পর্দায় মানানসই নকশা ও ব্যবহারিক সুবিধা।","নিজের ওয়েবসাইট তৈরি ও উন্নত করার মাধ্যমে শিখতে ভালোবাসি; নকশা, ব্যবহারযোগ্যতা ও গতি কীভাবে একসঙ্গে কাজ করে তা অন্বেষণ করি।","এই ওয়েবসাইটটিই এসব বিষয় নিয়ে পরীক্ষা-নিরীক্ষা করার আমার ব্যক্তিগত জায়গা।"]},tags:{en:["WordPress","Responsive Design","Web UI","Personal Projects"],bn:["ওয়ার্ডপ্রেস","সব পর্দায় মানানসই নকশা","ওয়েবসাইটের দৃশ্যরূপ","ব্যক্তিগত কাজ"]}},
 writing:{icon:"✍",title:{en:"Content Writing",bn:"কনটেন্ট রাইটিং"},body:{en:["I have previous experience as a Content Writer at Nexton Digital.","I enjoy presenting information in a clear, structured and reader-friendly way, adapting the tone to the purpose and audience.","I am interested in useful digital content, thoughtful communication and continuously improving my writing."],bn:["আমি আগে নেক্সটন ডিজিটালে লেখক হিসেবে কাজ করেছি।","তথ্যকে সহজ, গোছানো ও পাঠকবান্ধবভাবে উপস্থাপন করতে ভালোবাসি। বিষয় ও পাঠকের প্রয়োজন অনুযায়ী লেখার ধরন মানিয়ে নেওয়ার চেষ্টা করি।","উপকারী ডিজিটাল কনটেন্ট, অর্থবহ যোগাযোগ এবং লেখার মান ধারাবাহিকভাবে উন্নত করার বিষয়ে আগ্রহী।"]},tags:{en:["Content Writing","Clear Communication","Digital Content","Editing"],bn:["লেখালেখি","স্পষ্ট যোগাযোগ","ডিজিটাল লেখা","সম্পাদনা"]}},
 ai:{icon:"✦",title:{en:"AI App & Web Development",bn:"এআই অ্যাপ ও ওয়েব ডেভেলপমেন্ট"},body:{en:["I am learning to build practical digital tools and web experiences with AI-assisted development workflows.","My interests include turning ideas into useful apps, improving websites, working with APIs and databases, and creating clear, responsive user interfaces.","I focus on learning step by step, with performance and usability in mind, and testing features before considering them complete."],bn:["এআই-সহায়ক ডেভেলপমেন্টের মাধ্যমে ব্যবহারিক ডিজিটাল টুল ও ওয়েব অভিজ্ঞতা তৈরি করা শিখছি।","আইডিয়াকে কার্যকর অ্যাপে রূপ দেওয়া, ওয়েবসাইট উন্নত করা, API ও ডেটাবেস নিয়ে কাজ করা এবং সহজ ও রেসপন্সিভ ইন্টারফেস তৈরির প্রতি আমার আগ্রহ রয়েছে।","ধাপে ধাপে শেখা, পারফরম্যান্স ও ব্যবহারযোগ্যতার দিকে নজর রাখা এবং ফিচার সম্পূর্ণ বলার আগে পরীক্ষা করাকে গুরুত্ব দিই।"]},tags:{en:["AI-Assisted Development","App Concepts","Web Development","APIs & Databases"],bn:["এআই-সহায়ক ডেভেলপমেন্ট","অ্যাপ আইডিয়া","ওয়েব ডেভেলপমেন্ট","এপিআই ও ডেটাবেস"]}},
 team_management:{icon:"◈",title:{en:"Team Management",bn:"টিম ম্যানেজমেন্ট"},body:{en:["I value clear role distribution, practical task planning and consistent communication when working with a team.","Good coordination means understanding responsibilities, following up on progress, sharing important updates and helping the team resolve day-to-day issues.","My approach is to keep work organized, support collaboration and maintain clear records so everyone can understand priorities."],bn:["দলের সঙ্গে কাজ করার সময় দায়িত্ব স্পষ্টভাবে বণ্টন, বাস্তবসম্মত কাজের পরিকল্পনা এবং নিয়মিত যোগাযোগকে গুরুত্ব দিই।","ভালো সমন্বয়ের মধ্যে রয়েছে দায়িত্ব বোঝা, কাজের অগ্রগতি অনুসরণ, গুরুত্বপূর্ণ তথ্য ভাগ করা এবং দৈনন্দিন সমস্যা সমাধানে সহযোগিতা করা।","কাজ গুছিয়ে রাখা, পারস্পরিক সহযোগিতা এবং স্পষ্ট রেকর্ড বজায় রাখার মাধ্যমে সবার কাছে অগ্রাধিকারগুলো পরিষ্কার রাখার চেষ্টা করি।"]},tags:{en:["Task Coordination","Team Communication","Planning","Follow-up"],bn:["কাজের সমন্বয়","দলীয় যোগাযোগ","পরিকল্পনা","অগ্রগতি অনুসরণ"]}}
};
let lastSkillTrigger=null;
function closeSkillModal(){skillModal.classList.remove("open");skillModal.setAttribute("aria-hidden","true");document.body.style.overflow="";skillCards.forEach(x=>x.setAttribute("aria-pressed","false"));if(lastSkillTrigger)lastSkillTrigger.focus()}
function openSkillModal(el){const skillKey=el.querySelector("h3")?.getAttribute("data-i");const key=skillKey==="skill_chem"?"chemistry":skillKey==="skill_photo"?"photography":skillKey==="skill_web"?"web":skillKey==="skill_ai"?"ai":skillKey==="skill_team"?"team_management":"writing";const d=skillDetails[key],L=lang==="bn"?"bn":"en";lastSkillTrigger=el;skillCards.forEach(x=>x.setAttribute("aria-pressed",String(x===el)));skillModalIcon.textContent=d.icon;skillModalTitle.textContent=d.title[L];skillModalCopy.innerHTML=d.body[L].map(t=>`<p>${t}</p>`).join("");skillModalTags.innerHTML=d.tags[L].map(t=>`<span>${t}</span>`).join("");skillModal.classList.add("open");skillModal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";skillModal.querySelector(".skill-modal-panel").focus()}
skillCards.forEach(el=>{el.addEventListener("click",()=>openSkillModal(el));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openSkillModal(el)}})});
skillModal.querySelectorAll("[data-skill-close]").forEach(el=>el.addEventListener("click",closeSkillModal));
addEventListener("keydown",e=>{if(e.key==="Escape"&&skillModal.classList.contains("open"))closeSkillModal()});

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
 favBtn.addEventListener("click",()=>{const p=CONFIG.photos[visible[idx]];if(!p)return;if(favorites.has(p.src))favorites.delete(p.src);else favorites.add(p.src);persist();updateFavCount();updateFavButton();if(cur==="favorites"&&!favorites.has(p.src)){const current=visible[idx];filter(false);if(visible.length)idx=Math.min(idx,visible.length-1);if(visible.length)showLb();else closeLb()}});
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
