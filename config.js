/* ✏️ Dada ji ki details yahan badlo. [ ] wali jagah par asli baat likho. */
const CONFIG = {
  name: "Subedar",
  roleLeft: "Singh",
  roleRight: "Yadav",
  status: "Aapki yaad hamesha saath hai.",
  // about: "Dada ji, aapka pyaar aur aashirwad hamesha hamare saath rahega.",

  photo: "image/subedar.png",          // dada ji ki transparent PNG, e.g. "image/dada.png"
  logoImage: "",

  nav: [
    { label: "Sanskar",   href: "#services" },
    { label: "Tasveerein", href: "#portfolio" },
    { label: "Yaadein",   href: "projects.html" },
    { label: "Jeevan",    href: "about.html" },
    { label: "Shraddhanjali", href: "#contact" },
    { label: "Shraddhanjali Page", href: "shraddhanjali.html" },
  ],
  resume: { label: "Jeevan Parichay", href: "about.html" },
  cta:    { label: "Shraddhanjali Dein", href: "#contact" },

  clients: ["Pyaar", "Sanskar", "Mehnat", "Imaandari", "Aashirwad", "Parivaar"],
  glowColor: "#c9b458",

  servicesTitle: "Jo aapne humein sikhaya",
  services: [
    { title: "Sanskar", tagline: "Badon ka aadar, chhoton ko pyaar.", desc: "[Dada ji ne kaunse sanskar sikhaye, yahan likho.]", tags: ["Aadar", "Vinamrata"], links: [1, 2, 3] },
    { title: "Mehnat", tagline: "Har kaam poori lagan se.", desc: "[Unki mehnat ka koi kissa likho.]", tags: ["Lagan", "Anushasan"], links: [0, 2, 3] },
    { title: "Imaandari", tagline: "Sachchai ka raasta.", desc: "[Unki imaandari ki koi baat likho.]", tags: ["Sach", "Bharosa"], links: [0, 1, 3] },
    { title: "Parivaar", tagline: "Sabko saath lekar chalna.", desc: "[Parivaar ke liye unhone kya kiya, likho.]", tags: ["Ekta", "Pyaar"], links: [0, 1, 2] }
  ],

  galleryTitle: "Yaadgar tasveerein",
  gallery: [
  { src: "https://res.cloudinary.com/doczpattu/image/upload/v1798293014/WhatsApp_Image_2026-12-26_at_7.18.38_PM_2_kuzira.jpg", title: "Puja path" },
  { src: "https://res.cloudinary.com/doczpattu/image/upload/v1798293016/WhatsApp_Image_2026-12-26_at_7.18.37_PM_1_cqxaod.jpg", title: "Parivaar ke saath" },
  { src: "https://res.cloudinary.com/doczpattu/image/upload/v1798297808/WhatsApp_Image_2026-12-26_at_8.39.01_PM_beiajr.jpg", title: "Dada with son" },
  { src: "https://res.cloudinary.com/doczpattu/image/upload/v1798291863/IMG_20261223_221041_663.jpg_erjjas.jpg", title: "Resto" },
],

  videoTitle: "Unki awaaz, unke pal",
  videos: [
    { title: "Yaadgar pal", src: "video/yaad1.mp4", poster: "" },
    { title: "Parivaar ke saath", src: "video/yaad2.mp4", poster: "" }
  ],

  footer: {
    marquee: "Aap hamesha yaad aayenge",
    ask: "Dada ji ki koi yaad share karein.",
    email: "roushanyadav086@gmail.com",
    status: "Om Shanti",
    socials: [{ label: "Instagram", href: "#" }, { label: "Facebook", href: "#" }]
  },

  /* n me number bharo; sab 0 rahe to ye section chhup jayega */
  stats: [
    { n: 3, suffix: "", label: "Sons" },
    { n: 2, suffix: "", label: "Daughters" },
    { n: 9, suffix: "", label: "Grandchildren" },
    { n: 14, suffix: "", label: "Years of farm duty" }
  ],

  testimonialsTitle: "Parivaar ki yaadein",
  testimonials: [
    { text: "[Parivaar ke kisi sadasya ki yaad yahan likho.]", name: "Naam", role: "Beta / Beti", photo: "" },
    { text: "[Dusri yaad yahan likho.]", name: "Naam", role: "Pota / Poti", photo: "" }
  ],

  contact: {
    title: "Shraddhanjali",
    text: "Dada ji se judi koi yaad ya shraddhanjali ke do shabd humein bhejiye.",
    endpoint: "", accessKey: "",
    whatsapp: "916209188450",
    budgets: ["Aapka rishta", "Parivaar", "Rishtedaar", "Dost / Padosi"]
  },

  projectsIntro: "Dada ji ki zindagi ke kuch khaas padaav. Click karke poori kahani padhiye.",
  projects: ["Bachpan", "Jawani", "Parivaar", "Dada ji ke roop mein"].map((t, i) => ({
    title: t, category: "Jeevan", year: "[Saal]", client: "[Jagah]", role: "", duration: "", tools: [], tags: ["Yaadein"],
    cover: `image/jeevan${i + 1}.jpg`, images: [], short: "[Is padaav ke baare mein ek line.]",
    bio: "[Poori kahani yahan likho.]", challenge: "[Mushkil waqt]", solution: "[Unhone kya kiya]", result: "[Humne kya seekha]", link: ""
  })),

  profile: {
    fullName: "Shree Subedar Singh Yadav", location: "Nati, kaimur(Bihar)", email: "", phone: "",
    born: "Around 1933", died: "16 December 2026",
    languages: [{ name: "Hindi", level: "Mother tongue" }],
    availability: "Forever in our hearts",
    intro: "Shree Subedar Singh Yadav, our beloved grandfather, was born around 1933, when birth records were often not kept accurately.",
    story: [
      "He was a strong and fearless man who did a great deal of wrestling in his younger days. He could swim even during floods.",
      "He worked hard as a farmer and served for seven years on duty at a farm near his village, at Muthani. He worked until the age of 60 and then received his pension for 33 years.",
      "He achieved a lot in his life, and for our family there was no one like him."
    ],
    skills: [{ name: "Wrestling", level: 100 }, { name: "Swimming", level: 100 }, { name: "Farming", level: 100 }],
    tools: ["Fearless", "Hardworking", "Strong"],
    journey: [
      { year: "Around 1933", title: "Birth", text: "Exact date not known." },
      { year: "Youth", title: "Wrestler", text: "Known for his pehelwani and courage." },
      { year: "14 years", title: "Farm duty", text: "Served at a farm near the village, at Muthani." },
      { year: "Age 60", title: "Retirement", text: "Received his pension for 33 years." },
      { year: "16 Dec 2026", title: "Final journey", text: "Om Shanti." }
    ],
    interests: [{ icon: "🤼", title: "Wrestling", text: "Pehelwani in his younger days." }, { icon: "🌊", title: "Swimming", text: "He could swim even in floods." }, { icon: "🌾", title: "Farming", text: "Hard work in the fields." }]
  }
};

/* HTML me pehle se likhe English words badalne ke liye (design wahi rehta hai) */
document.addEventListener('DOMContentLoaded', () => {
  const q = s => document.querySelector(s);
  const set = (s, t) => document.querySelectorAll(s).forEach(e => e.textContent = t);
  const big = (el, word) => el.innerHTML = [...word].map((c, i) => `<span class="ch" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  /* lamba naam screen me fit ho */
  document.head.insertAdjacentHTML('beforeend', '<style>.name{font-size:clamp(24px,6.6vw,118px)!important}@media(max-width:820px){.name{font-size:7vw!important}}</style>');

  if (q('#scene')) {
    // set('#portfolio .head .btn-solid', 'Saari yaadein dekhein →');
    set('#cWa', 'WhatsApp par bhejein ↗');
    set('.sub', 'Shraddhanjali bhejein');
    q('[name=message]').placeholder = 'Apni yaad ya shraddhanjali likhein...';
    const wa = `https://wa.me/${CONFIG.contact.whatsapp}?text=${encodeURIComponent('Dada ji ko shraddhanjali: ')}`;
    ['#wa', '#cWa'].forEach(s => q(s) && (q(s).href = wa));
    if (CONFIG.stats.every(x => !x.n)) q('.stats').style.display = 'none';
  }
  if (q('#zig')) {
    document.title = `Yaadein – ${CONFIG.name}`;
    big(q('#h1'), 'Yaadein');
    set('.go', 'Kahani padhein ↗');
    set('#fcta', 'Shraddhanjali dein ↗');
    /* detail page ke labels */
    const map = { Client: 'Jagah', '01 · Challenge': '01 · Mushkil', '02 · Solution': '02 · Himmat', '03 · Result': '03 · Seekh', 'Start a similar project': 'Shraddhanjali dein' };
    new MutationObserver(() => {
      document.querySelectorAll('#dtin small, #dtin .trio b, #dtin a.btn-solid').forEach(e => map[e.textContent] && (e.textContent = map[e.textContent]));
      const n = q('#dtin .nxt');
      if (n && n.firstChild.textContent === 'Next project') n.firstChild.textContent = 'Agla padaav';
    }).observe(q('#dtin'), { childList: true });
  }
  if (q('#journey')) {
    big(q('#h1'), 'Dada Ji');
    const h = document.querySelectorAll('h2');
    ['Unki kahani', 'Unke gun', 'Jeevan yatra', 'Unke shauk'].forEach((t, i) => h[i] && (h[i].textContent = t));
    set('.acts .btn-solid', 'Yaadein dekhein');
    q('.acts .btn-solid').href = 'projects.html';
    set('.acts .btn-ghost', 'Shraddhanjali dein');
  }
});
