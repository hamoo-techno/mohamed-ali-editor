/* Arabic / English. English lives in index.html and app.js; this file holds the Arabic.
   Open the page with #ar to start in Arabic, #en to start in English. */
{
// ---------- fixed text: selector -> Arabic (a list fills the matches in order) ----------
const PAGE = {
  ".links a": ["الشوريل", "الأعمال", "طريقة العمل", "الباقات", "الأسئلة"],
  ".nav .btn.cy": 'لنتحدث <span aria-hidden="true">←</span>',
  ".stickycta": 'لنتحدث <span aria-hidden="true">←</span>',
  ".pill": "<i></i>متاح لمشاريع جديدة · أرد خلال ساعات قليلة",
  ".hero h1": "مونتير يفكّر بعقلية <u>صانع محتوى</u>.",
  ".proof": "أدير قناتي الخاصة وأعمل مونتاج كل فيديو فيها. وريلز عملائي تجاوزت مجتمعة <b>23 مليون مشاهدة</b>.",
  ".hero .ctas .btn.cy": 'لنتحدث <span aria-hidden="true">←</span>',
  ".hero .ctas .btn.ghost": '<span class="tri" aria-hidden="true"></span>شاهد الشوريل',
  ".trust > span": "عيادات وعلامات تجارية وصنّاع محتوى<br>عملت معهم",
  ".idcard b": "محمد علي",
  ".idcard span": "مونتير وصانع محتوى",
  ".brand > span": "محمد <em>علي</em>",
  ".stats span": ["عميل عملت معهم", "ريل في هذا البورتفوليو", "مجالات مختلفة", "كابشن باللغتين"],
  ".xr-copy .lbl": "من داخل لقطة واحدة",
  ".xr-copy h2": "لقطة واحدة. ست&nbsp;طبقات.",
  ".xr-copy p": "من ريل «تقدير الذات»، مفكوكة طبقة بعد طبقة.",
  ".sr-copy .lbl": "الشوريل",
  ".sr-copy h2": "دقيقة واحدة. أفضل اللحظات من 20 ريل.",
  ".sr-copy > p": "إن كان لديك دقيقة واحدة فقط، شاهد هذا. أقوى موشن في أعمالي. اضغط على أي سطر لتنتقل إليه.",
  ".sr-list button span": ["تقدير الذات: موشن يدوي في After Effects", "نوم أفضل: قلب مرسوم ونصوص متحركة", "انتشر أكثر: كروت زجاجية", "شروحات تقنية: هاردوير ثلاثي الأبعاد ورسوم للسرعة والحرارة", "إعلان موشن لشركة ألمنيوم", "عميل عقارات: جولة في المعرض وأرقام متحركة"],
  ".sr-copy .btn": "تصفّح كل الأعمال حسب المجال",
  "#work .lbl": "أعمال مختارة",
  "#work h2": "الأعمال حسب المجال.",
  "#work .sh p": "كل ريل بجانب أعمال تشبهه، لتجد أسلوبك بسرعة. وعلى كل كارت ما نفّذته فيه. اضغط على أي ريل لتشاهده بالصوت.",
  "#clients .lbl": "آراء العملاء",
  "#clients h2": "ماذا قال العملاء.",
  "#clients .sh p": "رسائل حقيقية من العملاء على واتساب.",
  ".quote blockquote": ["بجد حابب أشكرك على المجهود الكبير والتعب الواضح في شغل الفيديوهات والمونتاج. النتيجة طلعت جميلة جدًا وأحسن من المتوقع، واهتمامك بالتفاصيل كان واضح في كل حاجة. تسلم إيدك، وربنا يباركلك في شغلك ويوفقك دايمًا، وإن شاء الله مش آخر تعامل بينا ❤️", "حابة أشكرك يا محمد على الفيديوهات، كلها معمولة بإتقان بصراحة وفي وقت قياسي. ده غير إنك بتبحث عن الـ materials بنفسك وبتجيبها بإتقان مع إنها مختلفة عن مجالك. شكرًا جزيلًا ليك، وحقيقي كفاية ذوقك، وإن شاء الله مش آخر تعامل 🙏"],
  ".quote b": ["د. أحمد الجيزاوي", "د. غادة"],
  ".quote em": ["عيادة أسنان", "عميلة"],
  "#process .lbl": "طريقة العمل",
  "#process h2": "كيف نعمل معًا.",
  ".steps h3": ["نتحدث", "ترسل المادة الخام", "أنفّذ المونتاج", "تعديلان مجانًا"],
  ".steps p": ["أسألك عن الهدف والجمهور والمنصة، ثم نتفق على الأسلوب.", "رابط Google Drive، ومعه فيديو مرجعي يعجبك.", "كابشن وعناصر ثلاثية الأبعاد وموشن وصوت، جاهزة في الموعد الذي تختاره.", "أرسل ملاحظاتك. جولتان من التعديلات ضمن السعر."],
  "#packages .lbl": "الباقات",
  "#packages h2": "اختر السرعة المناسبة.",
  "#packages .sh p": "للريلز وفيديوهات يوتيوب الطويلة. أنت تحدد الموعد، وأنا أقترح الأنسب.",
  ".plan h3": ["سريعة", "أساسية", "شهرية"],
  ".badge": "الأكثر طلبًا",
  ".plan .sub": ["عندما تحتاج الفيديو قريبًا ويجب أن يبقى قويًا.", "الأنسب لمعظم الفيديوهات: وقت للتفكير والتجربة والتشطيب.", "للعلامات وصنّاع المحتوى الذين ينشرون كل أسبوع بشكل موحّد."],
  ".plan li": ["فيديو واحد جاهز للنشر", "هوك وكابشن وتصميم صوت", "تعديلان مجانًا", "نسخ لكل المنصات", "فيديو واحد جاهز للنشر", "2–3 هوكات تختار منها", "عناصر ثلاثية الأبعاد أو موشن جرافيك", "نسخة ثانية لاختبار A/B", "تعديلان مجانًا", "ريلز أو فيديوهات طويلة كل أسبوع", "أسلوب موحّد لعلامتك", "أولوية في التسليم", "تعديلان مجانًا لكل فيديو"],
  ".plan .btn": ["ابدأ بهذه الباقة", 'ابدأ بهذه الباقة <span aria-hidden="true">←</span>', "ابدأ بهذه الباقة"],
  "#about .lbl": "عني",
  "#about h2": "أهلًا، أنا محمد.",
  "#about p": "مونتير وصانع محتوى من مصر. أعمل مونتاج فيديوهات يوتيوب الطويلة والريلز لصنّاع المحتوى والبودكاست والعلامات التجارية، بالعربية والإنجليزية.",
  ".tags span": ["Premiere Pro", "After Effects", "عناصر ثلاثية الأبعاد", "موشن جرافيك", "تصميم صوت", "تلوين"],
  "#faq .lbl": "الأسئلة الشائعة",
  "#faq h2": "قبل أن تراسلني.",
  ".final h2": "الفيديو القادم <u>لك</u>.",
  ".yours b": "الريل الخاص بك هنا",
  ".final > p": "احكِ لي عن الفيديو. أرد خلال ساعات قليلة.",
  "label[for=fName]": "اسمك", "label[for=fEmail]": "البريد الإلكتروني", "label[for=fPkg]": "الباقة", "label[for=fWhen]": "متى تحتاجه؟",
  "label[for=fType]": "نوع الفيديو", "label[for=fNiche]": "المجال", "label[for=fMsg]": "رسالتك",
  "#fPkg option": ["لم أحدد بعد", "سريعة", "أساسية", "شهرية"],
  "#fWhen option": ["خلال 24 ساعة", "خلال 2–3 أيام", "هذا الأسبوع", "الوقت مرن"],
  "#fType option": ["ريل قصير", "فيديو يوتيوب طويل", "الاثنان"],
  "#brief .btn": 'أرسل الرسالة <span aria-hidden="true">←</span>',
  "#formNote": "سيفتح تطبيق البريد لديك والرسالة جاهزة للإرسال.",
  ".foot > span": '© <span id="year"></span> محمد علي · مونتير فيديو',
  ".foot > a": "العودة للأعلى ↑"
};
// ---------- text the scripts write: English -> Arabic ----------
const WORDS = {
  "All": "الكل", "reels": "ريلز", "reel": "ريل", "English": "إنجليزي", "Arabic": "عربي", "of": "من",
  "Podcasts & creators": "بودكاست وصنّاع محتوى", "Tech explainers": "شروحات تقنية", "Personal brand content": "محتوى العلامة الشخصية", "Healthcare & clinics": "صحة وعيادات", "Real estate": "عقارات", "Motion graphics ads": "إعلانات موشن جرافيك", "Fitness & gym": "لياقة وجيم",
  "English-language edits for international creators: podcast clips with illustrated B-roll, kinetic typography and cinematic grading.": "مونتاج بالإنجليزية لصنّاع محتوى من حول العالم: مقاطع بودكاست مع لقطات مرسومة ونصوص متحركة وتلوين سينمائي.",
  "Paper-editorial style: clean cards, step numbers and product close-ups that make hardware easy to follow.": "أسلوب ورقي نظيف: كروت وأرقام خطوات ولقطات قريبة للمنتج تجعل الهاردوير سهل الفهم.",
  "Presenter-led reels built around one face and one voice: word-by-word captions, 3D props and on-screen UI that keep the message clear.": "ريلز يقودها مقدّم واحد بصوته: كابشن كلمة بكلمة وعناصر ثلاثية الأبعاد وواجهات على الشاشة تُبقي الرسالة واضحة.",
  "A dental clinic series: doctor-led reels with 3D teeth, motion text and clean grading.": "سلسلة لعيادة أسنان: ريلز يقدمها الطبيب مع أسنان ثلاثية الأبعاد ونصوص متحركة وتلوين نظيف.",
  "Showroom and property walkthroughs, cut to sell the space in the first seconds.": "جولات في المعارض والعقارات، بمونتاج يبيع المكان من أول ثوانٍ.",
  "Voice-over ads with no presenter: line icons, kinetic type, animated comparisons and real project footage for an aluminium brand.": "إعلانات بتعليق صوتي وبدون مقدّم: أيقونات خطية ونصوص متحركة ومقارنات ولقطات حقيقية من مشاريع شركة ألمنيوم.",
  "Workout reels with clear level-by-level structure, rep counters and on-screen progress that viewers can follow along.": "ريلز تمارين مقسّمة لمستويات واضحة مع عدّاد تكرارات وتقدّم على الشاشة يتابعه المشاهد.",
  "Podcast clips": "مقاطع بودكاست", "Illustrated B-roll": "لقطات مرسومة", "Kinetic type": "نصوص متحركة", "Paper editorial": "أسلوب ورقي", "Product shots": "لقطات منتج", "Step-by-step": "خطوة بخطوة", "Animated captions": "كابشن متحرك", "3D props": "عناصر ثلاثية الأبعاد", "UI overlays": "واجهات على الشاشة", "Doctor-led": "بتقديم الطبيب", "3D anatomy": "تشريح ثلاثي الأبعاد", "Patient stories": "قصص مرضى", "Walkthroughs": "جولات", "Property features": "مميزات العقار", "Sales hooks": "هوكات بيعية", "Line icons": "أيقونات خطية", "Voice-over": "تعليق صوتي", "Real footage": "لقطات حقيقية", "Workout guides": "شرح تمارين", "Rep counters": "عدّاد تكرارات", "Progress graphics": "رسوم التقدّم",
  "Sleep better": "نوم أفضل", "Illustrated B-roll + kinetic type": "لقطات مرسومة + نصوص متحركة", "Self-esteem": "تقدير الذات", "Sketch B-roll + serif titles": "رسومات + عناوين كلاسيكية", "Go viral": "انتشر أكثر", "Glass UI cards + 3D icons": "كروت زجاجية + أيقونات ثلاثية الأبعاد",
  "Phone to PC": "من الموبايل للكمبيوتر", "Paper cards + screen demo": "كروت ورقية + شرح على الشاشة", "Thermal paste": "المعجون الحراري", "Step numbers + product shots": "أرقام خطوات + لقطات منتج", "GPU repaste": "معجون كارت الشاشة", "Hardware close-ups + labels": "لقطات قريبة + تسميات", "SSD speeds": "سرعات SSD", "Animated speed bars": "أشرطة سرعة متحركة", "Siri, explained": "شرح Siri", "Paper cards + phone UI": "كروت ورقية + واجهة موبايل",
  "SSD vs NVMe": "SSD أم NVMe؟", "Explainer cards + speed bars": "كروت شرح + أشرطة سرعة", "Pick the right screen": "اختر الشاشة الصح", "Animated panel comparisons": "مقارنة متحركة بين أنواع الشاشات", "CPU temps": "حرارة المعالج", "3D CPU + data graphics": "معالج ثلاثي الأبعاد + رسوم بيانات",
  "Dental crowns": "تيجان الأسنان", "3D tooth + motion text": "سن ثلاثي الأبعاد + نص متحرك", "Implants": "زراعة الأسنان", "3D teeth + hook in 1s": "أسنان ثلاثية الأبعاد + هوك في ثانية",
  "Showroom tour": "جولة في المعرض", "Walkthrough + numbered features": "جولة + مميزات مرقّمة", "Kitchen build": "تنفيذ مطبخ", "Product features, fast cuts": "مميزات المنتج بقطع سريع", "uPVC windows": "شبابيك uPVC", "Presenter + animated stats": "مقدّم + أرقام متحركة",
  "Peace of mind": "راحة بال", "Line icons + kinetic type": "أيقونات خطية + نصوص متحركة", "Two Plus glass": "زجاج Two Plus", "Animated product diagram": "رسم متحرك للمنتج", "The balcony": "البلكونة", "Photo cards + UI toggle": "كروت صور + عناصر واجهة",
  "When it rains": "كل ما تشتّي الدنيا", "Animated rain story + line icons": "قصة مطر متحركة + أيقونات خطية", "One team": "فريق واحد", "Character icons + site footage": "أيقونات أشخاص + لقطات من الموقع", "Inside and out": "من جوّا ومن برّا", "Split screen + real footage": "شاشة مقسومة + لقطات حقيقية", "Sliding or hinged?": "سحّاب ولا مفصلي؟", "Animated scale comparison": "مقارنة بميزان متحرك", "The mosque project": "مشروع المسجد", "Cinematic project film": "فيلم سينمائي للمشروع", "Not just windows": "مش بس شبابيك", "Numbered list + split grid": "قائمة مرقّمة + شاشة مقسومة", "The cheapest quote": "أرخص عرض سعر", "Illustrated price story": "قصة أسعار مرسومة",
  "Push-up levels": "مستويات الضغط", "Level titles + rep counters": "عناوين مستويات + عدّاد تكرارات",
  "How do we communicate?": "كيف نتواصل؟", "Email or WhatsApp, in English. I work on Egypt time (GMT+2), which overlaps with Europe and the Gulf, and I reply within a few hours. You get a review link for notes on the exact frame.": "عبر البريد أو واتساب، بالعربية أو الإنجليزية. أعمل بتوقيت مصر (GMT+2) القريب من توقيت الخليج وأوروبا، وأرد خلال ساعات قليلة. ويصلك رابط مراجعة لتكتب ملاحظاتك على اللقطة نفسها.",
  "Do you edit long YouTube videos too?": "هل تعمل على فيديوهات يوتيوب الطويلة؟", "Yes. Full YouTube videos as well as reels: pacing, B-roll, graphics, sound and color from start to end. I can also cut Shorts from the same video.": "نعم. فيديوهات يوتيوب كاملة إلى جانب الريلز: الإيقاع واللقطات والجرافيك والصوت والتلوين من البداية للنهاية. ويمكنني استخراج Shorts من الفيديو نفسه.",
  "How long does delivery take?": "كم يستغرق التسليم؟", "You pick the deadline. Tell me when you need it, and I confirm it before I start.": "أنت تحدد الموعد. أخبرني متى تحتاجه، وأؤكده لك قبل أن أبدأ.",
  "How many revisions are included?": "كم عدد التعديلات؟", "Two free revision rounds on every video. Notes on a shared review link work best, so every comment sits on the exact frame.": "جولتا تعديل مجانًا على كل فيديو. والأفضل كتابة الملاحظات على رابط المراجعة، ليكون كل تعليق على اللقطة نفسها.",
  "How do I send footage?": "كيف أرسل المادة الخام؟", "Share a Google Drive, Dropbox or WeTransfer link with the raw clips, plus any logos, fonts and reels you like. I send the finished files back the same way.": "أرسل رابط Google Drive أو Dropbox أو WeTransfer فيه المقاطع الخام، ومعها الشعارات والخطوط وأي ريلز تعجبك. وأرسل لك الملفات النهائية بالطريقة نفسها.",
  "Do you edit in Arabic too?": "هل تعمل بالعربية والإنجليزية؟", "Yes. I edit in English and Arabic, including right-to-left captions and Arabic typography.": "نعم. أعمل باللغتين، مع كابشن عربي من اليمين لليسار وخطوط عربية مناسبة.",
  "What does it cost?": "كم السعر؟", "It depends on the length, the amount of motion and 3D, and how many reels you need. Send me a message and I'll reply with the best package for your content.": "يعتمد على مدة الفيديو وكمية الموشن والعناصر ثلاثية الأبعاد وعدد الريلز. راسلني وسأرد عليك بالباقة الأنسب لمحتواك.",
  "Which niches do you work with?": "ما المجالات التي تعمل فيها؟", "Podcasts and creators, personal brands, tech, healthcare and clinics, real estate, fitness and motion-graphic ads. If your niche isn't here, send me a reference and I'll tell you how I'd approach it.": "البودكاست وصنّاع المحتوى والعلامات الشخصية والتقنية والعيادات والعقارات واللياقة وإعلانات الموشن. وإن لم تجد مجالك هنا، أرسل لي مثالًا وسأخبرك كيف سأنفّذه.",
  "Not sure yet": "لم أحدد بعد", "Something else": "مجال آخر", "Email": "البريد", "Book a call": "احجز مكالمة", "Pick a time →": "اختر موعدًا ←",
  "Sound on": "تشغيل الصوت", "Sound off": "إيقاف الصوت", "If your email app didn't open, send your message to": "إن لم يفتح تطبيق البريد، أرسل رسالتك إلى",
  "Paper": "الورق", "Light & shadow": "الضوء والظل", "Props": "العناصر", "Kinetic title": "العنوان المتحرك", "Brain cut-out": "قصاصة الدماغ", "Color grade": "التلوين"
};
let lang = "en"; const english = new Map();
window.tr = s => lang === "ar" ? WORDS[s] ?? s : s;
window.LANG = () => lang;
const apply = () => {
  const ar = lang === "ar", root = document.documentElement; root.lang = lang; root.dir = ar ? "rtl" : "ltr";
  for (const [sel, text] of Object.entries(PAGE)) document.querySelectorAll(sel).forEach((el, i) => {
    if (!english.has(el)) english.set(el, el.innerHTML);
    const t = Array.isArray(text) ? text[i] : text; el.innerHTML = ar && t != null ? t : english.get(el);
  });
  const msg = document.querySelector("#fMsg"); if (!english.has(msg)) english.set(msg, msg.placeholder); msg.placeholder = ar ? "ما هو الفيديو، وماذا تحتاج؟" : english.get(msg);
  document.querySelector("#year").textContent = new Date().getFullYear();
  const b = document.querySelector("#langBtn"); b.textContent = ar ? "English" : "العربية"; b.lang = ar ? "en" : "ar"; b.setAttribute("aria-label", ar ? "Switch to English" : "التبديل إلى العربية");
};
window.setLang = to => { if (to === lang) return; lang = to; try { localStorage.setItem("lang", to); } catch {} apply(); dispatchEvent(new Event("lang")); };
const fromHash = () => ({ "#ar": "ar", "#en": "en" })[location.hash];
let start = fromHash(); if (!start) try { start = localStorage.getItem("lang"); } catch {}
lang = start === "ar" ? "ar" : "en"; apply();
addEventListener("hashchange", () => { const l = fromHash(); if (l) window.setLang(l); });
document.querySelector("#langBtn").addEventListener("click", () => window.setLang(lang === "ar" ? "en" : "ar"));
}
