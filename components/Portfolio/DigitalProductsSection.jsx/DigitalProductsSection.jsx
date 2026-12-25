"use client";

import { FaArrowUpRightFromSquare, FaCheck, FaCode, FaEnvelope, FaWhatsapp } from "react-icons/fa6";

const copy = {
  en: {
    eyebrow: "05 / digital products",
    title: "Ready-to-launch templates.",
    intro: "Clean, responsive products for founders and teams who want a strong starting point without rebuilding the basics.",
    badge: "Featured template",
    productTitle: "Atelier — Fashion Storefront",
    productDescription: "A refined HTML, CSS and JavaScript storefront for fashion brands, boutiques and creative shops.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    buy: "Request purchase",
    contact: "Ask a question",
    included: "What is included",
    items: ["7 ready-to-edit pages", "Responsive layout for mobile and desktop", "Catalog, search, filters, wishlist and cart interactions", "Documentation, license and support guidance"],
    note: "Front-end template only. Backend, authentication and online payments are not included in the package.",
    license: "Simple license",
    licenseText: "Use it for one client or one website. Ask about an extended agency license.",
    delivery: "Fast delivery",
    deliveryText: "The ZIP package is sent after payment confirmation through a private delivery link.",
    support: "Human support",
    supportText: "Questions about setup or customization? Message codeify and get a clear answer.",
    ctaTitle: "Need it installed or customized?",
    ctaText: "I can adapt the colors, content, sections or connect the template to your backend.",
    whatsappMessage: "Hello codeify, I would like to buy the Atelier Fashion Storefront template.",
    paymentNote: "Online card checkout will be connected after selecting the payment provider. For now, this button starts a purchase request on WhatsApp."
  },
  ar: {
    eyebrow: "05 / المنتجات الرقمية",
    title: "قوالب جاهزة للانطلاق.",
    intro: "منتجات نظيفة ومتجاوبة لأصحاب المشاريع والفرق الذين يريدون أساسًا قويًا دون إعادة بناء التفاصيل من الصفر.",
    badge: "القالب المميز",
    productTitle: "Atelier — قالب متجر أزياء",
    productDescription: "قالب متجر أنيق مبني بـ HTML وCSS وJavaScript للعلامات التجارية ومحلات الأزياء والمتاجر الإبداعية.",
    tags: ["HTML", "CSS", "JavaScript", "متجاوب"],
    buy: "اطلب شراء القالب",
    contact: "اسأل عن القالب",
    included: "ماذا ستحصل عليه",
    items: ["7 صفحات جاهزة للتعديل", "تصميم متجاوب للجوال والكمبيوتر", "تفاعلات المنتجات والبحث والفلاتر والمفضلة والسلة", "ملف توثيق وترخيص وإرشادات دعم"],
    note: "القالب واجهة أمامية فقط. لا يتضمن Backend أو تسجيل دخول أو بوابة دفع داخلية.",
    license: "ترخيص واضح",
    licenseText: "استخدمه لموقع واحد أو عميل واحد. تواصل معنا للحصول على ترخيص وكالة موسّع.",
    delivery: "تسليم سريع",
    deliveryText: "يتم إرسال ملف ZIP بعد تأكيد الدفع عبر رابط تسليم خاص.",
    support: "دعم مباشر",
    supportText: "هل تحتاج مساعدة في التركيب أو التخصيص؟ تواصل مع codeify وسنجيبك بوضوح.",
    ctaTitle: "تريد تركيبه أو تخصيصه؟",
    ctaText: "يمكنني تعديل الألوان والمحتوى والأقسام أو ربط القالب بالـ Backend الخاص بك.",
    whatsappMessage: "مرحبًا codeify، أريد شراء قالب Atelier لمتجر الأزياء.",
    paymentNote: "سيتم ربط الدفع بالبطاقة بعد اختيار بوابة الدفع المناسبة. حاليًا يفتح الزر طلب شراء عبر WhatsApp."
  }
};

function FeatureIcon({ children }) {
  return <span style={{ display: "grid", placeItems: "center", width: 34, height: 34, borderRadius: 10, background: "rgba(156, 242, 195, .12)", color: "#9cf2c3", flexShrink: 0 }}>{children}</span>;
}

export default function DigitalProductsSection({ locale = "en" }) {
  const isArabic = locale === "ar";
  const text = isArabic ? copy.ar : copy.en;
  const buyHref = "https://wa.me/201018539889?text=" + encodeURIComponent(text.whatsappMessage);
  const emailHref = "mailto:mohamedmed33mil@mohamedabudeveloper.com?subject=" + encodeURIComponent(text.productTitle);
  const cardStyle = { border: "1px solid rgba(156, 242, 195, .16)", borderRadius: 24, background: "linear-gradient(145deg, rgba(19, 28, 31, .98), rgba(10, 15, 18, .96))", boxShadow: "0 24px 80px rgba(0, 0, 0, .22)" };
  const mockPanel = { border: "1px solid rgba(255,255,255,.11)", borderRadius: 18, background: "#11181d" };

  return <section id="downloads" className="section-block digital-products-section" dir={isArabic ? "rtl" : "ltr"}>
    <div className="section-heading digital-products-heading">
      <div>
        <p className="eyebrow">{text.eyebrow}</p>
        <h2>{text.title}</h2>
      </div>
      <p>{text.intro}</p>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.22fr) minmax(280px, .78fr)", gap: 18, alignItems: "stretch" }}>
      <article style={{ ...cardStyle, padding: 18 }}>
        <div style={{ ...mockPanel, minHeight: 270, padding: 14, overflow: "hidden", background: "radial-gradient(circle at 82% 16%, rgba(156,242,195,.18), transparent 28%), #10171a" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, paddingBottom: 13, borderBottom: "1px solid rgba(255,255,255,.09)" }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: "#ff7b72" }} />
            <span style={{ width: 8, height: 8, borderRadius: 99, background: "#f4c95d" }} />
            <span style={{ width: 8, height: 8, borderRadius: 99, background: "#9cf2c3" }} />
            <code style={{ marginInlineStart: 8, color: "rgba(255,255,255,.58)", fontSize: 11 }}>atelier / storefront</code>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "76px 1fr", gap: 14, paddingTop: 18 }}>
            <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
              {["HOME", "SHOP", "STORY", "BAG"].map((item, index) => <span key={item} style={{ color: index === 0 ? "#9cf2c3" : "rgba(255,255,255,.38)", fontSize: 9, letterSpacing: ".14em" }}>{item}</span>)}
            </div>
            <div>
              <p style={{ margin: 0, color: "#9cf2c3", fontSize: 10, letterSpacing: ".22em" }}>NEW SEASON / 2026</p>
              <h3 style={{ margin: "10px 0 8px", maxWidth: 420, color: "#f5f7f2", fontSize: "clamp(28px, 5vw, 58px)", lineHeight: .93, letterSpacing: "-.06em" }}>Quiet form.<br /><span style={{ color: "#9cf2c3" }}>Strong presence.</span></h3>
              <p style={{ margin: 0, maxWidth: 330, color: "rgba(255,255,255,.58)", fontSize: 12, lineHeight: 1.6 }}>A considered storefront system for modern fashion and lifestyle brands.</p>
              <div style={{ display: "flex", gap: 8, marginTop: 17, flexWrap: "wrap" }}><span style={{ padding: "8px 11px", borderRadius: 99, background: "#9cf2c3", color: "#0d1516", fontSize: 10, fontWeight: 800 }}>EXPLORE SHOP</span><span style={{ padding: "8px 11px", borderRadius: 99, border: "1px solid rgba(255,255,255,.18)", color: "rgba(255,255,255,.7)", fontSize: 10 }}>VIEW EDITORIAL</span></div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 18, alignItems: "start", marginTop: 22, flexWrap: "wrap" }}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <p style={{ margin: 0, color: "#9cf2c3", fontSize: 11, letterSpacing: ".16em", textTransform: "uppercase" }}>{text.badge}</p>
            <h3 style={{ margin: "8px 0 7px", fontSize: "clamp(23px, 3vw, 34px)", letterSpacing: "-.04em" }}>{text.productTitle}</h3>
            <p style={{ margin: 0, color: "var(--muted, #9aa6a5)", lineHeight: 1.7 }}>{text.productDescription}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>{text.tags.map((tag) => <span key={tag} style={{ border: "1px solid rgba(156,242,195,.2)", borderRadius: 99, padding: "6px 10px", color: "#bcefd0", fontSize: 11 }}>{tag}</span>)}</div>
          </div>
          <div style={{ display: "flex", gap: 9, flexWrap: "wrap", alignItems: "center" }}>
            <a className="button primary" href={buyHref} target="_blank" rel="noreferrer">{text.buy} <FaWhatsapp /></a>
            <a className="button ghost" href="#contact">{text.contact} <FaArrowUpRightFromSquare /></a>
          </div>
        </div>
        <p style={{ margin: "16px 0 0", color: "var(--muted, #9aa6a5)", fontSize: 12, lineHeight: 1.6 }}>{text.paymentNote}</p>
      </article>

      <aside style={{ ...cardStyle, padding: 24, display: "flex", flexDirection: "column" }}>
        <p className="eyebrow" style={{ marginBottom: 14 }}>{text.included}</p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 16 }}>
          {text.items.map((item) => <li key={item} style={{ display: "flex", gap: 11, alignItems: "flex-start", color: "var(--text, #f1f4ef)", lineHeight: 1.55 }}><FeatureIcon><FaCheck /></FeatureIcon><span>{item}</span></li>)}
        </ul>
        <div style={{ marginTop: "auto", paddingTop: 22 }}><div style={{ height: 1, background: "rgba(255,255,255,.1)", marginBottom: 16 }} /><p style={{ margin: 0, color: "#e9c46a", fontSize: 12, lineHeight: 1.7 }}>{text.note}</p></div>
      </aside>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 14, marginTop: 14 }}>
      {[[FaCode, text.license, text.licenseText], [FaArrowUpRightFromSquare, text.delivery, text.deliveryText], [FaWhatsapp, text.support, text.supportText]].map(([Icon, title, description]) => <article key={title} style={{ ...cardStyle, padding: 20 }}><FeatureIcon><Icon /></FeatureIcon><h3 style={{ margin: "15px 0 7px", fontSize: 18 }}>{title}</h3><p style={{ margin: 0, color: "var(--muted, #9aa6a5)", lineHeight: 1.65, fontSize: 14 }}>{description}</p></article>)}
    </div>

    <div style={{ ...cardStyle, marginTop: 14, padding: "24px 26px", display: "flex", gap: 20, justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", background: "linear-gradient(100deg, rgba(156,242,195,.13), rgba(18,27,30,.98) 55%)" }}>
      <div style={{ maxWidth: 650 }}><p className="eyebrow" style={{ marginBottom: 10 }}>codeify / setup</p><h3 style={{ margin: 0, fontSize: "clamp(23px, 4vw, 38px)", letterSpacing: "-.05em" }}>{text.ctaTitle}</h3><p style={{ margin: "9px 0 0", color: "var(--muted, #9aa6a5)", lineHeight: 1.65 }}>{text.ctaText}</p></div>
      <a className="button ghost" href={emailHref}><FaEnvelope /> {isArabic ? "تواصل بالبريد" : "Email codeify"}</a>
    </div>
  </section>;
}
