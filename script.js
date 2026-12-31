/* =====================================================================
   EDIT THIS BLOCK — all invitation content lives here (Gujarati + English)
   ===================================================================== */
const CONFIG = {
  defaultLang: "en",                          // "gu" or "en" (guests can switch; also ?lang=en)
  monogram: "AJ",
  groom: { gu: "જીત", en: "Jeet" },
  bride: { gu: "અવનિ", en: "Avani" },
  countdownISO: "2027-01-25T08:00:00+05:30",  // countdown target: change this to adjust the timer
  weddingISO: "2027-01-26T18:15:00+05:30",    // Hast Melap (used for the calendar entry)
  calendarStartISO: "2027-01-26T14:00:00+05:30", // calendar entry starts at Jaan Prasthan
  whatsappNumber: "919408510009",             // RSVP number (country code, no + or spaces). Please verify.

  date: {
    gu: "તા. ૨૬-૧-૨૦૨૭ મંગળવાર",
    en: "Tuesday, 26 January 2027"
  },
  samvat: {
    gu: "વિક્રમ સંવત ૨૦૮૩ · પોષ વદ પાંચમ",
    en: "Vikram Samvat 2083 · Posh Vad Panchami"
  },
  place: { gu: "સાઉથ બોપલ, અમદાવાદ", en: "South Bopal, Ahmedabad" },

  blessing: {
    gu: "શ્રી હિંગળાજ માતાજીની અસીમ કૃપાથી અને વડીલોના આશીર્વાદથી",
    en: "By the boundless grace of Shri Hinglaj Mataji and the blessings of our elders"
  },
  groomParents: {
    gu: "અ.સૌ. અંજનાબેન તથા શ્રી ગૌતમભાઈ કાન્તિલાલ ખત્રી",
    en: "Smt. Anjnaben & Shri Gautambhai Kantilal Khatri"
  },
  brideParents: {
    gu: "અ.સૌ. નેહાબેન તથા શ્રી મનોજકુમાર નવિનચંદ્ર ખત્રી",
    en: "Smt. Nehaben & Shri Manojkumar Navinchandra Khatri"
  },
  inviteText: {
    gu: "સાથે સંવત ૨૦૮૩ ના પોષ વદ પાંચમના રોજ નિરધાર્યા છે.",
    en: "Their wedding is fixed for Posh Vad Panchami, Vikram Samvat 2083."
  },

  venues: [
    {
      tag: { gu: "૨૫ જાન્યુઆરી ૨૦૨૭", en: "25 January 2027" },
      name: { gu: "અમારું નિવાસ સ્થાન", en: "Our residence" },
      line: { gu: "માંગલિક કાર્યો", en: "Ceremonies" },
      address: {
        gu: "જી-૫૦૧, મહાદેવ લેવીશ, ભાગવત બંગલોઝ સામે, સ્કાયસોલ પાસે, આરોહી ક્લબ રોડ, સાઉથબોપલ, અમદાવાદ - ૩૮૦૦૫૮.",
        en: "G-501, Mahadev Levish, opposite Bhagvat Bungalows, near Skysol, Arohi Club Road, South Bopal, Ahmedabad - 380058."
      },
      mapQuery: "Mahadev Levish, Arohi Club Road, South Bopal, Ahmedabad 380058"
    }
  ],

  days: [
    {
      date: { gu: "સોમવાર · તા. ૨૫-૧-૨૦૨૭", en: "Monday · 25 January 2027" },
      title: { gu: "સ્નેહબંધન પ્રસંગે માંગલિક કાર્યો", en: "Auspicious Events" },
      sub: { gu: "વિક્રમ સંવત ૨૦૮૩ ના પોષ વદ ચોથ", en: "Posh Vad Chauth · Vikram Samvat 2083" },
      venue: 0,
      events: [
        { icon: "🪔", name: { gu: "શ્રી ગણેશ સ્થાપન", en: "Shri Ganesh Sthapan" }, time: { gu: "સવારે ૮-૦૦ કલાકે", en: "8:00 AM" } },
        { icon: "🏺", name: { gu: "શ્રી મંડપ મુહૂર્ત", en: "Shri Mandap Muhurat" }, time: { gu: "સવારે ૮-૩૦ કલાકે", en: "8:30 AM" } },
        { icon: "🔥", name: { gu: "ગ્રહશાંતિ", en: "Grah Shanti" }, time: { gu: "સવારે ૯-૦૦ કલાકે", en: "9:00 AM" } },
        { icon: "🍽️", name: { gu: "ભોજન સમારંભ", en: "Bhojan Samarambh (lunch)" }, time: { gu: "બપોરે ૧૧-૩૦ કલાકે", en: "11:30 AM" } },
        { icon: "🌼", name: { gu: "હલ્દી", en: "Haldi" }, time: { gu: "બપોરે ૪-૦૦ કલાકે", en: "4:00 PM" } }
      ]
    }
  ],

  hosts: {
    gu: ["શ્રી ગૌતમભાઈ કાન્તિલાલ ખત્રી", "અ.સૌ. અંજનાબેન ગૌતમભાઈ ખત્રી"],
    en: ["Shri Gautambhai Kantilal Khatri", "Smt. Anjnaben Gautambhai Khatri"]
  },
  kin: {
    gu: [
      ["શ્રી કાન્તિલાલ રણછોડદાસ ખત્રી", "સ્વ. રમાગૌરી કાન્તિલાલ ખત્રી", "કુ. ગીતાબેન કાન્તિલાલ ખત્રી"],
      ["શ્રી વિરેનભાઈ કાન્તિલાલ ખત્રી", "અ.સૌ. પૌલોમીબેન વિરેનભાઈ ખત્રી", "શ્રી દર્શિલ વિરેનભાઈ ખત્રી"],
      ["અ.સૌ. નિકિતાબેન જૈમિનકુમાર ભગત", "શ્રી જૈમિનકુમાર રામચંદ્ર ભગત"]
    ],
    en: [
      ["Shri Kantilal Ranchhoddas Khatri", "Late Smt. Ramagauri Kantilal Khatri", "Ku. Gitaben Kantilal Khatri"],
      ["Shri Virenbhai Kantilal Khatri", "Smt. Paulomiben Virenbhai Khatri", "Shri Darshil Virenbhai Khatri"],
      ["Smt. Nikita Jaiminkumar Bhagat", "Shri Jaiminkumar Ramchandra Bhagat"]
    ]
  },
  tahuko: {
    gu: "અમારા મામાના લગનમાં જલુલ જલુલથી આવજો.. હોં...",
    en: "Please come to our Mama's wedding with great joy!",
    by: { gu: "કાર્વિક, પૂર્વિક", en: "Karvik, Purvik" }
  },

  // Photos of the printed kankotri (not shown on the page at the moment)
  cards: [
    { src: "assets/cover-clean.jpg",            cap: { gu: "આમંત્રણ કવર", en: "Invitation cover" } },
    { src: "assets/card-wedding.jpg",     cap: { gu: "શુભ વિવાહ", en: "Wedding page" } },
    { src: "assets/card-prewedding.jpg",  cap: { gu: "માંગલિક કાર્યો", en: "ceremonies" } },
    { src: "assets/card-envelope.jpg",    cap: { gu: "પરબીડિયું", en: "Envelope" } }
  ]
};

/* Interface text (Gujarati / English) */
const UI = {
  gu: {
    tapTo: "ખોલવા", tapOpen: "ટેપ કરો",
    open: "આમંત્રણ ખોલો", nHome: "મુખ્ય", nEvents: "કાર્યક્રમ", nVenue: "સ્થળ", nFamily: "પરિવાર", nCard: "કંકોત્રી", nRsvp: "હાજરી",
    shloka1: "॥ શ્રી ગણેશાય નમઃ ॥", shloka2: "॥ ૐ માં ૐ ॥",
    shubhVivah: "॥ શુભ વિવાહ ॥", shubhLagan: "ના શુભ લગ્ન",
    seeEvents: "કાર્યક્રમ જુઓ", seeVenue: "સ્થળ અને નકશો",
    sonOf: "ના સુપુત્ર", daughterOf: "ની સુપુત્રી",
    cdEyebrow: "શુભ ઘડી નજીક આવી રહી છે", cdTitle: "માંગલિક કાર્યો સુધીનો સમય",
    days: "દિવસ", hours: "કલાક", mins: "મિનિટ", secs: "સેકન્ડ",
    addCal: "કૅલેન્ડરમાં ઉમેરો", share: "આમંત્રણ શેર કરો", copied: "✓ લિંક કૉપી થઈ",
    evEyebrow: "સ્નેહબંધન પ્રસંગે", evTitle: "માંગલિક કાર્યો",
    veEyebrow: "પધારવાનું સ્થળ", veTitle: "શુભ સ્થળ", veSub: "નકશો ખોલવા QR સ્કેન કરો અથવા બટન દબાવો.",
    mapBtn: "↗ મેપ મેળવો", scan: "Google Maps માં ખોલવા સ્કેન કરો",
    faEyebrow: "સ્નેહભર્યું આમંત્રણ", inviters: "નિમંત્રક", snehadhin: "લિ. સ્નેહાધીન", tahuko: "ટહુકો",
    kcEyebrow: "છાપેલ આમંત્રણ", kcTitle: "અમારી કંકોત્રી", kcSub: "મોટું જોવા ફોટા પર ટેપ કરો.",
    rsEyebrow: "આપની હાજરી", rsTitle: "હાજરી જણાવો", rsSub: "WhatsApp પર તૈયાર સંદેશ ખુલશે.",
    fName: "આપનું નામ", fCount: "કેટલા વ્યક્તિ", fAttend: "હાજરી", fYes: "આનંદથી પધારીશું", fNo: "દુઃખ સાથે આવી શકીશું નહીં",
    fMsg: "આશીર્વાદ / સંદેશ (વૈકલ્પિક)", fSend: "WhatsApp પર મોકલો",
    footLine: "આપની ઉપસ્થિતિ અમારા આનંદને બમણો કરશે.",
    intro: "શ્રી ગૌતમભાઈ ખત્રી તથા અ.સૌ. અંજનાબેન ખત્રી તેમના સુપુત્ર જીતના માંગલિક કાર્યોમાં આપની ઉપસ્થિતિ અને આશીર્વાદ માટે સ્નેહભર્યું આમંત્રણ પાઠવે છે.",
    hello: "સ્નેહી શ્રી {n},", langBtn: "EN", title: "શુભ વિવાહ · {n}",
    rsvpYes: "નમસ્તે! હું {n} ({c} વ્યક્તિ). {g} અને {b} ના શુભ લગ્નમાં આનંદથી પધારીશું.",
    rsvpNo: "નમસ્તે! હું {n}. દુઃખ સાથે {g} અને {b} ના શુભ લગ્નમાં આવી શકીશું નહીં, પરંતુ અમારા આશીર્વાદ સદા સાથે છે."
  },
  en: {
    tapTo: "Tap to", tapOpen: "Open",
    open: "Open the invitation", nHome: "Home", nEvents: "Events", nVenue: "Venue", nFamily: "Family", nCard: "Kankotri", nRsvp: "RSVP",
    shloka1: "॥ Shri Ganeshaya Namah ॥", shloka2: "॥ Om Maa Om ॥",
    shubhVivah: "Shubh Vivah", shubhLagan: "weds",
    seeEvents: "See the events", seeVenue: "Venue & map",
    sonOf: "their son", daughterOf: "their daughter",
    cdEyebrow: "The auspicious hour draws near", cdTitle: "Time until Auspicious Events",
    days: "Days", hours: "Hours", mins: "Minutes", secs: "Seconds",
    addCal: "Add to calendar", share: "Share invitation", copied: "✓ Link copied",
    evEyebrow: "On the joyous occasion", evTitle: "Auspicious Events",
    veEyebrow: "How to reach us", veTitle: "Venue", veSub: "Scan the QR code or tap the button to open the map.",
    mapBtn: "↗ Get directions", scan: "Scan to open in Google Maps",
    faEyebrow: "With love", inviters: "Hosts", snehadhin: "With warm regards", tahuko: "Tahuko · little voices",
    kcEyebrow: "The printed card", kcTitle: "Our kankotri", kcSub: "Tap a page to view it larger.",
    rsEyebrow: "Will you join us?", rsTitle: "RSVP", rsSub: "A ready message will open in WhatsApp.",
    fName: "Your name", fCount: "Number of guests", fAttend: "Attendance", fYes: "Joyfully attending", fNo: "Regretfully unable to attend",
    fMsg: "Blessings / message (optional)", fSend: "Send on WhatsApp",
    footLine: "Your presence will double our joy.",
    intro: "Mr. Gautam Khatri & Mrs. Anjana Khatri cordially request the honour of your presence and blessings at the pre wedding Auspicious ceremonies of their beloved son Jeet.",
    hello: "Dear {n},", langBtn: "ગુ", title: "Shubh Vivah · {n}",
    rsvpYes: "Hello! This is {n} ({c} guest/s). We will joyfully attend the wedding of {g} and {b}.",
    rsvpNo: "Hello! This is {n}. We regret we can't attend the wedding of {g} and {b}, but our blessings are with you."
  }
};
/* ===================================================================== */

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const guest = (params.get("to") || params.get("guest") || "").trim().slice(0, 60);
const wed = new Date(CONFIG.weddingISO);

let lang = params.get("lang") || localStorage.getItem("lang") || CONFIG.defaultLang;
if (!UI[lang]) lang = "gu";

const L = (o) => (o && typeof o === "object" ? o[lang] : o);
const num = (v) => (lang === "gu" ? String(v).replace(/\d/g, (d) => "૦૧૨૩૪૫૬૭૮૯"[d]) : String(v));
const T = (k) => UI[lang][k];
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const chi = (p) => (lang === "gu" ? "" : "") + L(p);
const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const pairNames = () => `${L(CONFIG.groom)} ❖ ${L(CONFIG.bride)}`;

/* ---------- Render everything that depends on language ---------- */
function render() {
  document.documentElement.lang = lang;
  document.title = fill(T("title"), { n: `${L(CONFIG.groom)} & ${L(CONFIG.bride)}` });
  $$("[data-t]").forEach((el) => (el.textContent = T(el.dataset.t)));
  // Language button: round flag of the language you will switch TO + its label
  const FLAGS = {
    // shown while the page is Gujarati -> switch to English (UK flag)
    gu: '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="60" height="30" fill="#012169"/><path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" stroke-width="2"/><path d="M30 0V30M0 15H60" stroke="#fff" stroke-width="10"/><path d="M30 0V30M0 15H60" stroke="#C8102E" stroke-width="6"/></svg>',
    // shown while the page is English -> switch to Gujarati (India flag)
    en: '<svg viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="30" height="6.67" fill="#FF9933"/><rect y="6.67" width="30" height="6.66" fill="#fff"/><rect y="13.33" width="30" height="6.67" fill="#138808"/><circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".6"/><circle cx="15" cy="10" r=".5" fill="#000080"/></svg>'
  };
  $$("[data-lang-toggle]").forEach((b) => {
    b.innerHTML = `<span class="flag">${FLAGS[lang]}</span><span class="lang-txt">${T("langBtn")}</span>`;
  });


  $("#heroIntro").textContent = T("intro");
  if (guest) {
    const hello = fill(T("hello"), { n: guest });
    $("#heroGuest").textContent = hello; $("#heroGuest").hidden = false;
  }

  // Events timeline
  $("#eventDays").innerHTML = CONFIG.days.map((d) => `
    <article class="day jh">
      <svg class="cusp" aria-hidden="true"><use href="#cusp"/></svg>
      <header class="day-head">
        <p class="day-date">${L(d.date)}</p>
        <h3>${L(d.title)}</h3>
        <p class="day-sub">${L(d.sub)}</p>
        <a class="day-place" href="#venue${d.venue}">📍 ${L(CONFIG.venues[d.venue].name)}</a>
      </header>
      <ol class="tl">${d.events.map((e) => `
        <li><span class="ic" aria-hidden="true">${e.icon}</span>
          <div><h4>${L(e.name)}</h4><p class="t">${L(e.time)}</p>${e.note ? `<p class="note">${L(e.note)}</p>` : ""}</div>
        </li>`).join("")}
      </ol>
    </article>`).join("");

  // Venues + QR
  $("#venueCards").innerHTML = CONFIG.venues.map((v, i) => `
    <div class="venue jh" id="venue${i}">
      <svg class="cusp" aria-hidden="true"><use href="#cusp"/></svg>
      <p class="tag">${L(v.tag)}</p>
      <h3>${L(v.name)}</h3>
      <p class="vline">${L(v.line)}</p>
      <p class="addr">${L(v.address)}</p>
      <div class="qr" id="qr${i}"></div>
      <a class="btn" target="_blank" rel="noopener" href="${mapUrl(v.mapQuery)}">${T("mapBtn")}</a>
    </div>`).join("");
  if (window.QRCode) {
    CONFIG.venues.forEach((v, i) =>
      new QRCode($("#qr" + i), { text: mapUrl(v.mapQuery), width: 150, height: 150, colorDark: "#5a1a16", colorLight: "#ffffff" }));
  }

  // Family
  $("#hosts").innerHTML = CONFIG.hosts[lang].map((h) => `<p>${h}</p>`).join("");
  $("#kin").innerHTML = CONFIG.kin[lang].map((col) => `<div>${col.map((n) => `<p>${n}</p>`).join("")}</div>`).join("");
  $("#tahukoText").textContent = "“" + L(CONFIG.tahuko) + "”";
  $("#tahukoBy").textContent = "— " + L(CONFIG.tahuko.by);
}

/* ---------- Countdown ---------- */
function tick() {
  let s = Math.max(0, Math.floor((new Date(CONFIG.countdownISO) - Date.now()) / 1000));
  const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
  ["cdD", "cdH", "cdM", "cdS"].forEach((id, i) => ($("#" + id).textContent = num(String(v[i]).padStart(2, "0"))));
}
tick();
setInterval(tick, 1000);

/* ---------- Calendar (.ics) ---------- */
$("#calBtn")?.addEventListener("click", () => {
  const f = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const start = new Date(CONFIG.calendarStartISO);
  const end = new Date(wed.getTime() + 4 * 36e5);
  const esc = (s) => s.replace(/[,;]/g, "\\$&");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT",
    `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
    `SUMMARY:${esc(`Wedding of ${CONFIG.groom.en} & ${CONFIG.bride.en}`)}`,
    `LOCATION:${esc(CONFIG.venues[0].address.en)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "wedding.ics"; a.click();
});

/* ---------- Share ---------- */
$("#shareBtn")?.addEventListener("click", async () => {
  const names = `${L(CONFIG.groom)} & ${L(CONFIG.bride)}`;
  const data = { title: fill(T("title"), { n: names }), text: L(CONFIG.date), url: location.href };
  if (navigator.share) { try { await navigator.share(data); } catch (_) {} }
  else { await navigator.clipboard.writeText(location.href); $("#shareBtn").textContent = T("copied"); }
});

/* ---------- Language toggle ---------- */
$$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => {
  lang = lang === "gu" ? "en" : "gu";
  localStorage.setItem("lang", lang);
  render();
  observeReveals();
}));

/* ---------- Music ---------- */
const bgm = $("#bgm"), mbtn = $("#musicBtn");
const mtoast = $("#musicToast");
let mtoastTimer;
function musicToast(on) {
  mtoast.textContent = on ? "Music on" : "Music off";
  mtoast.classList.add("show");
  clearTimeout(mtoastTimer);
  mtoastTimer = setTimeout(() => mtoast.classList.remove("show"), 2000);
}
mbtn.onclick = () => {
  if (bgm.paused) { bgm.play().then(() => { mbtn.classList.add("playing"); musicToast(true); }).catch(() => {}); }
  else { bgm.pause(); mbtn.classList.remove("playing"); musicToast(false); }
};

/* ---------- Tap to open ---------- */
const tapGate = $("#tapGate");
document.body.classList.add("locked");
$("#tapBtn").addEventListener("click", () => {
  tapGate.classList.add("opening");
  document.body.classList.remove("locked");
  scrollTo(0, 0);
  // Start music if a file is available (browsers allow it after a tap)
  bgm.play().then(() => { mbtn.hidden = false; mbtn.classList.add("playing"); }).catch(() => {});
  setTimeout(() => tapGate.remove(), 1600);
});

/* ---------- Nav, reveal, petals ---------- */
const nav = $("#nav");
nav.classList.add("show");

const io = new IntersectionObserver((es) => es.forEach((x) => {
  if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); }
}), { threshold: 0.1 });
function observeReveals() { $$(".reveal:not(.in)").forEach((el) => io.observe(el)); }

const pet = $("#petals");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("i");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = 10 + Math.random() * 10 + "s";
    p.style.animationDelay = -Math.random() * 15 + "s";
    p.style.opacity = 0.35 + Math.random() * 0.4;
    pet.appendChild(p);
  }
}

render();
observeReveals();

// Deep links (#venue etc.): re-scroll once fonts have loaded
if (location.hash && location.hash !== "#") {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) {
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => target.scrollIntoView());
    addEventListener("load", () => target.scrollIntoView(), { once: true });
  }
}
