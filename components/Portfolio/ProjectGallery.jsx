"use client";

import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const galleryBySlug = {
  "haramain-next": [
    "/uploads/projects/basttet-travel/01-home-desktop-4k.jpg",
    "/uploads/projects/basttet-travel/02-home-desktop-alt-4k.jpg",
    "/uploads/projects/basttet-travel/03-about-desktop-4k.jpg",
    "/uploads/projects/basttet-travel/04-contact-desktop-4k.jpg"
  ],
  "haramain-wordpress": [
    "/uploads/projects/al-waha-hotel/01-dashboard.png",
    "/uploads/projects/al-waha-hotel/02-maintenance.png",
    "/uploads/projects/al-waha-hotel/03-inventory.png",
    "/uploads/projects/al-waha-hotel/04-reports.png"
  ],
  atelier: [
    "/uploads/projects/malek-market/01.png",
    "/uploads/projects/malek-market/02.png",
    "/uploads/projects/malek-market/03.png",
    "/uploads/projects/malek-market/04.png"
  ],
  "nile-sand": [
    "/uploads/projects/travilo/01-home-dark.jpeg",
    "/uploads/projects/travilo/02-home-light.jpeg",
    "/uploads/projects/travilo/03-destinations-light.png",
    "/uploads/projects/travilo/04-destinations-dark.png"
  ],
  souqna: [
    "/uploads/projects/malek-market/02.png",
    "/uploads/projects/malek-market/03.png",
    "/uploads/projects/malek-market/04.png",
    "/uploads/projects/malek-market/05.png"
  ],
  doctor: [
    "/uploads/projects/shifa-clinic/01-dashboard.png",
    "/uploads/projects/shifa-clinic/02-appointments.png",
    "/uploads/projects/shifa-clinic/03-reports.png",
    "/uploads/projects/shifa-clinic/04-invoices-inventory.png"
  ]
};

const copy = {
  en: { preview: "Online preview", previous: "Previous image", next: "Next image", image: "Project preview", slide: "Preview" },
  ar: { preview: "معاينة المشروع أونلاين", previous: "الصورة السابقة", next: "الصورة التالية", image: "صورة معاينة المشروع", slide: "صورة" }
};

export default function ProjectGallery({ slug, locale = "en", title }) {
  const images = galleryBySlug[slug] || galleryBySlug.atelier;
  const [active, setActive] = useState(0);
  const text = locale === "ar" ? copy.ar : copy.en;
  const go = (direction) => setActive((current) => (current + direction + images.length) % images.length);

  return <section id="preview" dir={locale === "ar" ? "rtl" : "ltr"} style={{ marginTop: 24, border: "1px solid rgba(156,242,195,.18)", borderRadius: 28, padding: "clamp(18px,3vw,30px)", background: "rgba(19,28,31,.72)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
      <div><p className="eyebrow">{text.preview}</p><h2 style={{ margin: 0, fontSize: "clamp(24px,4vw,38px)" }}>{title}</h2></div>
      <span style={{ color: "var(--muted,#9aa6a5)", fontSize: 13 }}>{active + 1} / {images.length}</span>
    </div>
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 20, aspectRatio: "16/9", background: "#0b1113" }}>
      <img src={images[active]} alt={text.image + " — " + title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      <button type="button" onClick={() => go(locale === "ar" ? 1 : -1)} aria-label={text.previous} style={{ position: "absolute", top: "50%", left: 16, transform: "translateY(-50%)", width: 44, height: 44, borderRadius: 999, border: "1px solid rgba(255,255,255,.28)", background: "rgba(8,13,15,.78)", color: "#fff", display: "grid", placeItems: "center", cursor: "pointer" }}><FaChevronLeft /></button>
      <button type="button" onClick={() => go(locale === "ar" ? -1 : 1)} aria-label={text.next} style={{ position: "absolute", top: "50%", right: 16, transform: "translateY(-50%)", width: 44, height: 44, borderRadius: 999, border: "1px solid rgba(255,255,255,.28)", background: "rgba(8,13,15,.78)", color: "#fff", display: "grid", placeItems: "center", cursor: "pointer" }}><FaChevronRight /></button>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginTop: 12 }}>
      {images.map((image, index) => <button key={image + index} type="button" onClick={() => setActive(index)} aria-label={text.slide + " " + (index + 1)} style={{ border: index === active ? "2px solid #9cf2c3" : "1px solid rgba(156,242,195,.16)", borderRadius: 12, overflow: "hidden", padding: 0, background: "transparent", cursor: "pointer", opacity: index === active ? 1 : .58 }}><img src={image} alt="" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", display: "block" }} /></button>)}
    </div>
  </section>;
}
