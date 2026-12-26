/* Mohamed Ali — portfolio. All content lives in the data below. */
{
// ---------- CONTACT (fill these in) ----------
const CONFIG = {
  email: "hamoo.techno@gmail.com",  // the contact form sends here
  whatsapp: "",       // international format, digits only, e.g. "201001234567"
  instagram: "",      // handle without @, e.g. "hamo.techno"
  calendly: ""        // optional booking link, e.g. "https://calendly.com/you/15min"
};

// ---------- WORK ----------
// [slug, title, language, what I did]
const NICHES = [
  { id: "podcast", name: "Podcasts & creators", desc: "English-language edits for international creators: podcast clips with illustrated B-roll, kinetic typography and cinematic grading.",
    chips: ["Podcast clips", "Illustrated B-roll", "Kinetic type"],
    reels: [["sleep-better","Sleep better","EN","Illustrated B-roll + kinetic type"],["podcast-clip","Self-esteem","EN","Sketch B-roll + serif titles"],["go-viral","Go viral","EN","Glass UI cards + 3D icons"]] },
  { id: "tech", name: "Tech explainers", desc: "Paper-editorial style: clean cards, step numbers and product close-ups that make hardware easy to follow.",
    chips: ["Paper editorial", "Product shots", "Step-by-step"],
    reels: [["phone-to-pc","Phone to PC","AR","Paper cards + screen demo"],["thermal-paste","Thermal paste","AR","Step numbers + product shots"],["gpu-paste","GPU repaste","AR","Hardware close-ups + labels"],["ssd-speeds","SSD speeds","AR","Animated speed bars"],["siri","Siri, explained","AR","Paper cards + phone UI"]] },
  { id: "creator", name: "Personal brand content", desc: "Presenter-led reels built around one face and one voice: word-by-word captions, 3D props and on-screen UI that keep the message clear.",
    chips: ["Animated captions", "3D props", "UI overlays"],
    reels: [["ssd-vs-nvme","SSD vs NVMe","AR","Explainer cards + speed bars"],["pick-a-screen","Pick the right screen","AR","Animated panel comparisons"],["cpu-temps","CPU temps","AR","3D CPU + data graphics"]] },
  { id: "health", name: "Healthcare & clinics", desc: "A dental clinic series: doctor-led reels with 3D teeth, motion text and clean grading.",
    chips: ["Doctor-led", "3D anatomy", "Patient stories"],
    reels: [["dental-1","Dental crowns","AR","3D tooth + motion text"],["dental-4","Implants","AR","3D teeth + hook in 1s"]] },
  { id: "realestate", name: "Real estate", desc: "Showroom and property walkthroughs, cut to sell the space in the first seconds.",
    chips: ["Walkthroughs", "Property features", "Sales hooks"],
    reels: [["showroom-tour","Showroom tour","AR","Walkthrough + numbered features"],["kitchen-build","Kitchen build","AR","Product features, fast cuts"],["upvc-windows","uPVC windows","AR","Presenter + animated stats"]] },
  { id: "motion", name: "Motion graphics ads", desc: "Voice-over ads with no presenter: line icons, kinetic type, animated comparisons and real project footage for an aluminium brand.",
    chips: ["Line icons", "Kinetic type", "Voice-over", "Real footage"],
    reels: [["rain","When it rains","AR","Animated rain story + line icons"],["mosque","The mosque project","AR","Cinematic project film"],["sliding-or-hinged","Sliding or hinged?","AR","Animated scale comparison"],["four-things","Not just windows","AR","Numbered list + split grid"],["one-team","One team","AR","Character icons + site footage"],["cheapest-quote","The cheapest quote","AR","Illustrated price story"],["in-and-out","Inside and out","AR","Split screen + real footage"],
      ["alum-peace-of-mind","Peace of mind","AR","Line icons + kinetic type"],["alum-two-plus","Two Plus glass","AR","Animated product diagram"],["alum-balcony","The balcony","AR","Photo cards + UI toggle"]] },
  { id: "fitness", name: "Fitness & gym", desc: "Workout reels with clear level-by-level structure, rep counters and on-screen progress that viewers can follow along.",
    chips: ["Workout guides", "Rep counters", "Progress graphics"],
    reels: [["level-2","Push-up levels","AR","Level titles + rep counters"]] }
];

const FAQ = [
  ["How do we communicate?", "Email or WhatsApp, in English. I work on Egypt time (GMT+2), which overlaps with Europe and the Gulf, and I reply within a few hours. You get a review link for notes on the exact frame."],
  ["Do you edit long YouTube videos too?", "Yes. Full YouTube videos as well as reels: pacing, B-roll, graphics, sound and color from start to end. I can also cut Shorts from the same video."],
  ["How long does delivery take?", "You pick the deadline. Tell me when you need it, and I confirm it before I start."],
  ["How many revisions are included?", "Two free revision rounds on every video. Notes on a shared review link work best, so every comment sits on the exact frame."],
  ["How do I send footage?", "Share a Google Drive, Dropbox or WeTransfer link with the raw clips, plus any logos, fonts and reels you like. I send the finished files back the same way."],
  ["Do you edit in Arabic too?", "Yes. I edit in English and Arabic, including right-to-left captions and Arabic typography."],
  ["What does it cost?", "It depends on the length, the amount of motion and 3D, and how many reels you need. Send me a message and I'll reply with the best package for your content."],
  ["Which niches do you work with?", "Podcasts and creators, personal brands, tech, healthcare and clinics, real estate, fitness and motion-graphic ads. If your niche isn't here, send me a reference and I'll tell you how I'd approach it."]
];

// ---------- helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const ALL = NICHES.flatMap(n => n.reels.map(r => ({ slug: r[0], title: r[1], lang: r[2], did: r[3], niche: n.name, nicheId: n.id })));
const bySlug = Object.fromEntries(ALL.map(r => [r.slug, r]));
const poster = s => `media/posters/${s}.jpg`;
const preview = s => `media/previews/${s}.mp4`;
const full = s => `media/videos/${s}.mp4`;

const card = r => `<button class="reel" data-open="${r.slug}" aria-label="Play: ${esc(tr(r.title))}">
  <img src="${poster(r.slug)}" alt="" loading="lazy" decoding="async">
  <video muted loop playsinline preload="none" data-src="${preview(r.slug)}"></video>
  <span class="lang" title="${tr(r.lang === "EN" ? "English" : "Arabic")}">${esc(r.lang)}</span>
  <span class="play" aria-hidden="true"></span>
  <span class="t"><b>${esc(tr(r.title))}</b><small>${esc(tr(r.did))}</small></span>
</button>`;

// ---------- hero faces ----------
$("#faces").innerHTML = ["dental-1","showroom-tour","dental-4","upvc-windows"].map(s => `<img src="${poster(s)}" alt="" loading="lazy">`).join("");
window.WORK = NICHES;   // the flight through the reels (motion.js) reads the same list

// ---------- work: tabs + niches ----------
let current = "all";
function renderTabs() {
  const tabs = [{ id: "all", name: "All", n: ALL.length }, ...NICHES.map(n => ({ id: n.id, name: n.name, n: n.reels.length }))];
  $("#tabs").innerHTML = tabs.map(t => `<button role="tab" aria-selected="${t.id === current}" data-tab="${t.id}">${esc(tr(t.name))}<sup>${t.n}</sup></button>`).join("");
}
function renderWork() {
  if (current === "all") {
    $("#cats").innerHTML = NICHES.map((n, i) => `<div class="cat">
      <div><div class="num">0${i + 1} / 0${NICHES.length}</div><h3>${esc(tr(n.name))}</h3><p>${esc(tr(n.desc))}</p>
      <div class="chips">${n.chips.map(c => `<span>${esc(tr(c))}</span>`).join("")}</div></div>
      <div class="row">${n.reels.map(r => card(bySlug[r[0]])).join("")}</div></div>`).join("");
  } else {
    const n = NICHES.find(x => x.id === current);
    $("#cats").innerHTML = `<div class="cat"><div><div class="num">${n.reels.length} ${tr("reels")}</div><h3>${esc(tr(n.name))}</h3><p>${esc(tr(n.desc))}</p>
      <div class="chips">${n.chips.map(c => `<span>${esc(tr(c))}</span>`).join("")}</div></div>
      <div class="grid">${n.reels.map(r => card(bySlug[r[0]])).join("")}</div></div>`;
  }
  watchPreviews();
}
$("#tabs").addEventListener("click", e => {
  const b = e.target.closest("[data-tab]");
  if (!b || b.dataset.tab === current) return;
  current = b.dataset.tab;
  renderTabs(); renderWork();
});

// ---------- autoplay previews: every reel plays muted while it is on screen ----------
function startPreview(el) {
  const v = el.querySelector("video");
  if (!v) return;
  if (!v.src) v.src = v.dataset.src;
  v.play().then(() => el.classList.add("playing")).catch(() => {});
}
function stopPreview(el) {
  const v = el.querySelector("video");
  if (!v) return;
  v.pause(); el.classList.remove("playing");
}
const onScreen = new Set();
let paused = false; // true while the big player is open
const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { onScreen.add(en.target); if (!paused) startPreview(en.target); }
    else { onScreen.delete(en.target); stopPreview(en.target); }
  });
}, { threshold: 0.35 }) : null;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function watchPreviews() {
  document.querySelectorAll(".reel").forEach(el => {
    if (el.dataset.w) return;
    el.dataset.w = 1;
    if (io && !reduced) io.observe(el);
    else {
      el.addEventListener("mouseenter", () => startPreview(el));
      el.addEventListener("mouseleave", () => stopPreview(el));
    }
  });
}
renderTabs(); renderWork();

// ---------- lightbox ----------
const lb = $("#lb"), lbv = $("#lbVideo");
let list = ALL, idx = 0, lastFocus = null;
function openReel(slug) {
  const r = bySlug[slug];
  if (!r) return;
  list = current === "all" ? ALL : ALL.filter(x => x.nicheId === current);
  if (!list.includes(r)) list = ALL;
  idx = list.indexOf(r);
  lastFocus = document.activeElement;
  paused = true;
  document.querySelectorAll(".reel video").forEach(v => v.pause());
  show();
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  $("#lbClose").focus();
}
function show() {
  const r = list[idx];
  lbv.poster = poster(r.slug);
  lbv.src = full(r.slug);
  lbv.play().catch(() => {});
  $("#lbTitle").textContent = tr(r.title);
  $("#lbNiche").textContent = `${tr(r.niche)} · ${tr(r.lang === "EN" ? "English" : "Arabic")} · ${tr(r.did)}`;
}
function closeReel() {
  lbv.pause(); lbv.removeAttribute("src"); lbv.load();
  lb.hidden = true;
  document.body.style.overflow = "";
  paused = false;
  onScreen.forEach(startPreview);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
const step = d => { idx = (idx + d + list.length) % list.length; show(); };
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open]");
  if (o) { e.preventDefault(); openReel(o.dataset.open); }
});
$("#lbClose").addEventListener("click", closeReel);
$("#lbPrev").addEventListener("click", () => step(-1));
$("#lbNext").addEventListener("click", () => step(1));
lb.addEventListener("click", e => { if (e.target === lb) closeReel(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeReel();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});

// ---------- FAQ ----------
const renderFaq = () => { $("#faqList").innerHTML = FAQ.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(tr(f[0]))}</summary><p>${esc(tr(f[1]))}</p></details>`).join(""); };
renderFaq();

// ---------- contact ----------
const renderNiches = () => { const s = $("#fNiche"), was = s.value; s.innerHTML = ["Not sure yet", ...NICHES.map(n => n.name), "Something else"].map(n => `<option value="${esc(n)}">${esc(tr(n))}</option>`).join(""); if (was) s.value = was; };
renderNiches();
document.querySelectorAll("[data-pkg]").forEach(a => a.addEventListener("click", () => { $("#fPkg").value = a.dataset.pkg; }));

const renderContacts = () => {
const contacts = [];
if (CONFIG.calendly) contacts.push(`<a href="${esc(CONFIG.calendly)}" target="_blank" rel="noopener"><span>${tr("Book a call")}</span><b>${tr("Pick a time →")}</b></a>`);
if (CONFIG.email) contacts.push(`<a href="mailto:${esc(CONFIG.email)}"><span>${tr("Email")}</span><b>${esc(CONFIG.email)}</b></a>`);
if (CONFIG.whatsapp) contacts.push(`<a href="https://wa.me/${esc(CONFIG.whatsapp)}" target="_blank" rel="noopener"><span>WhatsApp</span><b>+${esc(CONFIG.whatsapp)}</b></a>`);
if (CONFIG.instagram) contacts.push(`<a href="https://instagram.com/${esc(CONFIG.instagram)}" target="_blank" rel="noopener"><span>Instagram</span><b>@${esc(CONFIG.instagram)}</b></a>`);
$("#contacts").innerHTML = contacts.join("");
};
renderContacts();

$("#brief").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const body = `Name: ${f.name.value}\nEmail: ${f.email.value}\nVideo type: ${f.type.value}\nPackage: ${f.package.value}\nDeadline: ${f.deadline.value}\nNiche: ${f.niche.value}\n\n${f.message.value}`;
  if (CONFIG.email) {
    $("#formNote").textContent = `${tr("If your email app didn't open, send your message to")} ${CONFIG.email}`;
    location.href =`mailto:${CONFIG.email}?subject=${encodeURIComponent("New project from " + f.name.value)}&body=${encodeURIComponent(body)}`;
  } else if (CONFIG.whatsapp) {
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
  } else {
    $("#formNote").textContent = "Contact details are not set yet. Add them in js/app.js (CONFIG).";
  }
});

// ---------- showreel ----------
const srv = $(".sr-phone video"), srb = $(".sr-sound");
srb.addEventListener("click", () => {
  srv.muted = !srv.muted;
  if (!srv.muted) { srv.currentTime = 0; srv.play().catch(() => {}); }
  renderSound();
});
const renderSound = () => { srb.textContent = tr(srv.muted ? "Sound on" : "Sound off"); };
renderSound();

// ---------- sticky call to action (phones) ----------
const sticky = $("#stickyCta");
if ("IntersectionObserver" in window) {
  const seen = new Set();
  const heroCta = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    sticky.classList.toggle("hide", seen.size > 0);
  }, { threshold: 0 });
  heroCta.observe($(".hero .ctas")); heroCta.observe($("#contact"));
}

// ---------- nav ----------
const menuBtn = $("#menuBtn"), links = $("#links");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
links.addEventListener("click", e => { if (e.target.closest("a")) { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
addEventListener("lang", () => { renderTabs(); renderWork(); renderFaq(); renderNiches(); renderContacts(); renderSound(); });
}
