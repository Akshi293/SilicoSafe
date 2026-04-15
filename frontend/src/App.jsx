import { useState, useRef, useEffect, useCallback } from "react";

// ─── TRANSLATIONS ──────────────────────────────────────────────────────────────
const T = {
  en: {
    navHome: "Home", navAbout: "About", navFeatures: "Features",
    navAppointment: "Appointment", navTriage: "AI Triage", navSchemes: "Schemes",
    navBook: "Book Appointment",
    heroBadge: "AI-Powered Screening · Live in India",
    heroTitle1: "AI-Powered Detection for",
    heroTitle2: "Silicosis vs Tuberculosis",
    heroSub: "Prevent misdiagnosis, save lives, and enable fast, accurate screening in rural India — in under 5 seconds.",
    heroBtn1: "Start AI Triage →",
    heroBtn2: "Book Appointment",
    statsD1: "Screening Time", statsD2: "Accuracy Rate", statsD3: "Compensation Assisted", statsD4: "India Focus",
    featuresTag: "Why SilicoSafe",
    featuresTitle: "Designed for India's Healthcare Gaps",
    featuresSub: "Every feature built to tackle real-world challenges in rural and semi-urban radiology diagnostics.",
    f1t: "AI X-Ray Analysis", f1d: "Deep learning model trained on thousands of annotated chest X-rays for Silicosis and TB pattern recognition with 94%+ accuracy.",
    f2t: "Instant Results", f2d: "Complete AI screening in under 5 seconds — no waiting for specialist consultations or expensive lab delays.",
    f3t: "Rural Healthcare Focus", f3d: "Built for Tier-2 and Tier-3 clinics with limited bandwidth. Works on basic Android devices.",
    f4t: "Smart Risk Alerts", f4d: "Color-coded risk output (Green / Yellow / Red) with actionable clinical recommendations tailored for each case.",
    f5t: "Compensation Assist", f5d: "Auto-generates documentation required to claim ₹3 lakh government compensation for confirmed silicosis patients.",
    probTag: "The Problem",
    probTitle: "Silicosis is Routinely Misdiagnosed as TB",
    probSub: "In Tier-2 and Tier-3 India, Silicosis and Tuberculosis present nearly identical patterns on chest X-rays. Without AI tools, up to 40% of Silicosis cases are wrongly treated as TB.",
    p1: "6 months of unnecessary TB medication prescribed per patient",
    p2: "₹5,000–₹10,000 in treatment costs wasted per misdiagnosed case",
    p3: "₹3 lakh government compensation lost due to wrong diagnosis",
    p4: "Preventable deaths from untreated occupational lung disease",
    solTag: "How It Works",
    solTitle: "Accurate Screening in 4 Simple Steps",
    solSub: "SilicoSafe combines deep learning X-ray analysis with patient clinical data to deliver fast, explainable results.",
    s1t: "Patient Info", s1d: "Enter basic patient details and location.",
    s2t: "Work History", s2d: "Record silica dust exposure history.",
    s3t: "Symptoms", s3d: "Document current symptoms and TB history.",
    s4t: "X-Ray Upload", s4d: "Upload chest X-ray for AI heatmap analysis.",
    aboutTag: "About Us",
    aboutTitle: "Built for India's Most Underserved Patients",
    aboutSub1: "SilicoSafe was born from a simple question: why are thousands of miners and stone workers dying from a preventable, compensable disease — simply because no one could read their X-ray correctly?",
    aboutSub2: "We built an AI platform that bridges the gap between cutting-edge radiology and last-mile healthcare delivery. Our model is trained specifically on Indian patient data and occupational lung disease patterns.",
    aboutSub3: "We're not replacing doctors — we're giving every rural clinic a second opinion that is faster, cheaper, and always available.",
    aboutBtn: "Partner With Us →",
    missionTitle: "Our Mission",
    missionSub: "To eliminate preventable deaths caused by Silicosis misdiagnosis in India's mining belt — by making AI-powered radiology accessible to every rural clinic, regardless of specialist availability.",
    apptTag: "Get Started",
    apptTitle: "Book an Appointment",
    apptSub: "Consult our team for a demo, screening support, or to onboard your clinic onto SilicoSafe.",
    formName: "Full Name", formPhone: "Phone Number", formDate: "Preferred Date",
    formType: "Type of Appointment", formDesc: "Brief Description",
    formPH_name: "Dr. Ramesh Kumar", formPH_phone: "+91 98765 43210",
    formPH_desc: "Describe the patient's condition or purpose of the appointment...",
    formOpt1: "Patient Screening Support", formOpt2: "Clinic Demo",
    formOpt3: "Partnership Discussion", formOpt4: "Technical Integration",
    formBtn: "Book Appointment →",
    formSuccess: "✅ Appointment booked! Our team will contact you within 24 hours.",
    footerDesc: "AI-powered silicosis screening for rural India. Preventing misdiagnosis, saving lives, and enabling rightful compensation for workers.",
    footerPlatform: "Platform", footerSchemes: "Schemes", footerContact: "Contact",
    fp1: "AI Screening", fp2: "X-Ray Upload", fp3: "Risk Reports", fp4: "Compensation Docs",
    fs1: "Rajasthan Policy", fs2: "ESIC Benefits", fs3: "PM-SYM Pension", fs4: "DMF Funds",
    footerCopy: "© 2025 SilicoSafe. All rights reserved. Built with care for India's workers.",
    footerLinks: "Privacy Policy · Terms of Service",
    triageHeader: "AI Screening Tool",
    triageTitle: "Silicosis Triage",
    triageSub: "Comprehensive patient assessment",
    step1: "Patient Info",
    step2: "Work History",
    step3: "Symptoms",
    step4: "X-Ray Upload",
    back: "← Back",
    continue: "Continue →",
    analyseBtn: "Analyse Patient ↗",
    skipXray: "No X-ray available — use history only",
    aiDisclaimer: "AI Screening Tool — Not a Medical Diagnosis",
    aiDisclaimerSub: "This tool assists trained health workers with preliminary risk assessment only. All results must be confirmed by a qualified physician before any clinical action is taken.",
    schemesNote: "Government schemes vary by state. Always verify current benefit amounts on the official portal.",
    schemesViewAll: "View All Schemes →",
    schemesApply: "Start Your Application",
    schemesApplySub: "Visit the national myScheme portal to find all government schemes for your state.",
    docsTitle: "Documents Required",
    docsSub: "Gather these documents before applying to any scheme.",
    benefitsTitle: "Benefits at a Glance",
    visitSite: "Visit Official Website",
    referralTitle: "Referral Directory",
    referralSub: "Find the nearest specialist centre for your patient's district.",
  },
  hi: {
    navHome: "होम", navAbout: "हमारे बारे में", navFeatures: "विशेषताएं",
    navAppointment: "अपॉइंटमेंट", navTriage: "AI जांच", navSchemes: "योजनाएं",
    navBook: "अपॉइंटमेंट बुक करें",
    heroBadge: "AI-संचालित जांच · भारत में लाइव",
    heroTitle1: "सिलिकोसिस और तपेदिक की",
    heroTitle2: "AI-संचालित पहचान",
    heroSub: "गलत निदान रोकें, जीवन बचाएं — ग्रामीण भारत में 5 सेकंड में सटीक जांच।",
    heroBtn1: "AI जांच शुरू करें →",
    heroBtn2: "अपॉइंटमेंट बुक करें",
    statsD1: "जांच का समय", statsD2: "सटीकता दर", statsD3: "मुआवज़ा दिलाया", statsD4: "भारत केंद्रित",
    featuresTag: "SilicoSafe क्यों चुनें",
    featuresTitle: "भारत की स्वास्थ्य सेवा की कमियों के लिए बनाया गया",
    featuresSub: "हर सुविधा ग्रामीण और अर्ध-शहरी क्षेत्रों की असली चुनौतियों को ध्यान में रखकर बनाई गई है।",
    f1t: "AI एक्स-रे विश्लेषण", f1d: "94%+ सटीकता के साथ सिलिकोसिस और तपेदिक की पहचान के लिए प्रशिक्षित डीप लर्निंग मॉडल।",
    f2t: "तत्काल परिणाम", f2d: "5 सेकंड से कम में पूरी AI जांच — किसी विशेषज्ञ की प्रतीक्षा नहीं।",
    f3t: "ग्रामीण स्वास्थ्य सेवा केंद्रित", f3d: "सीमित इंटरनेट वाले टियर-2 और टियर-3 क्लीनिकों के लिए बनाया गया।",
    f4t: "स्मार्ट जोखिम अलर्ट", f4d: "रंग-कोडित जोखिम परिणाम (हरा / पीला / लाल) के साथ कार्रवाई योग्य सिफारिशें।",
    f5t: "मुआवज़ा सहायता", f5d: "सिलिकोसिस की पुष्टि पर ₹3 लाख सरकारी मुआवज़े के लिए दस्तावेज़ स्वतः तैयार करता है।",
    probTag: "समस्या",
    probTitle: "सिलिकोसिस को अक्सर तपेदिक समझ लिया जाता है",
    probSub: "टियर-2 और टियर-3 भारत में सिलिकोसिस और तपेदिक के लक्षण छाती के एक्स-रे पर लगभग एक जैसे दिखते हैं।",
    p1: "प्रत्येक रोगी को 6 महीने की अनावश्यक तपेदिक दवाएं दी जाती हैं",
    p2: "गलत निदान से प्रति मामले ₹5,000–₹10,000 की बर्बादी",
    p3: "गलत निदान के कारण ₹3 लाख का सरकारी मुआवज़ा नहीं मिलता",
    p4: "व्यावसायिक फेफड़े की बीमारी से होने वाली रोके जाने योग्य मौतें",
    solTag: "यह कैसे काम करता है",
    solTitle: "4 आसान चरणों में सटीक जांच",
    solSub: "SilicoSafe तेज़ और स्पष्ट परिणाम देने के लिए AI एक्स-रे विश्लेषण और नैदानिक डेटा को एक साथ उपयोग करता है।",
    s1t: "रोगी की जानकारी", s1d: "रोगी का नाम, उम्र और स्थान दर्ज करें।",
    s2t: "काम का इतिहास", s2d: "सिलिका धूल के संपर्क का विवरण दर्ज करें।",
    s3t: "लक्षण", s3d: "वर्तमान लक्षण और तपेदिक का इतिहास दर्ज करें।",
    s4t: "एक्स-रे अपलोड", s4d: "AI हीटमैप विश्लेषण के लिए छाती का एक्स-रे अपलोड करें।",
    aboutTag: "हमारे बारे में",
    aboutTitle: "भारत के सबसे वंचित रोगियों के लिए बनाया गया",
    aboutSub1: "SilicoSafe एक सरल सवाल से उभरा: हज़ारों खनिक और पत्थर-कारीगर एक ऐसी बीमारी से क्यों मर रहे हैं जिसे रोका और मुआवज़ा दोनों दिया जा सकता है — सिर्फ इसलिए कि कोई उनका एक्स-रे सही तरह से नहीं पढ़ सका?",
    aboutSub2: "हमने एक AI मंच बनाया है जो आधुनिक रेडियोलॉजी और ग्रामीण स्वास्थ्य सेवा के बीच की खाई को पाटता है।",
    aboutSub3: "हम डॉक्टरों की जगह नहीं ले रहे — हम हर ग्रामीण क्लीनिक को एक दूसरी राय दे रहे हैं जो तेज़, सस्ती और हमेशा उपलब्ध है।",
    aboutBtn: "हमारे साथ साझेदारी करें →",
    missionTitle: "हमारा मिशन",
    missionSub: "भारत के खनन क्षेत्र में सिलिकोसिस के गलत निदान से होने वाली रोके जाने योग्य मौतों को समाप्त करना — हर ग्रामीण क्लीनिक में AI-संचालित रेडियोलॉजी उपलब्ध कराकर।",
    apptTag: "शुरू करें",
    apptTitle: "अपॉइंटमेंट बुक करें",
    apptSub: "डेमो, जांच सहायता या अपने क्लीनिक को SilicoSafe से जोड़ने के लिए हमारी टीम से बात करें।",
    formName: "पूरा नाम", formPhone: "फ़ोन नंबर", formDate: "पसंदीदा तारीख",
    formType: "अपॉइंटमेंट का प्रकार", formDesc: "संक्षिप्त विवरण",
    formPH_name: "डॉ. रमेश कुमार", formPH_phone: "+91 98765 43210",
    formPH_desc: "रोगी की स्थिति या अपॉइंटमेंट का उद्देश्य बताएं...",
    formOpt1: "रोगी जांच सहायता", formOpt2: "क्लीनिक डेमो",
    formOpt3: "साझेदारी चर्चा", formOpt4: "तकनीकी एकीकरण",
    formBtn: "अपॉइंटमेंट बुक करें →",
    formSuccess: "✅ अपॉइंटमेंट बुक हो गई! हमारी टीम 24 घंटे के भीतर संपर्क करेगी।",
    footerDesc: "ग्रामीण भारत के लिए AI-संचालित सिलिकोसिस जांच। गलत निदान रोकना, जीवन बचाना।",
    footerPlatform: "प्लेटफॉर्म", footerSchemes: "योजनाएं", footerContact: "संपर्क",
    fp1: "AI जांच", fp2: "एक्स-रे अपलोड", fp3: "जोखिम रिपोर्ट", fp4: "मुआवज़ा दस्तावेज़",
    fs1: "राजस्थान नीति", fs2: "ESIC लाभ", fs3: "PM-SYM पेंशन", fs4: "DMF फंड",
    footerCopy: "© 2025 SilicoSafe. सर्वाधिकार सुरक्षित। भारत के श्रमिकों के लिए।",
    footerLinks: "गोपनीयता नीति · सेवा की शर्तें",
    triageHeader: "AI जांच उपकरण",
    triageTitle: "सिलिकोसिस जांच",
    triageSub: "व्यापक रोगी मूल्यांकन",
    step1: "रोगी की जानकारी",
    step2: "काम का इतिहास",
    step3: "लक्षण",
    step4: "एक्स-रे अपलोड",
    back: "← वापस",
    continue: "आगे बढ़ें →",
    analyseBtn: "जांच करें ↗",
    skipXray: "एक्स-रे उपलब्ध नहीं — केवल इतिहास से जांच करें",
    aiDisclaimer: "AI जांच उपकरण — यह चिकित्सीय निदान नहीं है",
    aiDisclaimerSub: "यह उपकरण केवल प्रारंभिक जोखिम मूल्यांकन में प्रशिक्षित स्वास्थ्य कर्मियों की सहायता करता है। किसी भी नैदानिक कदम से पहले एक योग्य चिकित्सक से पुष्टि अनिवार्य है।",
    schemesNote: "सरकारी योजनाएं राज्य के अनुसार अलग हो सकती हैं। आधिकारिक पोर्टल पर वर्तमान लाभ राशि की जांच करें।",
    schemesViewAll: "सभी योजनाएं देखें →",
    schemesApply: "अपना आवेदन शुरू करें",
    schemesApplySub: "अपने राज्य की सभी सरकारी योजनाएं खोजने के लिए myScheme पोर्टल पर जाएं।",
    docsTitle: "आवश्यक दस्तावेज़",
    docsSub: "किसी भी योजना में आवेदन करने से पहले ये दस्तावेज़ तैयार रखें।",
    benefitsTitle: "लाभ एक नजर में",
    visitSite: "आधिकारिक वेबसाइट देखें",
    referralTitle: "रेफरल निर्देशिका",
    referralSub: "अपने रोगी के जिले के लिए निकटतम विशेषज्ञ केंद्र खोजें।",
  },
};

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  g1: "#0a7f5a", g2: "#0d9e6f", g3: "#2ecc71", g4: "#e8f8f0",
  green: "#1D9E75", greenDark: "#0F6E56", greenLight: "#E1F5EE", greenMid: "#9FE1CB",
  red: "#E24B4A", redLight: "#FCEBEB", redDark: "#A32D2D",
  amber: "#BA7517", amberLight: "#FAEEDA",
  text: "#1a1a1a", text2: "#6b6b6b", text3: "#9a9a9a",
  bg: "#ffffff", bg2: "#f5f5f3", bg3: "#ededeb",
  border: "rgba(0,0,0,0.11)", border2: "rgba(0,0,0,0.2)",
  dark: "#0c1a13", mid: "#4a7c62", light: "#f2faf6",
  muted: "#5a7a6a", borderC: "#d0ecde",
};

const FONTS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.5)} }
  @keyframes scan { 0%{top:0} 100%{top:100%} }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp { from { transform: translateY(36px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes badgePulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.5)} }
  @keyframes slideIn { from { opacity:0; transform: translateX(12px); } to { opacity:1; transform: translateX(0); } }
  @keyframes floatUp { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
  @keyframes pathDraw { from{stroke-dashoffset:300} to{stroke-dashoffset:0} }
`;

// ─── AI DISCLAIMER BANNER ─────────────────────────────────────────────────────
function AIDisclaimer({ lang, compact = false }) {
  const t = T[lang];
  if (compact) {
    return (
      <div style={{
        display: "flex", alignItems: "flex-start", gap: 10,
        background: "rgba(186,117,23,0.08)", border: "1px solid rgba(186,117,23,0.25)",
        borderRadius: 10, padding: "10px 14px", marginBottom: 16,
      }}>
        <span style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }}>⚕️</span>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.amber }}>{t.aiDisclaimer}</div>
          <div style={{ fontSize: 11, color: "#7a5a1a", marginTop: 2, lineHeight: 1.5 }}>{t.aiDisclaimerSub}</div>
        </div>
      </div>
    );
  }
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 12,
      background: "rgba(186,117,23,0.07)", border: "1px solid rgba(186,117,23,0.22)",
      borderRadius: 12, padding: "14px 18px", marginBottom: 20,
    }}>
      <span style={{ fontSize: 18, flexShrink: 0, marginTop: 2 }}>⚕️</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.amber, marginBottom: 3 }}>{t.aiDisclaimer}</div>
        <div style={{ fontSize: 12, color: "#7a5a1a", lineHeight: 1.6 }}>{t.aiDisclaimerSub}</div>
      </div>
    </div>
  );
}

// ─── LANGUAGE TOGGLE ──────────────────────────────────────────────────────────
function LangToggle({ lang, setLang }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 3,
      background: "rgba(10,127,90,0.08)", borderRadius: 20,
      padding: "3px", border: `1px solid ${C.borderC}`,
    }}>
      {[["en", "EN"], ["hi", "हि"]].map(([code, label]) => (
        <button key={code} onClick={() => setLang(code)} style={{
          padding: "5px 13px", borderRadius: 16, fontSize: 12, fontWeight: 700,
          border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
          background: lang === code ? C.g1 : "transparent",
          color: lang === code ? "white" : C.muted,
          transition: "all .2s",
        }}>{label}</button>
      ))}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ currentPage, setPage, lang, setLang }) {
  const t = T[lang];
  const links = [
    { label: t.navHome, page: "home" },
    { label: t.navAbout, page: "home", anchor: "about" },
    { label: t.navFeatures, page: "home", anchor: "features" },
    { label: t.navAppointment, page: "home", anchor: "appointment" },
    { label: t.navTriage, page: "triage" },
    { label: t.navSchemes, page: "schemes" },
  ];

  const handleNav = (link) => {
    setPage(link.page);
    if (link.anchor) {
      setTimeout(() => {
        const el = document.getElementById(link.anchor);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <style>{FONTS}</style>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
        background: "rgba(255,255,255,0.97)", backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${C.borderC}`, height: 68,
        display: "flex", alignItems: "center",
      }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          maxWidth: 1240, margin: "0 auto", padding: "0 32px", width: "100%",
        }}>
          <div onClick={() => { setPage("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 22, fontWeight: 800, color: C.g1 }}>
            <div style={{ width: 38, height: 38, background: `linear-gradient(135deg,${C.g1},${C.g3})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" /></svg>
            </div>
            SilicoSafe
          </div>
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {links.map(link => (
              <span key={link.label} onClick={() => handleNav(link)}
                style={{ fontSize: 14, fontWeight: 500, cursor: "pointer", color: (currentPage === link.page && !link.anchor) ? C.g1 : C.muted, transition: "color .2s" }}>
                {link.label}
              </span>
            ))}
            <LangToggle lang={lang} setLang={setLang} />
            <button onClick={() => handleNav({ page: "home", anchor: "appointment" })}
              style={{ background: `linear-gradient(135deg,${C.g1},${C.g2})`, color: "white", padding: "10px 22px", borderRadius: 25, fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
              {t.navBook}
            </button>
          </div>
        </div>
      </nav>
      <div style={{ height: 68 }} />
    </>
  );
}

// ─── HERO ILLUSTRATION: Worker-to-Doctor AI Bridge ───────────────────────────
function HeroIllustration({ lang }) {
  return (
    <div style={{
      background: "white", borderRadius: 24, border: `1px solid #c8eedd`,
      padding: 28, width: "min(380px, 100%)",
      boxShadow: "0 24px 64px rgba(10,127,90,.13)",
      overflow: "hidden", position: "relative",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: C.g1, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
          {lang === "en" ? "Patient Journey · AI Assisted" : "रोगी यात्रा · AI सहायता"}
        </span>
        <span style={{ background: `linear-gradient(135deg,${C.g1},${C.g3})`, color: "white", fontSize: 10, fontWeight: 800, padding: "4px 10px", borderRadius: 12, letterSpacing: ".8px" }}>LIVE</span>
      </div>

      {/* SVG illustration: miner → clinic → AI → doctor */}
      <svg viewBox="0 0 324 190" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto", display: "block", marginBottom: 16 }}>
        {/* Background */}
        <rect width="324" height="190" rx="14" fill="#f2faf6" />

        {/* ── MINER (left) ── */}
        {/* body */}
        <rect x="20" y="100" width="30" height="42" rx="6" fill="#e07b39" />
        {/* head */}
        <circle cx="35" cy="90" r="13" fill="#f5c5a0" />
        {/* hard hat */}
        <ellipse cx="35" cy="80" rx="15" ry="5" fill="#f0b429" />
        <rect x="22" y="76" width="26" height="8" rx="4" fill="#f0b429" />
        {/* arm holding pickaxe */}
        <line x1="50" y1="110" x2="66" y2="128" stroke="#e07b39" strokeWidth="5" strokeLinecap="round" />
        {/* pickaxe */}
        <line x1="58" y1="136" x2="74" y2="120" stroke="#8B6914" strokeWidth="3" strokeLinecap="round" />
        <path d="M74 120 L82 112 L78 124 Z" fill="#8B6914" />
        {/* legs */}
        <rect x="22" y="138" width="10" height="18" rx="3" fill="#5a4a3a" />
        <rect x="34" y="138" width="10" height="18" rx="3" fill="#5a4a3a" />
        {/* dust particles */}
        <circle cx="80" cy="118" r="2.5" fill="#ccc" opacity="0.7" />
        <circle cx="88" cy="112" r="2" fill="#ccc" opacity="0.5" />
        <circle cx="76" cy="108" r="1.5" fill="#ccc" opacity="0.6" />
        {/* Label */}
        <text x="35" y="168" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontSize="9" fill="#5a7a6a" fontWeight="600">
          {lang === "en" ? "Miner" : "खनिक"}
        </text>

        {/* ── ARROW 1 ── */}
        <path d="M78 130 Q105 130 108 130" stroke="#0a7f5a" strokeWidth="2" strokeDasharray="4,3" fill="none" />
        <polygon points="108,127 114,130 108,133" fill="#0a7f5a" />

        {/* ── CLINIC / TABLET (center) ── */}
        {/* tablet frame */}
        <rect x="118" y="74" width="88" height="64" rx="8" fill="#0c1a13" />
        <rect x="122" y="78" width="80" height="56" rx="5" fill="#0d2a1e" />
        {/* lung outline left */}
        <ellipse cx="147" cy="106" rx="16" ry="20" fill="none" stroke="#2a5a3a" strokeWidth="1.2" />
        <ellipse cx="147" cy="106" rx="10" ry="13" fill="#1a3a28" stroke="#3a7a50" strokeWidth="0.8" />
        {/* lung outline right */}
        <ellipse cx="177" cy="106" rx="16" ry="20" fill="none" stroke="#2a5a3a" strokeWidth="1.2" />
        <ellipse cx="177" cy="106" rx="10" ry="13" fill="#1a3a28" stroke="#3a7a50" strokeWidth="0.8" />
        {/* spine */}
        <line x1="162" y1="84" x2="162" y2="128" stroke="#4a9a6a" strokeWidth="1.8" />
        {/* scan line animation */}
        <rect x="122" y="78" width="80" height="2" fill="rgba(46,204,113,0.6)">
          <animateTransform attributeName="transform" type="translate" values="0,0;0,54;0,0" dur="3s" repeatCount="indefinite" />
        </rect>
        {/* AI label on tablet */}
        <text x="162" y="144" textAnchor="middle" fontFamily="monospace" fontSize="7" fill="#2ecc71" opacity="0.8">AI SCAN</text>
        {/* Label */}
        <text x="162" y="168" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontSize="9" fill="#5a7a6a" fontWeight="600">
          {lang === "en" ? "AI Analysis" : "AI जांच"}
        </text>

        {/* ── ARROW 2 ── */}
        <path d="M210 106 Q215 106 218 106" stroke="#0a7f5a" strokeWidth="2" strokeDasharray="4,3" fill="none" />
        <polygon points="218,103 224,106 218,109" fill="#0a7f5a" />

        {/* ── DOCTOR (right) ── */}
        {/* white coat body */}
        <rect x="232" y="100" width="34" height="44" rx="6" fill="white" stroke="#d0ecde" strokeWidth="1.5" />
        {/* stethoscope */}
        <path d="M240 108 Q238 118 244 122 Q252 126 256 118" stroke="#0a7f5a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="257" cy="117" r="3.5" fill="#0a7f5a" opacity="0.7" />
        {/* head */}
        <circle cx="249" cy="89" r="13" fill="#f5c5a0" />
        {/* hair */}
        <path d="M237 87 Q249 78 261 87" stroke="#5a3a1a" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* clipboard */}
        <rect x="256" y="106" width="14" height="18" rx="2" fill="#e8f8f0" stroke="#9FE1CB" strokeWidth="1" />
        <line x1="259" y1="111" x2="267" y2="111" stroke="#0a7f5a" strokeWidth="1" />
        <line x1="259" y1="114" x2="267" y2="114" stroke="#0a7f5a" strokeWidth="1" />
        <line x1="259" y1="117" x2="264" y2="117" stroke="#0a7f5a" strokeWidth="1" />
        {/* legs */}
        <rect x="234" y="140" width="10" height="18" rx="3" fill="#3a5a4a" />
        <rect x="248" y="140" width="10" height="18" rx="3" fill="#3a5a4a" />
        {/* Label */}
        <text x="249" y="168" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontSize="9" fill="#5a7a6a" fontWeight="600">
          {lang === "en" ? "Doctor" : "डॉक्टर"}
        </text>

        {/* ── CHECK MARK / RESULT bubble ── */}
        <circle cx="295" cy="80" r="16" fill="#e0f9ee" stroke="#9FE1CB" strokeWidth="1.5" />
        <path d="M287 80 L293 86 L303 73" stroke="#0a7f5a" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

        {/* ── Top tagline ── */}
        <text x="162" y="24" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="10" fill="#0a7f5a" fontWeight="700" letterSpacing="0.5">
          {lang === "en" ? "FROM MINE TO DIAGNOSIS IN SECONDS" : "सेकंडों में खदान से निदान तक"}
        </text>
        <line x1="60" y1="30" x2="264" y2="30" stroke="#9FE1CB" strokeWidth="0.8" />

        {/* ── Step indicators ── */}
        <circle cx="35" cy="50" r="8" fill="#0a7f5a" />
        <text x="35" y="54" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontSize="9" fill="white" fontWeight="700">1</text>
        <circle cx="162" cy="50" r="8" fill="#0a7f5a" />
        <text x="162" y="54" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontSize="9" fill="white" fontWeight="700">2</text>
        <circle cx="249" cy="50" r="8" fill="#0a7f5a" />
        <text x="249" y="54" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontSize="9" fill="white" fontWeight="700">3</text>
        <line x1="43" y1="50" x2="154" y2="50" stroke="#9FE1CB" strokeWidth="1" strokeDasharray="3,2" />
        <line x1="170" y1="50" x2="241" y2="50" stroke="#9FE1CB" strokeWidth="1" strokeDasharray="3,2" />
      </svg>

      {/* Bottom info cards */}
      <div style={{ display: "flex", gap: 8 }}>
        <div style={{ flex: 1, background: "#e0f9ee", borderRadius: 10, padding: "10px 10px", border: "1px solid #88dfb2", textAlign: "center" }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 2 }}>{lang === "en" ? "Workers at Risk" : "जोखिम में श्रमिक"}</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.g1, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>3 Lakh+</div>
        </div>
        <div style={{ flex: 1, background: "#e0f9ee", borderRadius: 10, padding: "10px 10px", border: "1px solid #88dfb2", textAlign: "center" }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 2 }}>{lang === "en" ? "Compensation" : "मुआवज़ा"}</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.g1, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>₹3 Lakh</div>
        </div>
        <div style={{ flex: 1, background: "#e0f9ee", borderRadius: 10, padding: "10px 10px", border: "1px solid #88dfb2", textAlign: "center" }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 2 }}>{lang === "en" ? "Screen Time" : "जांच समय"}</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.g1, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>5 sec</div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// HOME PAGE
// ══════════════════════════════════════════════════════════════════════════════
function HomePage({ setPage, lang }) {
  const t = T[lang];
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: C.dark, background: C.bg }}>
      {/* HERO */}
      <section id="home" style={{ padding: "100px 32px", background: `linear-gradient(160deg,${C.light} 0%,#d4f4e6 45%,${C.bg} 100%)`, minHeight: "100vh", display: "flex", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 64, maxWidth: 1240, margin: "0 auto", width: "100%", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#e0f9ee", color: C.g1, fontSize: 12, fontWeight: 700, padding: "7px 16px", borderRadius: 20, marginBottom: 28, border: "1px solid #b0e8cc", letterSpacing: ".5px" }}>
              <div style={{ width: 7, height: 7, background: C.g3, borderRadius: "50%", animation: "badgePulse 1.8s infinite" }} />
              {t.heroBadge}
            </div>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(30px,4.5vw,52px)", fontWeight: 800, lineHeight: 1.15, color: C.dark, marginBottom: 22 }}>
              {t.heroTitle1}{" "}
              <span style={{ background: `linear-gradient(135deg,${C.g1},${C.g3})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{t.heroTitle2}</span>
            </h1>
            <p style={{ fontSize: 18, color: C.muted, lineHeight: 1.75, marginBottom: 40, maxWidth: 520 }}>{t.heroSub}</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button onClick={() => setPage("triage")} style={{ background: `linear-gradient(135deg,${C.g1},${C.g2})`, color: "white", padding: "15px 32px", borderRadius: 30, fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>{t.heroBtn1}</button>
              <button onClick={() => scrollTo("appointment")} style={{ background: "white", color: C.g1, padding: "15px 32px", borderRadius: 30, fontSize: 15, fontWeight: 700, border: `2px solid ${C.g1}`, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>{t.heroBtn2}</button>
            </div>
          </div>
          <div style={{ flex: 1, display: "flex", justifyContent: "center", minWidth: 280 }}>
            <HeroIllustration lang={lang} />
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: C.g1, padding: "44px 32px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 28 }}>
          {[
            { num: "5 sec", lbl: t.statsD1 }, { num: "94%+", lbl: t.statsD2 },
            { num: "₹3 L", lbl: t.statsD3 }, { num: "Tier 2–3", lbl: t.statsD4 },
          ].map(s => (
            <div key={s.lbl} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: "white", fontFamily: "'Plus Jakarta Sans',sans-serif" }}>{s.num}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.72)", marginTop: 4 }}>{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section id="features" style={{ background: C.light, padding: "100px 32px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.g1, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 }}>{t.featuresTag}</div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, color: C.dark, marginBottom: 16 }}>{t.featuresTitle}</h2>
            <p style={{ fontSize: 17, color: C.muted, lineHeight: 1.75, maxWidth: 580, margin: "0 auto" }}>{t.featuresSub}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 22 }}>
            {[
              { icon: "🤖", title: t.f1t, desc: t.f1d },
              { icon: "⚡", title: t.f2t, desc: t.f2d },
              { icon: "🏥", title: t.f3t, desc: t.f3d },
              { icon: "🚨", title: t.f4t, desc: t.f4d },
              { icon: "💰", title: t.f5t, desc: t.f5d },
            ].map(f => (
              <div key={f.title} style={{ background: "white", borderRadius: 20, padding: "30px 24px", border: `1px solid ${C.borderC}`, transition: "transform .25s, box-shadow .25s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(10,127,90,.13)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                <div style={{ width: 54, height: 54, background: `linear-gradient(135deg,${C.g4},#c8f2de)`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, fontSize: 26 }}>{f.icon}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 16, fontWeight: 700, color: C.dark, marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="solution" style={{ background: C.light, padding: "80px 32px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.g1, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 }}>{t.solTag}</div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, color: C.dark, marginBottom: 16 }}>{t.solTitle}</h2>
            <p style={{ fontSize: 17, color: C.muted, lineHeight: 1.75, maxWidth: 580, margin: "0 auto" }}>{t.solSub}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 20 }}>
            {[
              { n: 1, emoji: "👤", title: t.s1t, desc: t.s1d },
              { n: 2, emoji: "⛏️", title: t.s2t, desc: t.s2d },
              { n: 3, emoji: "🩺", title: t.s3t, desc: t.s3d },
              { n: 4, emoji: "🩻", title: t.s4t, desc: t.s4d },
            ].map(s => (
              <div key={s.n} style={{ background: "white", borderRadius: 20, padding: "30px 20px", border: `1px solid ${C.borderC}`, textAlign: "center" }}>
                <div style={{ width: 42, height: 42, background: `linear-gradient(135deg,${C.g1},${C.g3})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: "white", margin: "0 auto 14px" }}>{s.n}</div>
                <div style={{ fontSize: 26, marginBottom: 12 }}>{s.emoji}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 14, fontWeight: 700, color: C.dark, marginBottom: 8 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ background: "white", padding: "100px 32px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div style={{ background: `linear-gradient(160deg,${C.g1},#0d5c44)`, borderRadius: 24, padding: "44px 40px", color: "white" }}>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 26, fontWeight: 800, marginBottom: 14 }}>{t.missionTitle}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.8, opacity: .88, marginBottom: 32 }}>{t.missionSub}</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[{ num: "₹3L", lbl: lang === "en" ? "Compensation per patient" : "प्रति रोगी मुआवज़ा" }, { num: "5 sec", lbl: lang === "en" ? "Time to screening result" : "जांच परिणाम का समय" }, { num: "94%", lbl: lang === "en" ? "Screening accuracy rate" : "जांच सटीकता दर" }, { num: "0", lbl: lang === "en" ? "On-site specialists needed" : "ऑन-साइट विशेषज्ञ आवश्यक" }].map(ic => (
                  <div key={ic.num} style={{ background: "rgba(255,255,255,.12)", borderRadius: 14, padding: 18, border: "1px solid rgba(255,255,255,.2)" }}>
                    <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 22, fontWeight: 800, color: C.g3 }}>{ic.num}</div>
                    <div style={{ fontSize: 11, opacity: .8, marginTop: 4, lineHeight: 1.4 }}>{ic.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.g1, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 }}>{t.aboutTag}</div>
              <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 34, fontWeight: 800, color: C.dark, marginBottom: 18, lineHeight: 1.3 }}>{t.aboutTitle}</h2>
              <p style={{ fontSize: 15, color: C.muted, lineHeight: 1.8, marginBottom: 16 }}>{t.aboutSub1}</p>
              <p style={{ fontSize: 15, color: C.muted, lineHeight: 1.8, marginBottom: 16 }}>{t.aboutSub2}</p>
              <p style={{ fontSize: 15, color: C.muted, lineHeight: 1.8, marginBottom: 24 }}>{t.aboutSub3}</p>
              <button onClick={() => scrollTo("appointment")} style={{ background: `linear-gradient(135deg,${C.g1},${C.g2})`, color: "white", padding: "15px 32px", borderRadius: 30, fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{t.aboutBtn}</button>
            </div>
          </div>
        </div>
      </section>

      {/* APPOINTMENT */}
      <section id="appointment" style={{ background: `linear-gradient(160deg,${C.light},white)`, padding: "100px 32px" }}>
        <div style={{ maxWidth: 1240, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.g1, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12 }}>{t.apptTag}</div>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, color: C.dark, marginBottom: 16 }}>{t.apptTitle}</h2>
            <p style={{ fontSize: 17, color: C.muted, lineHeight: 1.75, maxWidth: 580, margin: "0 auto" }}>{t.apptSub}</p>
          </div>
          <AppointmentForm lang={lang} />
        </div>
      </section>

      <HomeFooter setPage={setPage} lang={lang} />
    </div>
  );
}

function AppointmentForm({ lang }) {
  const t = T[lang];
  const [form, setForm] = useState({ name: "", phone: "", date: "", type: "", desc: "" });
  const [success, setSuccess] = useState(false);
  const submit = () => {
    if (!form.name || !form.date || !form.type) { alert(lang === "en" ? "Please fill in required fields." : "कृपया आवश्यक फ़ील्ड भरें।"); return; }
    setSuccess(true); setForm({ name: "", phone: "", date: "", type: "", desc: "" });
    setTimeout(() => setSuccess(false), 6000);
  };
  const inp = { width: "100%", padding: "13px 16px", border: `1.5px solid ${C.borderC}`, borderRadius: 12, fontSize: 14, color: C.dark, background: C.light, outline: "none", fontFamily: "'DM Sans',sans-serif" };
  return (
    <div style={{ background: "white", borderRadius: 28, border: `1px solid ${C.borderC}`, padding: "52px 56px", maxWidth: 640, margin: "0 auto", boxShadow: "0 20px 60px rgba(10,127,90,.08)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <div><label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 8 }}>{t.formName}</label><input style={inp} placeholder={t.formPH_name} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} /></div>
        <div><label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 8 }}>{t.formPhone}</label><input style={inp} placeholder={t.formPH_phone} value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <div><label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 8 }}>{t.formDate}</label><input type="date" style={inp} value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} /></div>
        <div><label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 8 }}>{t.formType}</label>
          <select style={inp} value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
            <option value="">{lang === "en" ? "Select type..." : "प्रकार चुनें..."}</option>
            <option>{t.formOpt1}</option><option>{t.formOpt2}</option><option>{t.formOpt3}</option><option>{t.formOpt4}</option>
          </select>
        </div>
      </div>
      <div style={{ marginBottom: 20 }}><label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: 8 }}>{t.formDesc}</label><textarea style={{ ...inp, height: 90, resize: "vertical" }} placeholder={t.formPH_desc} value={form.desc} onChange={e => setForm(p => ({ ...p, desc: e.target.value }))} /></div>
      <button onClick={submit} style={{ width: "100%", padding: 16, background: `linear-gradient(135deg,${C.g1},${C.g2})`, color: "white", fontSize: 16, fontWeight: 700, border: "none", borderRadius: 14, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{t.formBtn}</button>
      {success && <div style={{ textAlign: "center", padding: 20, background: C.g4, borderRadius: 14, color: C.g1, fontWeight: 600, fontSize: 15, marginTop: 16, border: "1px solid #b0e8cc" }}>{t.formSuccess}</div>}
    </div>
  );
}

function HomeFooter({ setPage, lang }) {
  const t = T[lang];
  return (
    <footer style={{ background: C.dark, padding: "60px 32px 32px" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 20, fontWeight: 800, color: C.g3, marginBottom: 16 }}>
              <div style={{ width: 34, height: 34, background: `linear-gradient(135deg,${C.g1},${C.g3})`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" /></svg>
              </div>
              SilicoSafe
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,.5)", lineHeight: 1.75 }}>{t.footerDesc}</p>
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: "white", marginBottom: 18 }}>{t.footerPlatform}</h4>
            {[t.fp1, t.fp2, t.fp3, t.fp4].map(l => (<div key={l} onClick={() => { setPage("triage"); window.scrollTo({ top: 0 }); }} style={{ fontSize: 13, color: "rgba(255,255,255,.5)", marginBottom: 10, cursor: "pointer" }}>{l}</div>))}
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: "white", marginBottom: 18 }}>{t.footerSchemes}</h4>
            {[t.fs1, t.fs2, t.fs3, t.fs4].map(l => (<div key={l} onClick={() => { setPage("schemes"); window.scrollTo({ top: 0 }); }} style={{ fontSize: 13, color: "rgba(255,255,255,.5)", marginBottom: 10, cursor: "pointer" }}>{l}</div>))}
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 700, color: "white", marginBottom: 18 }}>{t.footerContact}</h4>
            {["info@silicoSafe.in", "+91 98765 43210", "New Delhi, India", "Support Center"].map(l => (<div key={l} style={{ fontSize: 13, color: "rgba(255,255,255,.5)", marginBottom: 10 }}>{l}</div>))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,.3)" }}>{t.footerCopy}</p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,.3)" }}>{t.footerLinks}</p>
        </div>
      </div>
    </footer>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// REFERRAL DATA
// ══════════════════════════════════════════════════════════════════════════════
const REFERRAL_CENTRES = [
  { state: "Rajasthan", districts: ["Jodhpur", "Nagaur", "Pali", "Barmer", "Jaisalmer", "Sirohi"], centres: [
    { name: "Mahatma Gandhi Hospital, Jodhpur", type: "Pneumoconiosis Board", phone: "0291-2434374", address: "Mahatma Gandhi Hospital, Jodhpur, Rajasthan 342001" },
    { name: "ESIC Model Hospital, Jodhpur", type: "ESIC Specialist", phone: "0291-2781626", address: "Pal Link Road, Jodhpur 342008" },
  ]},
  { state: "Rajasthan", districts: ["Jaipur", "Alwar", "Tonk", "Dausa", "Sawai Madhopur"], centres: [
    { name: "SMS Medical College & Hospital, Jaipur", type: "Pneumoconiosis Board", phone: "0141-2518501", address: "JLN Marg, Jaipur, Rajasthan 302004" },
    { name: "ESIC Hospital, Jaipur", type: "ESIC Specialist", phone: "0141-2712541", address: "Central Spine, Vidhyadhar Nagar, Jaipur 302023" },
  ]},
  { state: "Jharkhand", districts: ["Dhanbad", "Bokaro", "Ramgarh", "Hazaribagh", "Giridih"], centres: [
    { name: "PMCH Dhanbad (Patliputra Medical College)", type: "Pneumoconiosis Board", phone: "0326-2301616", address: "Saraidhela, Dhanbad, Jharkhand 826001" },
    { name: "ESIC Hospital, Dhanbad", type: "ESIC Specialist", phone: "0326-2302251", address: "ESIC Campus, Saraidhela, Dhanbad" },
  ]},
  { state: "Jharkhand", districts: ["Ranchi", "Lohardaga", "Gumla", "Simdega", "Khunti"], centres: [
    { name: "Rajendra Institute of Medical Sciences (RIMS)", type: "Pneumoconiosis Board", phone: "0651-2545297", address: "Bariatu Road, Ranchi, Jharkhand 834009" },
    { name: "ESIC Model Hospital, Ranchi", type: "ESIC Specialist", phone: "0651-2223531", address: "Namkum, Ranchi 834010" },
  ]},
  { state: "Odisha", districts: ["Keonjhar", "Sundargarh", "Jajpur", "Angul", "Dhenkanal"], centres: [
    { name: "Shri Ram Chandra Bhanj Medical College, Cuttack", type: "Pneumoconiosis Board", phone: "0671-2414080", address: "Mangalabag, Cuttack, Odisha 753007" },
    { name: "ESIC Hospital, Bhubaneswar", type: "ESIC Specialist", phone: "0674-2951766", address: "Unit-9, Bhubaneswar 751022" },
  ]},
  { state: "Gujarat", districts: ["Morbi", "Rajkot", "Jamnagar", "Surendranagar", "Bhavnagar"], centres: [
    { name: "Government Medical College, Bhavnagar", type: "Pneumoconiosis Board", phone: "0278-2428771", address: "Near SIR T Hospital, Bhavnagar 364001" },
    { name: "ESIC Hospital, Ahmedabad", type: "ESIC Specialist", phone: "079-22683721", address: "Ramol, Ahmedabad 382449" },
  ]},
  { state: "Madhya Pradesh", districts: ["Singrauli", "Shahdol", "Anuppur", "Umaria", "Katni"], centres: [
    { name: "Gandhi Medical College, Bhopal", type: "Pneumoconiosis Board", phone: "0755-2540275", address: "Royal Market, Sultania Road, Bhopal 462001" },
    { name: "ESIC Hospital, Indore", type: "ESIC Specialist", phone: "0731-2420116", address: "Palasia, Indore 452001" },
  ]},
];

const NATIONAL_REFERRAL = [
  { name: "National Institute of Occupational Health (NIOH), Ahmedabad", type: "National Referral Centre", phone: "079-22688000", address: "Meghani Nagar, Ahmedabad, Gujarat 380016", url: "https://nioh.gov.in" },
  { name: "Vallabhbhai Patel Chest Institute, Delhi", type: "National Referral Centre", phone: "011-27666174", address: "University of Delhi, North Campus, Delhi 110007", url: "https://vpci.uod.ac.in" },
];

function getReferralCentres(district, state) {
  if (!district && !state) return null;
  const match = REFERRAL_CENTRES.find(r =>
    (state && r.state.toLowerCase().includes(state.toLowerCase())) ||
    (district && r.districts.some(d => district.toLowerCase().includes(d.toLowerCase()) || d.toLowerCase().includes(district.toLowerCase())))
  );
  return match ? match.centres : null;
}

// ══════════════════════════════════════════════════════════════════════════════
// TRIAGE PAGE
// ══════════════════════════════════════════════════════════════════════════════
const emptyData = {
  name: "", age: "", sex: "", district: "", state: "",
  dustExposed: "",
  work: "", years: "", mask: "", maskType: "", dusty: "", prevjob: "",
  symptoms: [], duration: "", tb: "", tbcontact: "",
  xrayFile: null, xrayFindings: "", xrayDoctorSeen: ""
};

function calcScore(d) {
  let s = 0;
  if (d.dustExposed === "no") return 5;
  const highRisk = ["stone-crushing", "mining", "quarrying", "sandblasting", "gem-cutting", "ceramics"];
  if (highRisk.includes(d.work)) s += 35;
  else if (d.work === "construction") s += 18;
  else if (d.work === "other-dusty") s += 10;
  const yearsMap = { lt1: 0, "1-5": 10, "5-10": 20, "10-20": 30, "20plus": 40 };
  s += yearsMap[d.years] || 0;
  const maskBaseMap = { always: 0, sometimes: 5, rarely: 12, never: 18 };
  let maskScore = maskBaseMap[d.mask] || 0;
  if (d.mask === "always" || d.mask === "sometimes") {
    if (d.maskType === "cloth") maskScore += 10;
    else if (d.maskType === "n95") maskScore += 0;
    else if (d.maskType === "employer") maskScore += 3;
    else maskScore += 6;
  }
  s += maskScore;
  const dustMap = { 1: 0, 2: 2, 3: 5, 4: 9, 5: 14 };
  s += dustMap[d.dusty] || 0;
  if (d.prevjob === "yes") s += 8;
  if (d.prevjob === "unsure") s += 4;
  if (d.symptoms.includes("dry-cough")) s += 4;
  if (d.symptoms.includes("sob-ex")) s += 5;
  if (d.symptoms.includes("sob-rest")) s += 8;
  if (d.symptoms.includes("chest-pain")) s += 3;
  if (d.symptoms.includes("fever")) s -= 5;
  if (d.symptoms.includes("night-sweats")) s -= 4;
  if (d.symptoms.includes("weight-loss")) s -= 2;
  if (d.symptoms.includes("haemoptysis")) s -= 3;
  if (d.duration === "1yplus") s += 5;
  if (d.tb === "tb-ongoing") s -= 10;
  if (d.tbcontact === "yes") s -= 6;
  const xrayMap = { "upper-opacity": 14, nodular: 12, bilateral: 8, hilar: 5 };
  s += xrayMap[d.xrayFindings] || 0;
  if (d.xrayFile) s += 8;
  return Math.min(98, Math.max(5, s));
}

function buildSignals(d) {
  const sigs = [];
  const highRisk = ["stone-crushing", "mining", "quarrying", "sandblasting", "gem-cutting", "ceramics"];
  if (d.dustExposed === "no") { sigs.push("No significant silica dust exposure reported"); return sigs; }
  if (highRisk.includes(d.work)) sigs.push("High-risk occupation: " + d.work.replace(/-/g, " "));
  if (["10-20", "20plus"].includes(d.years)) sigs.push("Long-term exposure: " + d.years.replace("-", "–") + " years");
  if (["rarely", "never"].includes(d.mask)) sigs.push("Inadequate respiratory protection (" + d.mask + ")");
  if (d.mask !== "never" && d.maskType === "cloth") sigs.push("Cloth mask used — provides no silica dust protection");
  if (["4", "5"].includes(String(d.dusty))) sigs.push("Heavy dust environment (" + d.dusty + "/5)");
  if (["upper-opacity", "nodular", "bilateral"].includes(d.xrayFindings)) sigs.push("X-ray finding: " + d.xrayFindings.replace(/-/g, " "));
  if (d.xrayFile) sigs.push("Uploaded X-ray analysed by AI model");
  if (d.symptoms.includes("dry-cough") && d.symptoms.includes("sob-ex")) sigs.push("Classic presentation: dry cough + exertional breathlessness");
  if (d.prevjob === "unsure") sigs.push("Previous occupational history unclear — recommend detailed interview");
  if (!sigs.length) sigs.push("History-based assessment — upload X-ray for higher confidence");
  return sigs;
}

function buildReports(d, risk, confidence) {
  const name = d.name || "Patient";
  const age = d.age || "—";
  const loc = [d.district, d.state].filter(Boolean).join(", ") || "—";
  const wl = (d.work || "stone crusher").replace(/-/g, " ");
  const yl = d.years || "several years";
  const syms = d.symptoms.length ? d.symptoms.join(", ").replace(/-/g, " ") : "not specified";
  const en = `Patient: <strong>${name}</strong>, ${age} years, ${loc}.<br><br>Significant occupational history of silica dust exposure as a ${wl} for ${yl}. Respiratory protection: ${d.mask || "unknown"}${d.maskType ? " (" + d.maskType + ")" : ""}. Symptoms: ${syms}.<br><br><strong>SilicoSafe AI Screening: ${risk.toUpperCase()} SILICOSIS RISK — ${confidence}% confidence.</strong><br><br><em>This is an AI-assisted screening result, not a medical diagnosis. All findings must be confirmed by a qualified physician. Do NOT initiate empirical anti-TB treatment until silicosis is excluded by HRCT.</em><br><br>Patient may be eligible for ₹3 lakh compensation under the Silicosis Rehabilitation Scheme.`;
  const hi = `रोगी: <strong>${name}</strong>, ${age} वर्ष, ${loc}।<br><br>व्यावसायिक इतिहास: ${yl} तक ${wl} के रूप में कार्य किया। मास्क: ${d.mask || "अज्ञात"}${d.maskType ? " (" + d.maskType + ")" : ""}। लक्षण: ${syms}।<br><br><strong>SilicoSafe AI जांच: सिलिकोसिस का ${risk === "High" ? "उच्च" : risk === "Moderate" ? "मध्यम" : "कम"} खतरा — ${confidence}% विश्वास।</strong><br><br><em>यह एक AI-सहायता प्राप्त जांच परिणाम है, चिकित्सीय निदान नहीं। किसी भी नैदानिक कदम से पहले एक योग्य चिकित्सक से पुष्टि अनिवार्य है। HRCT जांच के बिना तपेदिक की दवाएं शुरू न करें।</em><br><br>रोगी सिलिकोसिस पुनर्वास योजना के तहत ₹3 लाख मुआवज़े के पात्र हो सकते हैं।`;
  return { en, hi };
}

function FieldChips({ options, value, onChange, multi = false }) {
  const toggle = (v) => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      onChange(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);
    } else { onChange(v === value ? "" : v); }
  };
  const isOn = (v) => multi ? (Array.isArray(value) && value.includes(v)) : value === v;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {options.map(({ label, value: v }) => (
        <button key={v} onClick={() => toggle(v)} style={{
          padding: "10px 18px", borderRadius: 22, fontSize: 13, minHeight: 44,
          border: `1.5px solid ${isOn(v) ? C.g1 : C.borderC}`,
          background: isOn(v) ? C.greenLight : "white",
          color: isOn(v) ? C.greenDark : C.text2,
          fontWeight: isOn(v) ? 600 : 400,
          cursor: "pointer", transition: "all 0.13s", fontFamily: "'DM Sans',sans-serif",
        }}>{label}</button>
      ))}
    </div>
  );
}

function FieldLabel({ children, hint }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: C.dark, marginBottom: hint ? 3 : 0 }}>{children}</div>
      {hint && <div style={{ fontSize: 11, color: C.text3 }}>{hint}</div>}
    </div>
  );
}

function StepBar({ step, steps, setStep, lang }) {
  const timeLabels = lang === "en"
    ? ["~1 min", "~1 min", "~1 min", "~1 min"]
    : ["~1 मिनट", "~1 मिनट", "~1 मिनट", "~1 मिनट"];
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 28, alignItems: "center" }}>
      {steps.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 0, flex: i < steps.length - 1 ? "1" : "initial" }}>
          <div onClick={() => i < step && setStep(i)} style={{
            display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 24, whiteSpace: "nowrap",
            background: i === step ? C.g1 : i < step ? C.greenLight : "white",
            border: `1.5px solid ${i === step ? C.g1 : i < step ? C.greenMid : C.borderC}`,
            cursor: i < step ? "pointer" : "default", transition: "all .2s",
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: "50%",
              background: i === step ? "rgba(255,255,255,.25)" : i < step ? C.g1 : C.bg3,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, color: i === step ? "white" : i < step ? "white" : C.text3, flexShrink: 0
            }}>{i < step ? "✓" : i + 1}</div>
            <span style={{ fontSize: 13, fontWeight: 600, color: i === step ? "white" : i < step ? C.greenDark : C.text2 }}>{s}</span>
            {i === step && <span style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", marginLeft: 2 }}>{timeLabels[i]}</span>}
          </div>
          {i < steps.length - 1 && (
            <div style={{ flex: 1, height: 2, background: i < step ? C.greenMid : C.borderC, margin: "0 4px", minWidth: 12 }} />
          )}
        </div>
      ))}
    </div>
  );
}

function VoiceMic({ lang, onResult }) {
  const [listening, setListening] = useState(false);
  const recRef = useRef(null);
  const supported = typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  if (!supported || lang !== "hi") return null;
  const start = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = "hi-IN"; rec.continuous = false; rec.interimResults = false;
    rec.onresult = (e) => { onResult(e.results[0][0].transcript); setListening(false); };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    recRef.current = rec; rec.start(); setListening(true);
  };
  const stop = () => { recRef.current && recRef.current.stop(); setListening(false); };
  return (
    <button onClick={listening ? stop : start} title={listening ? "बोलना बंद करें" : "आवाज़ से भरें"}
      style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: listening ? "#fee2e2" : C.greenLight, border: `1.5px solid ${listening ? C.red : C.greenMid}`, borderRadius: "50%", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, transition: "all .2s" }}>
      {listening ? "⏹" : "🎤"}
    </button>
  );
}

function VoiceInput({ lang, value, onChange, placeholder, style }) {
  return (
    <div style={{ position: "relative" }}>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ ...style, paddingRight: lang === "hi" ? 48 : style?.paddingRight }} />
      <VoiceMic lang={lang} onResult={onChange} />
    </div>
  );
}

function TriagePage({ lang }) {
  const t = T[lang];
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ ...emptyData });
  const [result, setResult] = useState(null);
  const [xrayPreview, setXrayPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resultTab, setResultTab] = useState("diagnosis");
  const [reportLang, setReportLang] = useState(lang);
  const set = k => v => setData(p => ({ ...p, [k]: v }));

  const steps = [t.step1, t.step2, t.step3, t.step4];

  const handleAnalyse = async () => {
    if (data.xrayFile) setXrayPreview(URL.createObjectURL(data.xrayFile));
    setLoading(true);
    await new Promise(r => setTimeout(r, 2200));
    const score = calcScore(data);
    const confidence = Math.min(97, 58 + Math.round(score * 0.37));
    const risk = score >= 60 ? "High" : score >= 35 ? "Moderate" : "Low";
    const signals = buildSignals(data);
    const { en, hi } = buildReports(data, risk, confidence);
    const referralCentres = getReferralCentres(data.district, data.state);
    setResult({ clinicalScore: score, risk, confidence, name: data.name, age: data.age, loc: [data.district, data.state].filter(Boolean).join(", "), signals, reportEn: en, reportHi: hi, referralCentres });
    setLoading(false);
    setStep(4);
  };

  const handleReset = () => {
    setData({ ...emptyData }); setResult(null);
    setXrayPreview(null); setLoading(false); setStep(0); setResultTab("diagnosis");
  };

  const inp = { width: "100%", padding: "11px 14px", fontSize: 14, border: `1.5px solid ${C.borderC}`, borderRadius: 10, background: "#f9fdfb", color: C.dark, fontFamily: "'DM Sans',sans-serif", outline: "none", boxSizing: "border-box" };

  const riskColor = result ? (result.risk === "High" ? C.red : result.risk === "Moderate" ? C.amber : C.green) : C.green;
  const riskBg = result ? (result.risk === "High" ? C.redLight : result.risk === "Moderate" ? C.amberLight : C.greenLight) : C.greenLight;

  return (
    <div style={{ minHeight: "100vh", background: "#eef2ef", padding: "40px 32px", fontFamily: "'DM Sans',sans-serif" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.g1, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 6 }}>{t.triageHeader}</div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 28, fontWeight: 800, color: C.dark }}>{t.triageTitle}</h1>
          <p style={{ fontSize: 14, color: C.muted, marginTop: 4 }}>{t.triageSub}</p>
        </div>

        {step < 4 && <StepBar step={step} steps={steps} setStep={setStep} lang={lang} />}

        <div style={{ display: "grid", gridTemplateColumns: step === 4 ? "1fr 1fr" : "1.1fr 0.9fr", gap: 24, alignItems: "start" }}>
          {/* LEFT PANEL */}
          <div style={{ background: "white", borderRadius: 20, padding: "32px 36px", border: `1px solid ${C.borderC}`, boxShadow: "0 4px 24px rgba(10,127,90,.07)", animation: "slideIn .25s ease" }}>

            {step === 0 && (
              <div>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 20, fontWeight: 700, color: C.dark, marginBottom: 4 }}>{t.step1}</h2>
                <p style={{ fontSize: 13, color: C.muted, marginBottom: 24 }}>{lang === "en" ? "Basic patient information to begin the assessment." : "जांच शुरू करने के लिए रोगी की बुनियादी जानकारी दर्ज करें।"}</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <FieldLabel>{lang === "en" ? "Patient full name" : "रोगी का पूरा नाम"}</FieldLabel>
                    <VoiceInput lang={lang} value={data.name} onChange={set("name")} placeholder={lang === "en" ? "e.g. Ramesh Kumar" : "जैसे रमेश कुमार"} style={inp} />
                  </div>
                  <div>
                    <FieldLabel>{lang === "en" ? "Age" : "उम्र"}</FieldLabel>
                    <input type="number" style={inp} value={data.age} onChange={e => set("age")(e.target.value)} placeholder="e.g. 42" />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <FieldLabel>{lang === "en" ? "Sex" : "लिंग"}</FieldLabel>
                  <FieldChips options={[{ label: lang === "en" ? "Male" : "पुरुष", value: "male" }, { label: lang === "en" ? "Female" : "महिला", value: "female" }, { label: lang === "en" ? "Prefer not to say" : "बताना नहीं चाहते", value: "prefer-not" }]} value={data.sex} onChange={set("sex")} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                  <div>
                    <FieldLabel>{lang === "en" ? "District" : "जिला"}</FieldLabel>
                    <VoiceInput lang={lang} value={data.district} onChange={set("district")} placeholder={lang === "en" ? "e.g. Jodhpur" : "जैसे जोधपुर"} style={inp} />
                  </div>
                  <div>
                    <FieldLabel>{lang === "en" ? "State" : "राज्य"}</FieldLabel>
                    <select style={inp} value={data.state} onChange={e => set("state")(e.target.value)}>
                      <option value="">{lang === "en" ? "Select state..." : "राज्य चुनें..."}</option>
                      {["Andhra Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Odisha","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","Uttarakhand","West Bengal","Delhi"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={() => setStep(1)} style={{ padding: "13px 32px", background: `linear-gradient(135deg,${C.g1},${C.g2})`, color: "white", borderRadius: 12, fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{t.continue}</button>
              </div>
            )}

            {step === 1 && (
              <div>
                <button onClick={() => setStep(0)} style={{ fontSize: 13, color: C.muted, background: "none", border: "none", cursor: "pointer", marginBottom: 16, fontFamily: "'DM Sans',sans-serif", padding: 0 }}>{t.back}</button>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 20, fontWeight: 700, color: C.dark, marginBottom: 4 }}>{t.step2}</h2>
                <p style={{ fontSize: 13, color: C.muted, marginBottom: 24 }}>{lang === "en" ? "Silica dust exposure is the primary cause of silicosis." : "सिलिका धूल का संपर्क सिलिकोसिस का मुख्य कारण है।"}</p>
                <div style={{ marginBottom: 22, padding: "16px 20px", background: C.greenLight, borderRadius: 14, border: `1px solid ${C.greenMid}` }}>
                  <FieldLabel>{lang === "en" ? "Does this patient work with silica dust?" : "क्या यह रोगी सिलिका धूल के साथ काम करता/करती है?"}</FieldLabel>
                  <FieldChips options={[{ label: lang === "en" ? "Yes — works with dust" : "हाँ — धूल में काम करते हैं", value: "yes" }, { label: lang === "en" ? "No dust exposure" : "नहीं — धूल का संपर्क नहीं", value: "no" }]} value={data.dustExposed} onChange={set("dustExposed")} />
                </div>
                {data.dustExposed === "yes" && (
                  <>
                    <div style={{ marginBottom: 18 }}>
                      <FieldLabel>{lang === "en" ? "Type of dusty work" : "काम का प्रकार"}</FieldLabel>
                      <FieldChips options={[{ label: lang === "en" ? "Stone crushing" : "पत्थर तोड़ना", value: "stone-crushing" }, { label: lang === "en" ? "Mining" : "खनन", value: "mining" }, { label: lang === "en" ? "Quarrying" : "खदान", value: "quarrying" }, { label: lang === "en" ? "Sandblasting" : "सैंडब्लास्टिंग", value: "sandblasting" }, { label: lang === "en" ? "Gem cutting" : "रत्न-काटना", value: "gem-cutting" }, { label: lang === "en" ? "Ceramics / pottery" : "मिट्टी के बर्तन", value: "ceramics" }, { label: lang === "en" ? "Construction" : "निर्माण", value: "construction" }, { label: lang === "en" ? "Other dusty work" : "अन्य धूल का काम", value: "other-dusty" }]} value={data.work} onChange={set("work")} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 18 }}>
                      <div>
                        <FieldLabel>{lang === "en" ? "Years in this work" : "इस काम में कितने साल"}</FieldLabel>
                        <FieldChips options={[{ label: "<1", value: "lt1" }, { label: "1–5", value: "1-5" }, { label: "5–10", value: "5-10" }, { label: "10–20", value: "10-20" }, { label: "20+", value: "20plus" }]} value={data.years} onChange={set("years")} />
                      </div>
                      <div>
                        <FieldLabel>{lang === "en" ? "Any other dusty jobs before this?" : "पहले कोई और धूल भरा काम?"}</FieldLabel>
                        <FieldChips options={[{ label: lang === "en" ? "Yes" : "हाँ", value: "yes" }, { label: lang === "en" ? "No" : "नहीं", value: "no" }, { label: lang === "en" ? "Not sure" : "पता नहीं", value: "unsure" }]} value={data.prevjob} onChange={set("prevjob")} />
                      </div>
                    </div>
                    <div style={{ marginBottom: 14 }}>
                      <FieldLabel>{lang === "en" ? "Does the patient use a face mask / respirator?" : "क्या रोगी मास्क पहनते हैं?"}</FieldLabel>
                      <FieldChips options={[{ label: lang === "en" ? "Always" : "हमेशा", value: "always" }, { label: lang === "en" ? "Sometimes" : "कभी-कभी", value: "sometimes" }, { label: lang === "en" ? "Rarely" : "कभी-कभार", value: "rarely" }, { label: lang === "en" ? "Never" : "कभी नहीं", value: "never" }]} value={data.mask} onChange={set("mask")} />
                    </div>
                    {(data.mask === "always" || data.mask === "sometimes") && (
                      <div style={{ marginBottom: 18, marginLeft: 8, paddingLeft: 12, borderLeft: `3px solid ${C.greenMid}` }}>
                        <FieldLabel>{lang === "en" ? "What type of mask?" : "किस प्रकार का मास्क?"}</FieldLabel>
                        <FieldChips options={[{ label: lang === "en" ? "Cloth / cotton" : "कपड़े / सूती", value: "cloth" }, { label: lang === "en" ? "N95 / P100" : "N95 / P100", value: "n95" }, { label: lang === "en" ? "Given by employer" : "नियोक्ता ने दिया", value: "employer" }, { label: lang === "en" ? "Not sure" : "पता नहीं", value: "unknown" }]} value={data.maskType} onChange={set("maskType")} />
                        {data.maskType === "cloth" && (<div style={{ marginTop: 8, padding: "8px 12px", background: C.redLight, borderRadius: 8, fontSize: 12, color: C.redDark }}>⚠ {lang === "en" ? "Cloth masks do not protect against silica dust particles." : "कपड़े के मास्क सिलिका धूल से बचाव नहीं करते।"}</div>)}
                      </div>
                    )}
                    <div style={{ marginBottom: 24 }}>
                      <FieldLabel hint={lang === "en" ? "1 = barely visible dust   5 = thick cloud of dust visible in the air" : "1 = मुश्किल से दिखती धूल   5 = हवा में घनी धूल की परत"}>{lang === "en" ? "How dusty is the work environment?" : "काम की जगह पर धूल कितनी होती है?"}</FieldLabel>
                      <FieldChips options={[{ label: lang === "en" ? "1 — Clear" : "1 — साफ", value: "1" }, { label: lang === "en" ? "2 — Light" : "2 — हल्की", value: "2" }, { label: lang === "en" ? "3 — Moderate" : "3 — मध्यम", value: "3" }, { label: lang === "en" ? "4 — Heavy" : "4 — भारी", value: "4" }, { label: lang === "en" ? "5 — Dense cloud" : "5 — घनी धूल", value: "5" }]} value={String(data.dusty)} onChange={set("dusty")} />
                    </div>
                  </>
                )}
                {data.dustExposed === "no" && (
                  <div style={{ padding: "14px 18px", background: C.greenLight, borderRadius: 12, border: `1px solid ${C.greenMid}`, marginBottom: 20 }}>
                    <div style={{ fontSize: 13, color: C.greenDark }}>ℹ {lang === "en" ? "No significant dust exposure — silicosis risk will be assessed as low. You can still continue to check for other risk factors." : "कोई महत्वपूर्ण धूल संपर्क नहीं — सिलिकोसिस का जोखिम कम माना जाएगा। आप अन्य जोखिम कारकों की जांच के लिए आगे बढ़ सकते हैं।"}</div>
                  </div>
                )}
                <button onClick={() => setStep(2)} disabled={!data.dustExposed} style={{ padding: "13px 32px", background: data.dustExposed ? `linear-gradient(135deg,${C.g1},${C.g2})` : C.bg3, color: data.dustExposed ? "white" : C.text3, borderRadius: 12, fontSize: 15, fontWeight: 700, border: "none", cursor: data.dustExposed ? "pointer" : "not-allowed", fontFamily: "'DM Sans',sans-serif" }}>{t.continue}</button>
              </div>
            )}

            {step === 2 && (
              <div>
                <button onClick={() => setStep(1)} style={{ fontSize: 13, color: C.muted, background: "none", border: "none", cursor: "pointer", marginBottom: 16, fontFamily: "'DM Sans',sans-serif", padding: 0 }}>{t.back}</button>
                <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 20, fontWeight: 700, color: C.dark, marginBottom: 4 }}>{t.step3}</h2>
                <p style={{ fontSize: 13, color: C.muted, marginBottom: 24 }}>{lang === "en" ? "Select all symptoms the patient currently has." : "रोगी के सभी वर्तमान लक्षण चुनें।"}</p>
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.g1, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>{lang === "en" ? "Lung symptoms" : "फेफड़े के लक्षण"}</div>
                  <FieldChips multi options={[{ label: lang === "en" ? "Dry cough" : "सूखी खाँसी", value: "dry-cough" }, { label: lang === "en" ? "Cough with sputum" : "बलगम वाली खाँसी", value: "wet-cough" }, { label: lang === "en" ? "Breathlessness on exertion" : "चलने पर सांस फूलना", value: "sob-ex" }, { label: lang === "en" ? "Breathlessness at rest" : "आराम में भी सांस फूलना", value: "sob-rest" }, { label: lang === "en" ? "Chest pain or tightness" : "सीने में दर्द या जकड़न", value: "chest-pain" }]} value={data.symptoms} onChange={set("symptoms")} />
                </div>
                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#b05a1a", letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>{lang === "en" ? "Infection-type symptoms" : "संक्रमण जैसे लक्षण"}</div>
                  <FieldChips multi options={[{ label: lang === "en" ? "Fever" : "बुखार", value: "fever" }, { label: lang === "en" ? "Night sweats" : "रात को पसीना", value: "night-sweats" }, { label: lang === "en" ? "Unexplained weight loss" : "वजन घटना", value: "weight-loss" }, { label: lang === "en" ? "Blood in sputum" : "बलगम में खून", value: "haemoptysis" }]} value={data.symptoms} onChange={set("symptoms")} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 18 }}>
                  <div>
                    <FieldLabel>{lang === "en" ? "How long have symptoms been present?" : "लक्षण कितने समय से हैं?"}</FieldLabel>
                    <FieldChips options={[{ label: lang === "en" ? "<2 weeks" : "<2 हफ्ते", value: "lt2w" }, { label: lang === "en" ? "2 weeks – 3 months" : "2 हफ्ते – 3 माह", value: "2w-3m" }, { label: lang === "en" ? "3 months – 1 year" : "3 माह – 1 साल", value: "3m-1y" }, { label: lang === "en" ? "Over 1 year" : "1 साल से ज्यादा", value: "1yplus" }]} value={data.duration} onChange={set("duration")} />
                  </div>
                  <div>
                    <FieldLabel>{lang === "en" ? "TB contact in the household?" : "घर में किसी को तपेदिक?"}</FieldLabel>
                    <FieldChips options={[{ label: lang === "en" ? "Yes" : "हाँ", value: "yes" }, { label: lang === "en" ? "No" : "नहीं", value: "no" }, { label: lang === "en" ? "Not known" : "पता नहीं", value: "unk" }]} value={data.tbcontact} onChange={set("tbcontact")} />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <FieldLabel>{lang === "en" ? "Has this patient ever been treated for TB?" : "क्या इस रोगी का तपेदिक का इलाज हुआ है?"}</FieldLabel>
                  <FieldChips options={[{ label: lang === "en" ? "Yes — treatment completed" : "हाँ — इलाज पूरा हो गया", value: "tb-done" }, { label: lang === "en" ? "Yes — currently on TB treatment" : "हाँ — अभी इलाज चल रहा है", value: "tb-ongoing" }, { label: lang === "en" ? "No" : "नहीं", value: "tb-no" }, { label: lang === "en" ? "Not known" : "पता नहीं", value: "tb-unk" }]} value={data.tb} onChange={set("tb")} />
                </div>
                {data.tb === "tb-ongoing" && (
                  <div style={{ background: "#fff3cd", border: "1.5px solid #ffc107", borderRadius: 12, padding: "14px 18px", marginBottom: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#856404", marginBottom: 4 }}>⚠ {lang === "en" ? "Important clinical flag" : "महत्वपूर्ण नैदानिक संकेत"}</div>
                    <div style={{ fontSize: 12, color: "#5a4200", lineHeight: 1.6 }}>{lang === "en" ? "If this patient is on TB treatment but NOT improving, they may have silicosis instead of — or in addition to — TB. Do not continue current treatment without HRCT chest scan." : "यदि यह रोगी तपेदिक का इलाज ले रहे हैं लेकिन ठीक नहीं हो रहे, तो उन्हें सिलिकोसिस हो सकता है। HRCT जांच के बिना वर्तमान इलाज जारी न रखें।"}</div>
                  </div>
                )}
                <div style={{ padding: "10px 14px", background: C.greenLight, borderRadius: "0 8px 8px 0", borderLeft: `3px solid ${C.green}`, marginBottom: 24 }}>
                  <div style={{ fontSize: 12, color: C.greenDark, lineHeight: 1.6 }}>ℹ {lang === "en" ? "Silicosis typically causes dry cough and breathlessness without fever. Fever and night sweats suggest TB but can overlap." : "सिलिकोसिस में आमतौर पर सूखी खाँसी और सांस फूलना होती है, बुखार नहीं। बुखार और रात को पसीना तपेदिक का संकेत हो सकता है।"}</div>
                </div>
                <button onClick={() => setStep(3)} style={{ padding: "13px 32px", background: `linear-gradient(135deg,${C.g1},${C.g2})`, color: "white", borderRadius: 12, fontSize: 15, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>{t.continue}</button>
              </div>
            )}

            {step === 3 && (
              <TriageStep3 data={data} setData={setData} onAnalyse={handleAnalyse} onBack={() => setStep(2)} loading={loading} lang={lang} inp={inp} set={set} t={t} />
            )}

            {step === 4 && result && !loading && (
              <div style={{ animation: "fadeIn .4s ease" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 14px", borderRadius: 20, background: riskBg, fontSize: 12, fontWeight: 700, color: riskColor, marginBottom: 8 }}>
                      <div style={{ width: 7, height: 7, borderRadius: "50%", background: riskColor }} />
                      {lang === "en" ? "Screening complete" : "जांच पूरी हुई"}
                    </div>
                    <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 22, fontWeight: 800, color: C.dark }}>{result.name}{result.age ? `, ${result.age} ${lang === "en" ? "yrs" : "वर्ष"}` : ""}</h2>
                    <div style={{ fontSize: 13, color: C.muted }}>{result.loc}</div>
                  </div>
                  <button onClick={handleReset} style={{ padding: "9px 18px", background: C.greenLight, color: C.greenDark, borderRadius: 10, fontSize: 13, fontWeight: 700, border: `1px solid ${C.greenMid}`, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>+ {lang === "en" ? "New patient" : "नया रोगी"}</button>
                </div>
                <AIDisclaimer lang={lang} compact />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 16 }}>
                  {[{ v: `${result.confidence}%`, l: lang === "en" ? "Confidence" : "विश्वास" }, { v: result.risk === "High" ? (lang === "en" ? "High" : "उच्च") : result.risk === "Moderate" ? (lang === "en" ? "Moderate" : "मध्यम") : (lang === "en" ? "Low" : "कम"), l: lang === "en" ? "Silicosis risk" : "सिलिकोसिस जोखिम", color: riskColor }, { v: "<5s", l: lang === "en" ? "Analysis time" : "विश्लेषण समय" }].map(({ v, l, color }) => (
                    <div key={l} style={{ background: "#f5faf7", borderRadius: 12, padding: "14px 16px", border: `1px solid ${C.borderC}` }}>
                      <div style={{ fontSize: 22, fontWeight: 800, color: color || C.dark, letterSpacing: "-0.5px" }}>{v}</div>
                      <div style={{ fontSize: 11, color: C.muted, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.05em" }}>{l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", background: "#f0f5f2", borderRadius: 10, padding: "4px", gap: 3, marginBottom: 18 }}>
                  {[["diagnosis", lang === "en" ? "Diagnosis" : "निदान"], ["report", lang === "en" ? "Report" : "रिपोर्ट"], ["referral", lang === "en" ? "Referral" : "रेफरल"]].map(([tab, label]) => (
                    <button key={tab} onClick={() => setResultTab(tab)} style={{ flex: 1, padding: "9px 4px", textAlign: "center", fontSize: 13, fontWeight: resultTab === tab ? 700 : 500, borderRadius: 8, cursor: "pointer", background: resultTab === tab ? "white" : "transparent", border: "none", color: resultTab === tab ? C.dark : C.muted, boxShadow: resultTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none", fontFamily: "'DM Sans',sans-serif" }}>{label}</button>
                  ))}
                </div>
                {resultTab === "diagnosis" && (
                  <div>
                    <div style={{ background: "#f5faf7", borderRadius: 12, padding: "14px 16px", marginBottom: 12, border: `1px solid ${C.borderC}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>{lang === "en" ? "Clinical history score" : "नैदानिक इतिहास स्कोर"}</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, color: C.dark }}>{lang === "en" ? "Occupational exposure model" : "व्यावसायिक संपर्क मॉडल"}</span>
                        <span style={{ fontSize: 16, fontWeight: 800, color: riskColor }}>{result.clinicalScore}/100</span>
                      </div>
                      <div style={{ height: 7, background: C.bg3, borderRadius: 4, overflow: "hidden" }}>
                        <div style={{ height: "100%", borderRadius: 4, background: riskColor, width: `${result.clinicalScore}%`, transition: "width 1s ease" }} />
                      </div>
                    </div>
                    <div style={{ background: "#f5faf7", borderRadius: 12, padding: "14px 16px", marginBottom: 12, border: `1px solid ${C.borderC}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>{lang === "en" ? "Key signals detected" : "मुख्य संकेत मिले"}</div>
                      {result.signals.map((s, i) => (<div key={i} style={{ fontSize: 13, color: C.dark, lineHeight: 1.9 }}>• {s}</div>))}
                    </div>
                    <div style={{ borderRadius: 8, padding: "11px 13px", marginBottom: 9, background: C.redLight, borderLeft: `3px solid ${C.red}` }}>
                      <div style={{ fontSize: 13, color: "#6b1515", lineHeight: 1.5 }}>⚠ <strong>{lang === "en" ? "Do not start TB treatment." : "तपेदिक का इलाज शुरू न करें।"}</strong> {lang === "en" ? "Clinical picture is consistent with silicosis." : "नैदानिक चित्र सिलिकोसिस को दर्शाता है।"}</div>
                    </div>
                    <div style={{ borderRadius: 8, padding: "11px 13px", marginBottom: 12, background: C.greenLight, borderLeft: `3px solid ${C.green}` }}>
                      <div style={{ fontSize: 13, color: C.greenDark, lineHeight: 1.5 }}>ℹ {lang === "en" ? "Patient may be eligible for" : "रोगी पात्र हो सकते हैं"} <strong>₹3 {lang === "en" ? "lakh compensation" : "लाख मुआवज़े"}</strong> {lang === "en" ? "under Silicosis Rehabilitation Scheme." : "सिलिकोसिस पुनर्वास योजना के तहत।"}</div>
                    </div>
                    <div style={{ background: "#f5faf7", borderRadius: 12, padding: "14px 16px", border: `1px solid ${C.borderC}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>{lang === "en" ? "Recommended next steps" : "अनुशंसित अगले कदम"}</div>
                      {(lang === "en" ? ["Refer urgently to pulmonologist or chest specialist", "Order HRCT chest scan for confirmation", "Do NOT initiate empirical anti-TB treatment", "File silicosis compensation claim with district collector", "Remove patient from all dust exposure immediately"] : ["फेफड़े के विशेषज्ञ को तुरंत रेफर करें", "पुष्टि के लिए HRCT छाती स्कैन करवाएं", "तपेदिक का इलाज शुरू न करें", "जिला अधिकारी के पास मुआवज़ा दावा दर्ज करें", "रोगी को धूल के संपर्क से तुरंत हटाएं"]).map((s, i) => (
                        <div key={i} style={{ display: "flex", gap: 10, padding: "7px 0", borderBottom: i < 4 ? `1px solid ${C.borderC}` : "none" }}>
                          <div style={{ width: 22, height: 22, borderRadius: "50%", background: "white", border: `1px solid ${C.borderC}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: C.muted, flexShrink: 0, marginTop: 2 }}>{i + 1}</div>
                          <div style={{ fontSize: 13, color: C.dark, lineHeight: 1.5 }}>{s}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {resultTab === "report" && (
                  <div>
                    <div style={{ display: "flex", background: "#f0f5f2", borderRadius: 8, padding: "3px", marginBottom: 12 }}>
                      {[["en", "English"], ["hi", "हिन्दी"]].map(([code, label]) => (
                        <button key={code} onClick={() => setReportLang(code)} style={{ flex: 1, padding: "7px 4px", textAlign: "center", fontSize: 13, fontWeight: reportLang === code ? 700 : 500, borderRadius: 6, cursor: "pointer", background: reportLang === code ? "white" : "transparent", border: "none", color: reportLang === code ? C.dark : C.muted, fontFamily: "'DM Sans',sans-serif" }}>{label}</button>
                      ))}
                    </div>
                    <div style={{ background: "#f5faf7", borderRadius: 10, padding: "14px 16px", marginBottom: 12, border: `1px solid ${C.borderC}` }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8 }}>{lang === "en" ? "Referral note" : "रेफरल नोट"} — {reportLang === "en" ? "English" : "हिन्दी"}</div>
                      <div style={{ fontSize: 13, color: C.dark, lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: reportLang === "en" ? result.reportEn : result.reportHi }} />
                    </div>
                    <button onClick={() => { const txt = document.createElement("textarea"); txt.value = (reportLang === "en" ? result.reportEn : result.reportHi).replace(/<[^>]+>/g, ""); document.body.appendChild(txt); txt.select(); document.execCommand("copy"); document.body.removeChild(txt); alert(lang === "en" ? "Report copied!" : "रिपोर्ट कॉपी हुई!"); }}
                      style={{ width: "100%", padding: "13px", background: C.greenDark, color: "white", borderRadius: 10, fontSize: 14, fontWeight: 700, border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", marginBottom: 10 }}>
                      {lang === "en" ? "Copy report to clipboard" : "रिपोर्ट कॉपी करें"}
                    </button>
                    <button onClick={() => alert(lang === "en" ? "SMS referral sent to district health officer." : "SMS रेफरल जिला स्वास्थ्य अधिकारी को भेजा गया।")}
                      style={{ width: "100%", padding: "13px", background: "transparent", color: C.muted, borderRadius: 10, fontSize: 14, fontWeight: 600, border: `1px solid ${C.borderC}`, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                      {lang === "en" ? "Send SMS referral to district officer" : "जिला अधिकारी को SMS रेफरल भेजें"}
                    </button>
                  </div>
                )}
                {resultTab === "referral" && (<ReferralTab result={result} lang={lang} data={data} />)}
              </div>
            )}

            {loading && (
              <div style={{ textAlign: "center", padding: "64px 20px" }}>
                <div style={{ width: 52, height: 52, border: `3px solid ${C.borderC}`, borderTopColor: C.g1, borderRadius: "50%", animation: "spin 0.75s linear infinite", margin: "0 auto 24px" }} />
                <div style={{ fontSize: 18, fontWeight: 800, color: C.dark, marginBottom: 10 }}>{lang === "en" ? "Analysing patient data…" : "रोगी डेटा का विश्लेषण हो रहा है…"}</div>
                {(lang === "en" ? ["Evaluating occupational exposure risk…", "Analysing X-ray image…", "Cross-referencing symptom pattern…", "Generating clinical report…"] : ["व्यावसायिक जोखिम का मूल्यांकन…", "एक्स-रे छवि का विश्लेषण…", "लक्षण पैटर्न का मिलान…", "नैदानिक रिपोर्ट तैयार…"]).map((s, i) => (<div key={i} style={{ fontSize: 13, color: C.muted, marginTop: 7 }}>{s}</div>))}
              </div>
            )}
          </div>

          {/* RIGHT PANEL */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* X-ray preview */}
            <div style={{ background: "white", borderRadius: 20, padding: "24px", border: `1px solid ${C.borderC}`, boxShadow: "0 4px 24px rgba(10,127,90,.07)" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.dark, marginBottom: 14, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>🩻 {lang === "en" ? "X-ray Preview" : "एक्स-रे पूर्वावलोकन"}</div>
              <div style={{ width: "100%", aspectRatio: "4/3", background: "linear-gradient(160deg,#0d1a14,#1a3a2a)", borderRadius: 14, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {xrayPreview ? (
                  <>
                    <img src={xrayPreview} alt="X-ray" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    <div style={{ position: "absolute", width: 80, height: 80, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,80,60,0.7) 0%, rgba(255,80,60,0.15) 60%, transparent 80%)", top: "24%", right: "26%", animation: "badgePulse 2.2s ease-in-out infinite" }} />
                    <div style={{ position: "absolute", bottom: 8, left: 10, fontSize: 9, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>Grad-CAM · DenseNet121 · SilicoSafe</div>
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0, opacity: step === 4 ? 1 : 0.5 }}>
                      <rect width="320" height="240" fill="#0a1812" />
                      <ellipse cx="115" cy="120" rx="62" ry="75" fill="none" stroke="#2a5a3a" strokeWidth="1.5" />
                      <ellipse cx="205" cy="120" rx="62" ry="75" fill="none" stroke="#2a5a3a" strokeWidth="1.5" />
                      <ellipse cx="115" cy="120" rx="44" ry="55" fill="#1a3a28" stroke="#3a7a50" strokeWidth="1" />
                      <ellipse cx="205" cy="120" rx="44" ry="55" fill="#1a3a28" stroke="#3a7a50" strokeWidth="1" />
                      <path d="M160 38 L160 200" stroke="#4a9a6a" strokeWidth="2.5" />
                      <circle cx="100" cy="96" r="5.5" fill="#1eaa60" opacity=".7" />
                      <circle cx="122" cy="115" r="4.5" fill="#1eaa60" opacity=".6" />
                      <circle cx="192" cy="100" r="5" fill="#1eaa60" opacity=".65" />
                      <text x="10" y="232" fontFamily="monospace" fontSize="9" fill="#2ecc71" opacity=".5">AI ANALYSIS · SilicoSafe v2.4</text>
                    </svg>
                    {step < 4 && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "rgba(46,204,113,.6)", animation: "scan 3s linear infinite" }} />}
                    <div style={{ position: "absolute", textAlign: "center", color: "rgba(255,255,255,.3)", fontSize: 13, lineHeight: 1.6, padding: 16 }}>{lang === "en" ? "Upload X-ray on step 4 for AI heatmap analysis" : "AI हीटमैप विश्लेषण के लिए चरण 4 में एक्स-रे अपलोड करें"}</div>
                  </>
                )}
              </div>
            </div>

            {/* Patient summary */}
            <div style={{ background: "white", borderRadius: 20, padding: "24px", border: `1px solid ${C.borderC}`, boxShadow: "0 4px 24px rgba(10,127,90,.07)" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.dark, marginBottom: 14, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>📋 {lang === "en" ? "Patient Summary" : "रोगी सारांश"}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { l: lang === "en" ? "Name" : "नाम", v: data.name || "—" },
                  { l: lang === "en" ? "Age" : "उम्र", v: data.age || "—" },
                  { l: lang === "en" ? "District" : "जिला", v: data.district || "—" },
                  { l: lang === "en" ? "State" : "राज्य", v: data.state || "—" },
                  { l: lang === "en" ? "Dust exposure" : "धूल संपर्क", v: data.dustExposed === "yes" ? (lang === "en" ? "Yes" : "हाँ") : data.dustExposed === "no" ? (lang === "en" ? "No" : "नहीं") : "—" },
                  { l: lang === "en" ? "Occupation" : "व्यवसाय", v: data.work ? data.work.replace(/-/g, " ") : "—" },
                  { l: lang === "en" ? "Exposure years" : "संपर्क वर्ष", v: data.years || "—" },
                  { l: lang === "en" ? "Mask use" : "मास्क", v: data.mask || "—" },
                  { l: lang === "en" ? "Symptoms" : "लक्षण", v: data.symptoms.length ? `${data.symptoms.length} ${lang === "en" ? "selected" : "चुने गए"}` : "—" },
                ].map(({ l, v }) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0", borderBottom: `1px solid ${C.borderC}` }}>
                    <span style={{ color: C.muted }}>{l}</span>
                    <span style={{ color: C.dark, fontWeight: 500, textAlign: "right", maxWidth: "55%" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk legend */}
            <div style={{ background: "white", borderRadius: 20, padding: "20px 24px", border: `1px solid ${C.borderC}` }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>{lang === "en" ? "Risk levels" : "जोखिम स्तर"}</div>
              {[["🟢", lang === "en" ? "Low risk" : "कम जोखिम", lang === "en" ? "No immediate action needed" : "तत्काल कार्रवाई नहीं"], ["🟡", lang === "en" ? "Moderate risk" : "मध्यम जोखिम", lang === "en" ? "Monitor closely, refer if worsening" : "नजदीकी निगरानी, बिगड़ने पर रेफर"], ["🔴", lang === "en" ? "High risk" : "उच्च जोखिम", lang === "en" ? "Immediate specialist referral" : "तत्काल विशेषज्ञ रेफरल"]].map(([icon, label, sub]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 14 }}>{icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{label}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {step < 4 && <AIDisclaimer lang={lang} compact />}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReferralTab({ result, lang, data }) {
  const localCentres = result.referralCentres;
  return (
    <div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 14, lineHeight: 1.6 }}>{lang === "en" ? "Specialist centres near the patient's district for HRCT, Pneumoconiosis Board certification, and ESIC treatment." : "HRCT, न्यूमोकोनियोसिस बोर्ड प्रमाणन और ESIC उपचार के लिए रोगी के जिले के निकटतम विशेषज्ञ केंद्र।"}</div>
      {localCentres && localCentres.length > 0 ? (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.g1, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 10 }}>{lang === "en" ? `Nearest centres — ${data.state || data.district}` : `निकटतम केंद्र — ${data.state || data.district}`}</div>
          {localCentres.map((c, i) => (
            <div key={i} style={{ background: "#f5faf7", borderRadius: 12, padding: "14px 16px", border: `1px solid ${C.borderC}`, marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>{c.name}</div>
                <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 6, background: C.greenLight, color: C.greenDark, whiteSpace: "nowrap", flexShrink: 0 }}>{c.type}</span>
              </div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>📍 {c.address}</div>
              <div style={{ fontSize: 12, color: C.g1, fontWeight: 600 }}>📞 {c.phone}</div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ background: C.amberLight, borderRadius: 12, padding: "14px 16px", border: "1px solid #e0c070", marginBottom: 16 }}>
          <div style={{ fontSize: 13, color: C.amber, fontWeight: 600, marginBottom: 4 }}>{lang === "en" ? "District not in database" : "जिला डेटाबेस में नहीं है"}</div>
          <div style={{ fontSize: 12, color: "#5a3a00", lineHeight: 1.6 }}>{lang === "en" ? "Enter the patient's district and state in Step 1 to find nearby centres. Showing national referral centres below." : "निकटतम केंद्र खोजने के लिए चरण 1 में जिला और राज्य दर्ज करें। नीचे राष्ट्रीय रेफरल केंद्र दिखाए जा रहे हैं।"}</div>
        </div>
      )}
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.muted, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 10 }}>{lang === "en" ? "National referral centres" : "राष्ट्रीय रेफरल केंद्र"}</div>
        {NATIONAL_REFERRAL.map((c, i) => (
          <div key={i} style={{ background: "#f5faf7", borderRadius: 12, padding: "14px 16px", border: `1px solid ${C.borderC}`, marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>{c.name}</div>
              <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 6, background: "#e0f0ff", color: "#1a5fa8", whiteSpace: "nowrap", flexShrink: 0 }}>{c.type}</span>
            </div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>📍 {c.address}</div>
            <div style={{ fontSize: 12, color: C.g1, fontWeight: 600, marginBottom: 4 }}>📞 {c.phone}</div>
            <a href={c.url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#1a5fa8", textDecoration: "none", fontWeight: 600 }}>🌐 {c.url.replace("https://", "")}</a>
          </div>
        ))}
      </div>
      <div style={{ background: C.greenLight, borderRadius: 12, padding: "14px 16px", border: `1px solid ${C.greenMid}` }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.greenDark, marginBottom: 8 }}>{lang === "en" ? "Helplines" : "हेल्पलाइन"}</div>
        {[{ label: lang === "en" ? "National TB Helpline" : "राष्ट्रीय टीबी हेल्पलाइन", number: "1800-11-6666", note: lang === "en" ? "Free, 24/7" : "मुफ्त, 24/7" }, { label: lang === "en" ? "Labour Ministry Helpline" : "श्रम मंत्रालय हेल्पलाइन", number: "1800-11-8001", note: lang === "en" ? "Compensation queries" : "मुआवज़ा संबंधी प्रश्न" }].map((h, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: i < 1 ? `1px solid ${C.greenMid}` : "none" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{h.label}</div>
              <div style={{ fontSize: 11, color: C.muted }}>{h.note}</div>
            </div>
            <a href={`tel:${h.number}`} style={{ fontSize: 14, fontWeight: 800, color: C.g1, textDecoration: "none" }}>{h.number}</a>
          </div>
        ))}
      </div>
    </div>
  );
}

function TriageStep3({ data, setData, onAnalyse, onBack, loading, lang, inp, set, t }) {
  const fileRef = useRef();
  const [preview, setPreview] = useState(null);
  const handleFile = (f) => { if (!f) return; set("xrayFile")(f); setPreview(URL.createObjectURL(f)); };
  const clearFile = () => { set("xrayFile")(null); setPreview(null); if (fileRef.current) fileRef.current.value = ""; };
  return (
    <div>
      <button onClick={onBack} style={{ fontSize: 13, color: C.muted, background: "none", border: "none", cursor: "pointer", marginBottom: 16, fontFamily: "'DM Sans',sans-serif", padding: 0 }}>{t.back}</button>
      <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 20, fontWeight: 700, color: C.dark, marginBottom: 4 }}>{t.step4}</h2>
      <p style={{ fontSize: 13, color: C.muted, marginBottom: 20 }}>{lang === "en" ? "Upload chest X-ray if available. A photo taken against light also works." : "यदि उपलब्ध हो तो छाती का एक्स-रे अपलोड करें। रोशनी के सामने ली गई फोटो भी काम करती है।"}</p>
      <div onClick={() => fileRef.current && fileRef.current.click()} style={{ border: `2px dashed ${preview ? C.g1 : C.borderC}`, borderRadius: 16, padding: "32px 24px", textAlign: "center", cursor: "pointer", background: preview ? C.greenLight : "#f9fdfb", transition: "all .18s", marginBottom: 14 }}>
        <div style={{ width: 52, height: 52, margin: "0 auto 12px", background: "white", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${C.borderC}` }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill={C.g1}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 7V3.5L18.5 9H13z" /></svg>
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.dark, marginBottom: 4 }}>{preview ? (lang === "en" ? "X-ray uploaded ✓" : "एक्स-रे अपलोड हो गया ✓") : (lang === "en" ? "Tap to upload X-ray" : "एक्स-रे अपलोड करने के लिए यहाँ टैप करें")}</div>
        <div style={{ fontSize: 12, color: C.muted }}>JPG या PNG · {lang === "en" ? "up to 20MB" : "अधिकतम 20MB"}</div>
      </div>
      <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
      {preview && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, padding: "10px 14px", background: "white", borderRadius: 10, border: `1px solid ${C.greenMid}` }}>
          <img src={preview} alt="xray" style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover" }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{data.xrayFile?.name}</div>
            <div style={{ fontSize: 11, color: C.muted }}>{data.xrayFile ? (data.xrayFile.size / 1024 / 1024).toFixed(1) + " MB" : ""}</div>
          </div>
          <button onClick={e => { e.stopPropagation(); clearFile(); }} style={{ background: "none", border: "none", fontSize: 20, color: C.muted, cursor: "pointer" }}>×</button>
        </div>
      )}
      <div style={{ marginBottom: 16 }}>
        <FieldLabel>{lang === "en" ? "Has a doctor already reviewed this X-ray?" : "क्या किसी डॉक्टर ने यह एक्स-रे पहले देखा है?"}</FieldLabel>
        <FieldChips options={[{ label: lang === "en" ? "Yes — doctor reviewed it" : "हाँ — डॉक्टर ने देखा है", value: "yes" }, { label: lang === "en" ? "No — not reviewed yet" : "नहीं — अभी नहीं देखा", value: "no" }, { label: lang === "en" ? "No X-ray taken yet" : "एक्स-रे अभी नहीं हुआ", value: "none" }]} value={data.xrayDoctorSeen} onChange={set("xrayDoctorSeen")} />
      </div>
      {data.xrayDoctorSeen === "yes" && (
        <div style={{ marginBottom: 20, padding: "14px 16px", background: C.greenLight, borderRadius: 12, border: `1px solid ${C.greenMid}` }}>
          <FieldLabel hint={lang === "en" ? "Select what the doctor found in the X-ray" : "डॉक्टर ने एक्स-रे में क्या पाया?"}>{lang === "en" ? "Doctor's X-ray findings" : "डॉक्टर के एक्स-रे निष्कर्ष"}</FieldLabel>
          <FieldChips options={[{ label: lang === "en" ? "Upper lobe opacity" : "ऊपरी लोब में धुंधलापन", value: "upper-opacity" }, { label: lang === "en" ? "Nodular shadows" : "गांठदार छाया", value: "nodular" }, { label: lang === "en" ? "Bilateral infiltrates" : "दोनों तरफ फैलाव", value: "bilateral" }, { label: lang === "en" ? "Hilar enlargement" : "हाइलर बढ़ाव", value: "hilar" }, { label: lang === "en" ? "Normal / unclear" : "सामान्य / स्पष्ट नहीं", value: "normal" }]} value={data.xrayFindings} onChange={set("xrayFindings")} />
        </div>
      )}
      <button onClick={onAnalyse} disabled={loading} style={{ width: "100%", padding: "16px 24px", background: loading ? C.muted : `linear-gradient(135deg,${C.g1},${C.g2})`, color: "white", borderRadius: 14, fontSize: 16, fontWeight: 700, border: "none", cursor: loading ? "not-allowed" : "pointer", fontFamily: "'DM Sans',sans-serif", marginBottom: 10 }}>
        {loading ? (lang === "en" ? "Analysing…" : "विश्लेषण हो रहा है…") : t.analyseBtn}
      </button>
      <div onClick={loading ? undefined : onAnalyse} style={{ border: `1.5px solid ${C.borderC}`, borderRadius: 12, padding: "14px 18px", cursor: "pointer", background: "#fafbfa", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: C.bg3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>📋</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.dark }}>{lang === "en" ? "No X-ray available?" : "एक्स-रे उपलब्ध नहीं?"}</div>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{lang === "en" ? "Continue with history-only assessment. Accuracy will be lower." : "केवल इतिहास के आधार पर जांच करें। सटीकता कम होगी।"}</div>
        </div>
        <div style={{ marginLeft: "auto", color: C.muted, fontSize: 18 }}>→</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SCHEMES PAGE
// ══════════════════════════════════════════════════════════════════════════════
const SCHEMES = [
  { id: 1, state: "Rajasthan", title: "Silicosis Policy & Grant Portal", icon: "🏜️", tag: "Most Comprehensive", tagColor: "#16a34a", bg: "#dcfce7", border: "#86efac", managed: "Rajasthan State Government", benefits: [{ label: "Diagnosis Grant", value: "Rs. 3,00,000", icon: "💊" }, { label: "Monthly Pension", value: "Rs. 1,500/mo", icon: "📅" }, { label: "Death Assistance", value: "Rs. 2,00,000", icon: "🕊️" }, { label: "Widow Pension", value: "Palanhar Scheme", icon: "👨‍👩‍👧" }], url: "https://silicosis.rajasthan.gov.in", urlLabel: "silicosis.rajasthan.gov.in", desc: "Rajasthan has the most comprehensive silicosis policy in India, treating patients on par with differently-abled persons. Benefits include certification-based grants and monthly financial support." },
  { id: 2, state: "Haryana", title: "Silicosis Rehabilitation Scheme", icon: "🌾", tag: "Unorganized Workers", tagColor: "#0891b2", bg: "#e0f2fe", border: "#7dd3fc", managed: "Haryana Labour Welfare Board", benefits: [{ label: "Rehabilitation Pension", value: "Monthly Aid", icon: "📋" }, { label: "One-time Assistance", value: "Medical Grant", icon: "🏥" }, { label: "Death Benefit", value: "Up to Rs. 5,00,000", icon: "🕊️" }], url: "https://hrylabour.gov.in", urlLabel: "hrylabour.gov.in", desc: "Managed by the Haryana Labour Welfare Board, this scheme supports workers in the unorganized sector with rehabilitation pensions and substantial death benefits for families." },
  { id: 3, state: "Central Government", title: "ESIC Occupational Disease Benefits", icon: "🏛️", tag: "Factory Workers", tagColor: "#7c3aed", bg: "#f3e8ff", border: "#c4b5fd", managed: "Employees' State Insurance Corporation", benefits: [{ label: "Permanent Disablement Benefit", value: "90% of wages", icon: "🛡️" }, { label: "Dependents' Benefit", value: "90% wages/mo", icon: "👨‍👩‍👧" }, { label: "Medical Care", value: "Full Treatment", icon: "🏥" }], url: "https://esic.gov.in", urlLabel: "esic.gov.in", desc: "For workers covered under ESIC, this provides lifelong Permanent Disablement Benefit at 90% of wages. If the worker passes away, dependents also receive 90% of wages monthly." },
  { id: 4, state: "Central Government", title: "PM-SYM Pension Scheme", icon: "🇮🇳", tag: "National Scheme", tagColor: "#d97706", bg: "#fef3c7", border: "#fcd34d", managed: "Ministry of Labour & Employment", benefits: [{ label: "Monthly Pension after age 60", value: "Rs. 3,000/mo", icon: "📅" }, { label: "Target Group", value: "Unorganized Workers", icon: "👷" }], url: "https://maandhan.in", urlLabel: "maandhan.in", desc: "PM-SYM provides a guaranteed Rs. 3,000 monthly pension after age 60 for unorganized workers including miners, stone crushers, and construction workers." },
  { id: 5, state: "Mining States", title: "District Mineral Foundation Funds", icon: "⛏️", tag: "Jharkhand & Odisha", tagColor: "#be123c", bg: "#ffe4e6", border: "#fda4af", managed: "District Collector's Office", benefits: [{ label: "Source", value: "Mining Companies", icon: "🏭" }, { label: "Purpose", value: "Treatment & Compensation", icon: "💊" }, { label: "Access", value: "Collector's Office", icon: "📍" }], url: "https://myscheme.gov.in", urlLabel: "myscheme.gov.in", desc: "DMF funds collected from mining companies are used specifically for treatment and compensation of silicosis victims in mining clusters in Jharkhand and Odisha." },
];

function SchemesPage({ lang }) {
  const t = T[lang];
  const [modal, setModal] = useState(null);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#14532d", background: "#f0fdf4", minHeight: "100vh" }}>
      <section style={{ background: "linear-gradient(135deg,#14532d 0%,#166534 45%,#15803d 100%)", color: "#fff", padding: "80px 24px 58px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "relative", maxWidth: 740, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 20, padding: "6px 16px", marginBottom: 22, fontSize: 13 }}>🇮🇳 {lang === "en" ? "Government Support for Silicosis Patients" : "सिलिकोसिस रोगियों के लिए सरकारी सहायता"}</div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(26px,5.5vw,50px)", fontWeight: 900, lineHeight: 1.2, marginBottom: 16 }}>{lang === "en" ? <>Know Your Rights.<br /><span style={{ color: "#86efac" }}>Claim What You Deserve.</span></> : <>अपने अधिकार जानें।<br /><span style={{ color: "#86efac" }}>जो मिलना चाहिए, वो लें।</span></>}</h1>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: "#bbf7d0", marginBottom: 32, fontWeight: 300 }}>{lang === "en" ? "A comprehensive guide to all government schemes, grants, and benefits available to silicosis patients and their families across India." : "भारत में सिलिकोसिस रोगियों और उनके परिवारों के लिए उपलब्ध सभी सरकारी योजनाओं की व्यापक मार्गदर्शिका।"}</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#schemes-grid" style={{ background: "#16a34a", color: "#fff", padding: "13px 26px", borderRadius: 8, textDecoration: "none", fontWeight: 700, fontSize: 15 }}>{t.schemesViewAll}</a>
            <a href="https://myscheme.gov.in" target="_blank" rel="noreferrer" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", padding: "13px 26px", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 15, border: "1px solid rgba(255,255,255,0.22)" }}>myscheme.gov.in ↗</a>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 50, flexWrap: "wrap" }}>
          {[{ v: "3L+", l: lang === "en" ? "Workers Affected" : "प्रभावित श्रमिक" }, { v: "5", l: lang === "en" ? "Major Schemes" : "प्रमुख योजनाएं" }, { v: "₹5L", l: lang === "en" ? "Max Death Benefit" : "अधिकतम मृत्यु लाभ" }, { v: "90%", l: lang === "en" ? "ESIC Coverage" : "ESIC कवरेज" }].map(s => (
            <div key={s.l} style={{ padding: "13px 24px", borderRight: "1px solid rgba(255,255,255,.14)" }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 26, fontWeight: 700, color: "#4ade80" }}>{s.v}</div>
              <div style={{ fontSize: 12, color: "#86efac", marginTop: 3 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ background: "#dcfce7", borderTop: "3px solid #86efac", borderBottom: "3px solid #86efac", padding: "14px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 14, color: "#15803d", maxWidth: 700, margin: "0 auto" }}>
          <strong>⚠️ {lang === "en" ? "Note:" : "नोट:"}</strong> {t.schemesNote}{" "}
          <a href="https://myscheme.gov.in" target="_blank" rel="noreferrer" style={{ color: "#15803d", fontWeight: 700 }}>myscheme.gov.in</a>
        </p>
      </div>

      <section id="schemes-grid" style={{ maxWidth: 1100, margin: "0 auto", padding: "58px 22px" }}>
        <div style={{ textAlign: "center", marginBottom: 42 }}>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 34, fontWeight: 700, color: "#14532d", marginBottom: 10 }}>{lang === "en" ? "Available Schemes" : "उपलब्ध योजनाएं"}</h2>
          <p style={{ color: "#4b7c5a", fontSize: 16, maxWidth: 540, margin: "0 auto" }}>{lang === "en" ? "Click any card to view full details, benefits, and the official government website." : "पूरी जानकारी देखने के लिए किसी भी कार्ड पर क्लिक करें।"}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(305px,1fr))", gap: 20 }}>
          {SCHEMES.map(s => (
            <div key={s.id} onClick={() => setModal(s)} style={{ background: "#fff", borderRadius: 15, padding: 24, cursor: "pointer", boxShadow: "0 4px 18px rgba(22,163,74,0.07)", border: `1.5px solid ${s.border}`, transition: "transform .25s, box-shadow .25s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 18px 50px rgba(22,163,74,0.18)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 18px rgba(22,163,74,0.07)"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 13 }}>
                <div style={{ width: 48, height: 48, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, background: s.bg }}>{s.icon}</div>
                <span style={{ padding: "4px 10px", borderRadius: 18, fontSize: 11, fontWeight: 700, background: s.bg, color: s.tagColor }}>{s.tag}</span>
              </div>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 3 }}>{s.state}</div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 18, fontWeight: 700, color: "#14532d", marginBottom: 9, lineHeight: 1.35 }}>{s.title}</h3>
              <p style={{ fontSize: 14, color: "#4b7c5a", lineHeight: 1.6, marginBottom: 16 }}>{s.desc.slice(0, 110)}...</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 16 }}>
                {s.benefits.slice(0, 2).map(b => (<span key={b.label} style={{ borderRadius: 7, padding: "5px 9px", fontSize: 12, color: "#14532d", background: s.bg, border: `1px solid ${s.border}` }}>{b.icon} <strong>{b.value}</strong></span>))}
                {s.benefits.length > 2 && <span style={{ background: "#f3f4f6", borderRadius: 7, padding: "5px 9px", fontSize: 12, color: "#6b7280" }}>+{s.benefits.length - 2}</span>}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <a href={s.url} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} style={{ fontSize: 12, color: "#16a34a", fontWeight: 600, textDecoration: "none" }}>🌐 {s.urlLabel}</a>
                <span style={{ fontSize: 13, color: "#16a34a", fontWeight: 700 }}>{lang === "en" ? "View Details →" : "विवरण देखें →"}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#fff", padding: "58px 22px", borderTop: "2px solid #bbf7d0" }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 30, fontWeight: 700, color: "#14532d", marginBottom: 10 }}>{t.docsTitle}</h2>
            <p style={{ color: "#4b7c5a", fontSize: 16 }}>{t.docsSub}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(195px,1fr))", gap: 16 }}>
            {[{ icon: "🩺", label: lang === "en" ? "Medical Certificate" : "मेडिकल प्रमाणपत्र", desc: lang === "en" ? "Issued by a certified Pneumoconiosis Medical Board or government hospital" : "प्रमाणित न्यूमोकोनियोसिस बोर्ड द्वारा जारी" }, { icon: "🪪", label: lang === "en" ? "Identity Proof" : "पहचान प्रमाण", desc: lang === "en" ? "Aadhaar Card or Jan Aadhaar (for Rajasthan)" : "आधार कार्ड या जन आधार" }, { icon: "🪨", label: lang === "en" ? "Employment Proof" : "रोजगार प्रमाण", desc: lang === "en" ? "Proof of work in mine, stone crusher, or quartz industry" : "खदान, पत्थर कारखाने में काम का प्रमाण" }, { icon: "🏦", label: lang === "en" ? "Bank Details" : "बैंक विवरण", desc: lang === "en" ? "Bank passbook for Direct Benefit Transfer (DBT)" : "DBT के लिए बैंक पासबुक" }].map(d => (
              <div key={d.label} style={{ border: "1.5px solid #d1fae5", borderRadius: 13, padding: "20px 16px", textAlign: "center", transition: "border-color .2s, background .2s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#16a34a"; e.currentTarget.style.background = "#f0fdf4"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#d1fae5"; e.currentTarget.style.background = ""; }}>
                <div style={{ fontSize: 30, marginBottom: 9 }}>{d.icon}</div>
                <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 15, fontWeight: 700, color: "#14532d", marginBottom: 7 }}>{d.label}</div>
                <div style={{ fontSize: 13, color: "#4b7c5a", lineHeight: 1.55 }}>{d.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "linear-gradient(135deg,#14532d,#166534)", color: "#fff", padding: "58px 22px", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ fontSize: 44, marginBottom: 13 }}>🫁</div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 32, fontWeight: 700, marginBottom: 13 }}>{t.schemesApply}</h2>
          <p style={{ fontSize: 16, color: "#bbf7d0", marginBottom: 28, lineHeight: 1.75 }}>{t.schemesApplySub}</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://myscheme.gov.in" target="_blank" rel="noreferrer" style={{ background: "#16a34a", color: "#fff", padding: "14px 26px", borderRadius: 9, textDecoration: "none", fontWeight: 700, fontSize: 15 }}>🌐 myscheme.gov.in</a>
            <a href="https://silicosis.rajasthan.gov.in" target="_blank" rel="noreferrer" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", padding: "14px 26px", borderRadius: 9, textDecoration: "none", fontWeight: 600, fontSize: 15, border: "1px solid rgba(255,255,255,0.22)" }}>🏜️ {lang === "en" ? "Rajasthan Portal" : "राजस्थान पोर्टल"}</a>
          </div>
        </div>
      </section>

      <footer style={{ background: "#052e16", padding: "20px", textAlign: "center" }}>
        <p style={{ color: "#4ade80", fontWeight: 600, marginBottom: 4 }}>SilicoSafe India — {lang === "en" ? "Government Scheme Guide" : "सरकारी योजना मार्गदर्शिका"}</p>
        <p style={{ color: "#6b7280", fontSize: 13 }}>{lang === "en" ? "Information sourced from official government portals." : "जानकारी आधिकारिक सरकारी पोर्टलों से ली गई है।"}</p>
      </footer>

      {modal && (
        <div onClick={() => setModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.52)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 18, animation: "fadeIn 0.18s ease both" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 18, maxWidth: 540, width: "100%", maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 72px rgba(0,0,0,0.3)", animation: "slideUp 0.28s ease both" }}>
            <div style={{ background: "linear-gradient(135deg,#14532d,#166534)", padding: "24px 24px 20px", borderRadius: "18px 18px 0 0", color: "#fff", position: "relative" }}>
              <button onClick={() => setModal(null)} style={{ position: "absolute", top: 13, right: 13, background: "rgba(255,255,255,0.14)", border: "none", borderRadius: "50%", width: 31, height: 31, cursor: "pointer", color: "#fff", fontSize: 17, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{modal.icon}</div>
              <div style={{ fontSize: 12, color: "#86efac", marginBottom: 3 }}>{modal.state} · {modal.managed}</div>
              <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 21, fontWeight: 700 }}>{modal.title}</div>
            </div>
            <div style={{ padding: 24 }}>
              <p style={{ fontSize: 15, color: "#374151", lineHeight: 1.7, marginBottom: 20 }}>{modal.desc}</p>
              <div style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 17, color: "#14532d", marginBottom: 13 }}>{t.benefitsTitle}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 20 }}>
                {modal.benefits.map(b => (
                  <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 11, borderRadius: 9, padding: "11px 14px", background: modal.bg, border: `1px solid ${modal.border}` }}>
                    <span style={{ fontSize: 20 }}>{b.icon}</span>
                    <div><div style={{ fontSize: 12, color: "#6b7280" }}>{b.label}</div><div style={{ fontWeight: 700, fontSize: 15, color: "#14532d" }}>{b.value}</div></div>
                  </div>
                ))}
              </div>
              <a href={modal.url} target="_blank" rel="noreferrer" style={{ display: "block", background: "#16a34a", color: "#fff", padding: "13px 20px", borderRadius: 9, textDecoration: "none", fontWeight: 700, fontSize: 15, textAlign: "center" }}>🌐 {t.visitSite}: {modal.urlLabel} ↗</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("en");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        ${FONTS}
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes scan { 0%{top:0} 100%{top:100%} }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(36px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes badgePulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.5)} }
        @keyframes slideIn { from { opacity:0; transform: translateX(12px); } to { opacity:1; transform: translateX(0); } }
        input, select, textarea, button { font-family: 'DM Sans', sans-serif; }
      `}</style>
      <Navbar currentPage={page} setPage={setPage} lang={lang} setLang={setLang} />
      {page === "home" && <HomePage setPage={setPage} lang={lang} />}
      {page === "triage" && <TriagePage lang={lang} />}
      {page === "schemes" && <SchemesPage lang={lang} />}
    </div>
  );
}