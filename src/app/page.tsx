'use client';

import React, { useEffect, useMemo, useState } from "react";

// ✅ Single‑file interactive landing that you can drop into a Next.js/React app
// TailwindCSS recommended. No external deps. Mobile‑first. Bilingual (English/Nepali).
// Replace WHATSAPP_PHONE with your number (no '+').
// Deploy fast on Vercel/Netlify or GitHub Pages (CRA/Vite).

const WHATSAPP_PHONE = "919749287884"; // set by user (+91 97492 87884)

// 👇 Replace these with your actual filenames inside /public/gallery
const gallery = [
  "/gallery/cover.jpg",
  "/gallery/room1.jpg",
  "/gallery/room2.jpg",
  "/gallery/bathroom1.jpg",
  "/gallery/view1.jpg",
];

export default function HomestayOSLanding() {
  const [lang, setLang] = useState<"en" | "ne">("en");
  const [ownerName, setOwnerName] = useState("");
  const [propertyName, setPropertyName] = useState("");
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  // Revenue Calculator state
  const [rooms, setRooms] = useState(6);
  const [occ, setOcc] = useState(0.45); // 45%
  const [adr, setAdr] = useState(2400); // ₹
  const [commission, setCommission] = useState(0.15); // 15%
  const [ops, setOps] = useState(25000); // monthly ops cost

  // Audit checklist state
  const auditSections: { key: string; items: { id: string; k: string }[] }[] = [
    {
      key: "digitalStack",
      items: [
        { id: "gmb", k: "gmb" },
        { id: "mapsPin", k: "mapsPin" },
        { id: "photos", k: "photos" },
        { id: "copy", k: "copy" },
      ],
    },
    {
      key: "booking",
      items: [
        { id: "otas", k: "otas" },
        { id: "directSite", k: "directSite" },
        { id: "payments", k: "payments" },
        { id: "reviews", k: "reviews" },
      ],
    },
    {
      key: "ops",
      items: [
        { id: "sop", k: "sop" },
        { id: "staffing", k: "staffing" },
        { id: "inventory", k: "inventory" },
        { id: "calendar", k: "calendar" },
      ],
    },
    {
      key: "docs",
      items: [
        { id: "tradeLicense", k: "tradeLicense" },
        { id: "homestayReg", k: "homestayReg" },
        { id: "gst", k: "gst" },
        { id: "safety", k: "safety" },
      ],
    },
  ];
  const [audit, setAudit] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const url = new URL(window.location.href);
    const n = url.searchParams.get("name");
    const p = url.searchParams.get("homestay");
    const l = url.searchParams.get("lang") as "en" | "ne" | null;
    if (n) setOwnerName(n);
    if (p) setPropertyName(p);
    if (l) setLang(l);
  }, []);

  const strings = useMemo(() => ({
    en: {
      brand: "Lamahatta Homestay OS",
      hero_kicker: "Run it yourself. We supercharge you.",
      hero_title: "Bookings, website, staffing, and docs — handled.",
      hero_sub: "Stop leasing your future. Keep control. We set up the systems and send you guests.",
      cta_primary: "Get Free Audit",
      cta_secondary: "Free Website Setup",
      cta_whatsapp: "WhatsApp Now",
      nav_audit: "Audit",
      nav_calculator: "Revenue Calculator",
      nav_how: "How It Works",
      nav_pricing: "Pricing",
      nav_faq: "FAQ",
      personalize: (name: string, prop: string) =>
        name || prop ? `For ${prop || "your homestay"}${name ? ` — ${name}` : ""}` : "For Lamahatta homestays",

      // Sections
      how_title: "Our 5‑step system",
      how_steps: [
        { t: "Phone consult", d: "10 minutes to map your current state and bottlenecks." },
        { t: "Free audit", d: "We check Google Maps, photos, copy, pricing, OTA setup, and ops." },
        { t: "Free site", d: "You get a fast bilingual site with direct booking link + WhatsApp." },
        { t: "Staff & docs", d: "We help hire/train and align licenses, safety, and payments." },
        { t: "Growth loop", d: "Monthly playbooks: reviews → ranking → occupancy → revenue." },
      ],

      audit_title: "60‑point Homestay Audit (starter)",
      audit_desc:
        "Tick what you already have. We'll fill the gaps and email/WhatsApp the plan.",
      audit_sections: {
        digitalStack: "Digital basics",
        gmb: "Google Business Profile claimed & accurate",
        mapsPin: "Maps pin, address, phone verified",
        photos: "10+ bright photos (rooms, view, bathroom, food)",
        copy: "Clear copy: who it's for, what's unique, how to get here",

        booking: "Bookings engine",
        otas: "OTA listings (Booking, Airbnb, Goibibo) consistent",
        directSite: "Direct website with WhatsApp CTA",
        payments: "UPI/PG ready; advance policy set",
        reviews: "Review playbook after checkout",

        ops: "Operations",
        sop: "Daily SOP checklist printed",
        staffing: "Host + backup staff roster",
        inventory: "Linen & cleaning inventory system",
        calendar: "Unified calendar (OTAs + direct)",

        docs: "Documents",
        tradeLicense: "Trade license / local permissions",
        homestayReg: "Homestay registration",
        gst: "GST (if applicable) & invoicing",
        safety: "Fire/first‑aid checklist",
      },
      copy_summary: "Copy Summary",

      calc_title: "Revenue Uplift Calculator",
      calc_rooms: "Rooms",
      calc_occ: "Avg Occupancy",
      calc_adr: "Avg Daily Rate (₹)",
      calc_comm: "OTA Commission",
      calc_ops: "Ops Cost / month (₹)",
      calc_gross: "Gross (₹)",
      calc_fee: "OTA Fee (₹)",
      calc_net: "Net before Ops (₹)",
      calc_final: "Net after Ops (₹)",

      pricing_title: "Simple pricing",
      pricing_cards: [
        { h: "Starter", p: "₹0 upfront", b: ["Free audit", "Free bilingual site", "WhatsApp leads"], f: "We win when you win" },
        { h: "Growth", p: "10% of direct bookings", b: ["Review playbooks", "Monthly check‑in", "Photo/copy refresh"], f: "Cancel anytime" },
        { h: "Pro", p: "Custom", b: ["Staff hiring", "Docs & compliance", "Full portfolio mgmt"], f: "Tailored" },
      ],

      faq_title: "FAQs",
      faq: [
        { q: "Why not lease?", a: "Leasing gives away control and upside. Systems + training lets you keep both." },
        { q: "Is the website really free?", a: "Yes. We host simple sites cheaply; our upside is in growth revenue share." },
        { q: "Do you work beyond Lamahatta?", a: "Yes — Darjeeling, Kalimpong, Kurseong, Siliguri." },
      ],

      footer_cta: "Ready? Ping us on WhatsApp or call.",
      call: "Call",
      share: "Share",
      language: "नेपाली",
    },

    ne: {
      brand: "लामाहट्टा होमस्टे OS",
      hero_kicker: "आफैं चलाउनुहोस्, हामी बलियो बनाउँछौं।",
      hero_title: "बुकिङ, वेबसाइट, स्टाफ र कागजात — सबै सेटअप।",
      hero_sub:
        "भाडामा नदिनुहोस्, नियन्त्रण आफैं राख्नुहोस्। हामी प्रणाली बनाउँछौं र पाहुना पठाउँछौं।",
      cta_primary: "निःशुल्क अडिट",
      cta_secondary: "निःशुल्क वेबसाइट",
      cta_whatsapp: "व्हाट्सऐप गर्नुहोस्",
      nav_audit: "अडिट",
      nav_calculator: "राजस्व क्याल्कुलेटर",
      nav_how: "कसरी काम गर्छ",
      nav_pricing: "मूल्य",
      nav_faq: "प्रश्न",
      personalize: (name: string, prop: string) =>
        name || prop ? `${prop || "तपाईंको होमस्टे"} — ${name || ""}` : "लामाहट्टाका होमस्टेका लागि",

      how_title: "५ चरणको प्रणाली",
      how_steps: [
        { t: "फोन परामर्श", d: "१० मिनेटमा समस्या नक्सा।" },
        { t: "निःशुल्क अडिट", d: "गुगल म्याप्स, फोटो, कपी, मूल्य, OTA, अपरेशन जाँच।" },
        { t: "निःशुल्क वेबसाइट", d: "द्विभाषिक साइट + डायरेक्ट बुकिङ + WhatsApp CTA।" },
        { t: "स्टाफ र कागजात", d: "भर्ना/तालिम र लाइसेन्स/सुरक्षा मिलान।" },
        { t: "वृद्धि लुप", d: "रिभ्यु → रैंकिङ → ओक्युपेन्सी → राजस्व।" },
      ],

      audit_title: "६० बिन्दुको होमस्टे अडिट (स्टार्ट)",
      audit_desc: "जे छ ticking गर्नुहोस्। बाँकी हामी पूरा गर्छौं र योजना पठाउँछौं।",
      audit_sections: {
        digitalStack: "डिजिटल आधार",
        gmb: "Google Business Profile दाबी/सही",
        mapsPin: "म्याप्स पिन, ठेगाना, फोन भेरिफाइड",
        photos: "१०+ उज्याला फोटो (कोठा, दृश्य, बाथरूम, खाना)",
        copy: "स्पष्ट कपी: कसका लागि, के विशेष, कसरी आउँने",

        booking: "बुकिङ इन्जिन",
        otas: "OTA लिस्टिङ (Booking, Airbnb, Goibibo) मिलेको",
        directSite: "डायरेक्ट वेबसाइट + WhatsApp CTA",
        payments: "UPI/PG तयार; अग्रिम नीति",
        reviews: "चेकआउटपछि रिभ्यु प्लेबुक",

        ops: "अपरेशन",
        sop: "दैनिक SOP चेकलिस्ट",
        staffing: "होस्ट + ब्याकअप स्टाफ",
        inventory: "लिनेन/क्लिनिङ इन्वेन्टरी",
        calendar: "एकीकृत क्यालेन्डर (OTAs + direct)",

        docs: "कागजात",
        tradeLicense: "ट्रेड लाइसेन्स/स्थानीय अनुमति",
        homestayReg: "होमस्टे दर्ता",
        gst: "GST (लागु भएमा) र बिलिङ",
        safety: "आगो/फर्स्ट‑एड",
      },
      copy_summary: "सारांश कपी",

      calc_title: "राजस्व क्याल्कुलेटर",
      calc_rooms: "कोठा",
      calc_occ: "औसत ओक्युपेन्सी",
      calc_adr: "औसत दैनिक दर (₹)",
      calc_comm: "OTA कमीशन",
      calc_ops: "अपरेशन लागत/महिना (₹)",
      calc_gross: "सकल (₹)",
      calc_fee: "OTA शुल्क (₹)",
      calc_net: "अपरेशन अघि नेट (₹)",
      calc_final: "अपरेशन पछि नेट (₹)",

      pricing_title: "सरल मूल्य",
      pricing_cards: [
        { h: "स्टार्टर", p: "₹0 अग्रिम", b: ["निःशुल्क अडिट", "द्विभाषिक साइट", "WhatsApp लिड"], f: "तपाईं जित्दा हामी जित्छौं" },
        { h: "ग्रोथ", p: "डायरेक्ट बुकिङको 10%", b: ["रिभ्यु प्लेबुक", "मासिक चेक‑इन", "फोटो/कपी रिफ्रेस"], f: "कुनै पनि समय रोक्न मिल्छ" },
        { h: "प्रो", p: "कस्टम", b: ["स्टाफ भर्ना", "कागजात/कम्प्लायन्स", "पूर्ण पोर्टफोलियो"], f: "तपाईंसँग मिलाएर" },
      ],

      faq_title: "प्रश्न",
      faq: [
        { q: "किन भाडामा नदिने?", a: "भाडामा दिएर नियन्त्रण/अपसाइड गुम्छ। प्रणाली + तालिमले दुवै राख्छ।" },
        { q: "वेबसाइट साँच्चै निशुल्क?", a: "हो। हाम्रो अपसाइड ग्रोथमा revenue share हो।" },
        { q: "लामाहट्टा बाहिर?", a: "हो — दार्जिलिङ, कालिम्पोङ, कुरसेङ, सिलिगुडी।" },
      ],

      footer_cta: "तयार हुनु भयो? WhatsApp वा फोन गर्नुहोस्।",
      call: "फोन",
      share: "सेयर",
      language: "English",
    },
  }), []);

  // Computations
  const gross = Math.round(rooms * 30 * occ * adr);
  const fee = Math.round(gross * commission);
  const netBefore = gross - fee;
  const netFinal = netBefore - ops;

  const s = strings[lang];

  const whatsappMessage = encodeURIComponent("ou bhai call garata malai tyo website ko baray ma jannu cha.");

  const whatsappLink = `https://wa.me/${WHATSAPP_PHONE}?text=${whatsappMessage}`;

  const copyAuditSummary = async () => {
    const checked: string[] = [];
    auditSections.forEach(sec => {
      sec.items.forEach(it => {
        if (audit[it.id]) checked.push(s.audit_sections[it.k as keyof typeof s.audit_sections]);
      });
    });
    const summary = `${s.brand} — Audit for ${propertyName || "Homestay"}\n` +
      `Checked: ${checked.length}\n` + checked.map((c, i) => `${i + 1}. ${c}`).join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setShareStatus("Copied ✔");
      setTimeout(() => setShareStatus(null), 2000);
    } catch {
      setShareStatus("Copy failed");
      setTimeout(() => setShareStatus(null), 2000);
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: s.brand,
          text: `${s.personalize(ownerName, propertyName)} — ${s.hero_kicker}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus("Link copied ✔");
        setTimeout(() => setShareStatus(null), 2000);
      }
    } catch {}
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white text-gray-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-emerald-100">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="font-black tracking-tight text-xl">{s.brand}</div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#audit" className="hover:text-emerald-700">{s.nav_audit}</a>
            <a href="#calc" className="hover:text-emerald-700">{s.nav_calculator}</a>
            <a href="#how" className="hover:text-emerald-700">{s.nav_how}</a>
            <a href="#gallery" className="hover:text-emerald-700">{lang === "en" ? "Gallery" : "ग्यालरी"}</a>
            <a href="#pricing" className="hover:text-emerald-700">{s.nav_pricing}</a>
            <a href="#faq" className="hover:text-emerald-700">{s.nav_faq}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "ne" : "en")}
              className="px-3 py-1.5 rounded-full border border-emerald-200 text-xs hover:bg-emerald-50"
              aria-label="Toggle language"
            >
              {s.language}
            </button>
            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-full border border-emerald-200 text-xs hover:bg-emerald-50"
            >
              {s.share}
            </button>
            <a
              className="px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs hover:bg-emerald-700"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              {s.cta_whatsapp}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-emerald-700 font-semibold mb-2">{s.personalize(ownerName, propertyName)}</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
              {s.hero_title}
            </h1>
            <p className="mt-4 text-lg text-gray-700">{s.hero_sub}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#audit" className="px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700">
                {s.cta_primary}
              </a>
              <a href="#site" className="px-5 py-3 rounded-xl border border-emerald-300 font-semibold hover:bg-emerald-50">
                {s.cta_secondary}
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-xl border border-emerald-300 font-semibold hover:bg-emerald-50">
                {s.cta_whatsapp}
              </a>
            </div>

            {/* Personalize inputs */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                className="w-full border border-emerald-200 rounded-lg px-3 py-2"
                placeholder={lang === "en" ? "Owner name" : "मालिकको नाम"}
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
              />
              <input
                className="w-full border border-emerald-200 rounded-lg px-3 py-2"
                placeholder={lang === "en" ? "Homestay name" : "होमस्टेको नाम"}
                value={propertyName}
                onChange={(e) => setPropertyName(e.target.value)}
              />
            </div>
          </div>

          {/* Visual Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 p-6">
            <div className="text-sm text-emerald-700 font-semibold mb-2">{lang === "en" ? "You keep control." : "नियन्त्रण तपाईंको।"}</div>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2"><span>✅</span> {lang === "en" ? "Direct website + WhatsApp bookings" : "डायरेक्ट वेबसाइट + WhatsApp बुकिङ"}</li>
              <li className="flex gap-2"><span>✅</span> {lang === "en" ? "OTA sync without chaos" : "OTA मिलान झन्झट बिना"}</li>
              <li className="flex gap-2"><span>✅</span> {lang === "en" ? "Staff hiring + SOPs" : "स्टाफ भर्ना + SOP"}</li>
              <li className="flex gap-2"><span>✅</span> {lang === "en" ? "Docs & compliance ready" : "कागजात/कम्प्लायन्स तयार"}</li>
              <li className="flex gap-2"><span>✅</span> {lang === "en" ? "Review → Ranking → Occupancy loop" : "रिभ्यु → रैंकिङ → ओक्युपेन्सी"}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-12 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">{s.how_title}</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {s.how_steps.map((st, i) => (
              <div key={i} className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
                <div className="text-xs text-emerald-700 font-semibold">Step {i + 1}</div>
                <div className="font-bold mt-1">{st.t}</div>
                <div className="text-sm text-gray-700 mt-1">{st.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audit */}
      <section id="audit" className="py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold">{s.audit_title}</h2>
          <p className="text-gray-700 mt-2">{s.audit_desc}</p>
          <div className="grid md:grid-cols-4 gap-4 mt-6">
            {auditSections.map((sec) => (
              <div key={sec.key} className="bg-white border border-emerald-100 rounded-xl p-4">
                <div className="text-sm font-semibold text-emerald-700 mb-2">
                  {s.audit_sections[sec.key as keyof typeof s.audit_sections]}
                </div>
                <div className="space-y-2">
                  {sec.items.map((it) => (
                    <label key={it.id} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={!!audit[it.id]}
                        onChange={(e) => setAudit((a) => ({ ...a, [it.id]: e.target.checked }))}
                      />
                      <span>{s.audit_sections[it.k as keyof typeof s.audit_sections]}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-3">
            <button onClick={copyAuditSummary} className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700">
              {s.copy_summary}
            </button>
            {shareStatus && <span className="text-sm text-emerald-700 pt-2">{shareStatus}</span>}
          </div>
        </div>
      </section>

      {/* Revenue Calculator */}
      <section id="calc" className="py-12 bg-emerald-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold">{s.calc_title}</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white border border-emerald-100 rounded-xl p-4 space-y-4">
              <div className="grid grid-cols-2 gap-3 items-center">
                <label className="text-sm">{s.calc_rooms}</label>
                <input type="number" min={1} className="border rounded px-3 py-2" value={rooms} onChange={(e) => setRooms(Number(e.target.value || 0))} />

                <label className="text-sm">{s.calc_occ}: {Math.round(occ * 100)}%</label>
                <input type="range" min={0} max={1} step={0.01} value={occ} onChange={(e) => setOcc(Number(e.target.value))} />

                <label className="text-sm">{s.calc_adr}</label>
                <input type="number" className="border rounded px-3 py-2" value={adr} onChange={(e) => setAdr(Number(e.target.value || 0))} />

                <label className="text-sm">{s.calc_comm}: {Math.round(commission * 100)}%</label>
                <input type="range" min={0} max={0.3} step={0.01} value={commission} onChange={(e) => setCommission(Number(e.target.value))} />

                <label className="text-sm">{s.calc_ops}</label>
                <input type="number" className="border rounded px-3 py-2" value={ops} onChange={(e) => setOps(Number(e.target.value || 0))} />
              </div>
            </div>

            <div className="bg-white border border-emerald-100 rounded-xl p-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-gray-500">{s.calc_gross}</div>
                <div className="font-semibold">₹{gross.toLocaleString("en-IN")}</div>
                <div className="text-gray-500">{s.calc_fee}</div>
                <div className="font-semibold">₹{fee.toLocaleString("en-IN")}</div>
                <div className="text-gray-500">{s.calc_net}</div>
                <div className="font-semibold">₹{netBefore.toLocaleString("en-IN")}</div>
                <div className="text-gray-500">{s.calc_final}</div>
                <div className={`font-bold ${netFinal >= 0 ? "text-emerald-700" : "text-red-600"}`}>₹{netFinal.toLocaleString("en-IN")}</div>
              </div>
              <a
                href={whatsappLink}
                className="mt-6 inline-block px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
                target="_blank" rel="noreferrer"
              >
                {s.cta_whatsapp}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Free Site Section */}
      <section id="site" className="py-12">
        <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-6 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{lang === "en" ? "Free Bilingual Website" : "निःशुल्क द्विभाषिक वेबसाइट"}</h2>
            <p className="mt-2 text-gray-700">
              {lang === "en"
                ? "Your site ships with English/Nepali, WhatsApp CTA, Google Map embed, photo gallery, and direct enquiry form."
                : "तपाईंको साइट English/नेपाली, WhatsApp CTA, Google Map, फोटो ग्यालरी र डायरेक्ट इन्क्वायरी फारम सहित।"}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>• {lang === "en" ? "Lightning‑fast pages" : "छिटो पेज"}</li>
              <li>• {lang === "en" ? "SEO basics per homestay" : "SEO आधार"}</li>
              <li>• {lang === "en" ? "Owner‑editable text/photos" : "आफैं सम्पादनयोग्य"}</li>
            </ul>
          </div>
          <div className="bg-white border border-emerald-100 rounded-xl p-4">
            <form className="grid grid-cols-1 gap-3 text-sm">
              <input className="border rounded px-3 py-2" placeholder={lang === "en" ? "Your phone" : "फोन"} />
              <input className="border rounded px-3 py-2" placeholder={lang === "en" ? "Email" : "इमेल"} />
              <textarea className="border rounded px-3 py-2" placeholder={lang === "en" ? "What do you need?" : "के चाहिन्छ?"}></textarea>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-center hover:bg-emerald-700">
                {s.cta_whatsapp}
              </a>
            </form>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-12 bg-emerald-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold">{lang === "en" ? "Photo Gallery" : "फोटो ग्यालरी"}</h2>
          <p className="text-gray-700 mt-2">{lang === "en" ? "Drop your photos into /public/gallery and update the list at the top of the file." : "तस्बिरहरू /public/gallery मा राख्नुहोस् र माथिको सूचीमा फाइल नाम राख्नुहोस्।"}</p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            {gallery.length === 0 && (
              <div className="text-sm text-gray-600">{lang === "en" ? "No images yet." : "अहिले फोटो छैन।"}</div>
            )}
            {gallery.map((src, i) => (
              <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl border border-emerald-100 bg-white">
                <img src={src} alt={(propertyName || "Homestay") + " photo " + (i+1)} className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-12 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold">{s.pricing_title}</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {s.pricing_cards.map((card, idx) => (
              <div key={idx} className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
                <div className="text-lg font-bold">{card.h}</div>
                <div className="text-2xl font-black mt-2">{card.p}</div>
                <ul className="mt-3 space-y-1 text-sm">
                  {card.b.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
                <div className="text-xs text-gray-600 mt-3">{card.f}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl md:text-3xl font-bold">{s.faq_title}</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            {s.faq.map((f, i) => (
              <div key={i} className="bg-white border border-emerald-100 rounded-xl p-4">
                <div className="font-semibold">{f.q}</div>
                <div className="text-sm text-gray-700 mt-1">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-emerald-100">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-700">© {new Date().getFullYear()} Lamahatta Homestay OS</div>
          <div className="flex gap-3 items-center">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700">{s.cta_whatsapp}</a>
            <a href={`tel:+${WHATSAPP_PHONE}`} className="px-4 py-2 rounded-lg border border-emerald-300 text-sm font-semibold hover:bg-emerald-50">{s.call}</a>
          </div>
          <button onClick={handleShare} className="text-sm underline text-emerald-700">{s.share}</button>
        </div>
      </footer>
    </div>
  );
}
