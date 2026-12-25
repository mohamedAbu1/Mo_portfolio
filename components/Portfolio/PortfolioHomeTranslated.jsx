"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "@/context/ThemeContext";
import { FaArrowUpRightFromSquare, FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaFacebook, FaInstagram, FaTiktok, FaCode, FaCircleCheck } from "react-icons/fa6";
import ChatWidget from "@/components/Portfolio/ChatWidgetProfessional";
import SeasonalShowcase from "@/components/Portfolio/SeasonalShowcase";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import CodeAtmosphere from "@/components/Portfolio/CodeAtmosphere";
import DesktopAppsSection from "@/components/Portfolio/DesktopDownloads";
import DigitalProductsSection from "@/components/Portfolio/DigitalProductsSection";
import PwaInstallButton from "@/components/PwaInstallButton";
import { ServicesSection, ProcessSection, ProofStrip } from "@/components/Portfolio/ValueSections";

const links = { github: "https://github.com/mohamedAbu1", linkedin: "https://www.linkedin.com/in/mohamed-ahmed-a993b729b/", whatsapp: "https://wa.me/201018539889", email: "mailto:mohamedmed33mil@mohamedabudeveloper.com", facebook: "https://www.facebook.com/mohamed.abu.102566", instagram: "https://www.instagram.com/webd66995/", tiktok: "https://www.tiktok.com/@user997682949" };

export default function PortfolioHomeTranslated() {
  const { themeName, toggleThemeFun } = useTheme();
  const { data: session } = useSession();
  const { t, i18n } = useTranslation();
  const locale = (i18n.resolvedLanguage || "en").split("-")[0];
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [devBannerVisible, setDevBannerVisible] = useState(false);
  const [projects, setProjects] = useState([]);
  const [workLayout, setWorkLayout] = useState("horizontal");
  const [projectType, setProjectType] = useState("all");
  const [workPage, setWorkPage] = useState(1);
  const localizedProjects = useMemo(() => projects.map((project) => {
    const rawKey = project.projectKey || String(project.engagementId || "");
    const translationKey = rawKey.includes("basttet-travel") ? "project" : rawKey.includes("one-time-life-travel") ? "2" : rawKey.includes("ux-ui-resume") ? "3" : rawKey;
    const translated = t(`caseStudy.projects.${translationKey}`, { returnObjects: true, defaultValue: {} });
    const content = translated && typeof translated === "object" && !Array.isArray(translated) ? translated : {};
    return {
      ...project,
      projectTitle: content.title || project.projectTitle,
      projectSummary: content.summary || project.projectSummary,
      category: Array.isArray(content.category) ? content.category : project.category,
    };
  }), [projects, t]);
  const projectTypes = useMemo(() => [...new Set(localizedProjects.flatMap((project) => project.category || []).filter(Boolean))].sort(), [localizedProjects]);
  const visibleProjects = useMemo(() => projectType === "all" ? localizedProjects : localizedProjects.filter((project) => (project.category || []).includes(projectType)), [localizedProjects, projectType]);
  const projectsPerPage = 4;
  const totalWorkPages = Math.max(1, Math.ceil(visibleProjects.length / projectsPerPage));
  const paginatedProjects = useMemo(() => visibleProjects.slice((workPage - 1) * projectsPerPage, workPage * projectsPerPage), [visibleProjects, workPage, projectsPerPage]);
  const navItems = [["work", t("nav.work")], ["downloads", t("nav.downloads", { defaultValue: "Downloads" })], ["services", t("nav.services")], ["stack", t("nav.stack")], ["about", t("nav.about")], ["contact", t("nav.contact")]];
  const stackItems = t("stack.items", { returnObjects: true });

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max ? (currentScrollY / max) * 100 : 0);
      setDevBannerVisible(currentScrollY > 96);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    fetch("/api/portfolio").then((response) => response.ok ? response.json() : null).then((payload) => {
      if (payload?.data) setProjects(payload.data);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const savedLayout = window.localStorage.getItem("portfolio-work-layout");
    if (savedLayout === "vertical" || savedLayout === "horizontal") setWorkLayout(savedLayout);
  }, []);

  useEffect(() => {
    setWorkPage(1);
  }, [projectType, workLayout]);

  useEffect(() => {
    if (workPage > totalWorkPages) setWorkPage(totalWorkPages);
  }, [workPage, totalWorkPages]);

  function changeWorkLayout(layout) {
    setWorkLayout(layout);
    window.localStorage.setItem("portfolio-work-layout", layout);
  }

  async function submit(event) {
    event.preventDefault(); setStatus(""); setSending(true);
    const form = event.currentTarget; const fields = new FormData(form);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: fields.get("name"), email: fields.get("email"), message: fields.get("message") }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || t("contact.failed"));
      setStatus("success"); form.reset();
    } catch (error) { setStatus(error.message || t("contact.failed")); } finally { setSending(false); }
  }


  return <main className={`portfolio-shell ${themeName}`}><a className="skip-link" href="#top">{t("nav.skipToContent", { defaultValue: "Skip to content" })}</a><div className={`dev-intro-banner ${devBannerVisible ? "is-visible" : "is-hidden"}`} aria-hidden={!devBannerVisible}><span className="dev-intro-mark">●</span><span className="dev-intro-copy"><strong>codeify</strong><small>Full-stack developer · Digital experiences</small></span><span className="dev-intro-status">AVAILABLE FOR SELECTED PROJECTS</span></div><CodeAtmosphere /><div className="scroll-progress" style={{ width: `${scrollProgress}%` }} /><nav className="dev-nav"><Link className="brand" href={`/${locale}#top`}><Image className="brand-logo" src="/images/mohamed-abu-logo.png" alt="codeify" width={42} height={42} priority /><span className="brand-copy"><span className="brand-name-row"><span className="brand-code">&lt;/&gt;</span><span className="brand-name">CODEIFY</span></span><span className="brand-role">FULL-STACK DEVELOPER</span></span></Link><div className="nav-links">{navItems.map(([id, label]) => <a key={id} href={id === "downloads" ? `/${locale}/downloads` : `#${id}`}>{label}</a>)}</div><div className="nav-tools"><LanguageSwitcher /><PwaInstallButton />{session ? <>{session.user?.role === "admin" && <Link className="dashboard-link" href={`/${locale}/dashboard`}>{t("nav.dashboard", { defaultValue: "Dashboard" })}</Link>}<button className="logout-link" type="button" onClick={() => signOut({ callbackUrl: `/${locale}` })}>{t("nav.signOut", { defaultValue: "Sign out" })}</button></> : <a className="login-link" href={`/${locale}/login`}>{t("nav.signIn")}</a>}<button className="theme-switch" onClick={toggleThemeFun} aria-label={t("nav.theme")}>{themeName === "dark" ? "☼" : "◐"}</button></div><button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>☰</button></nav><SeasonalShowcase /><div className={`mobile-menu ${menuOpen ? "open" : ""}`}>{navItems.map(([id, label]) => <a key={id} href={id === "downloads" ? `/${locale}/downloads` : `#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</div><section id="top" className="hero-grid"><div className="hero-copy"><p className="eyebrow"><FaCircleCheck /> {t("hero.available")}</p><h1>{t("hero.title")}<br /><span>{t("hero.titleAccent")}</span></h1><p className="hero-lede">{t("hero.description")}</p><div className="hero-actions"><a className="button primary" href="#work">{t("hero.explore")} <FaArrowUpRightFromSquare /></a><a className="button ghost" href="#contact">{t("hero.conversation")}</a></div><div className="hero-meta"><span><b>03+</b> {t("hero.years")}</span><span><b>05</b> {t("hero.services")}</span><span><b>∞</b> {t("hero.curiosity")}</span></div></div><div className="terminal-card"><div className="terminal-top"><span className="traffic red" /><span className="traffic yellow" /><span className="traffic green" /><span className="terminal-title">codeify@dev:~</span></div><pre><code><i>const</i> developer = {'{'}{`\n`}  name: <em>"codeify"</em>,{`\n`}  role: <em>"{t("hero.role")}"</em>,{`\n`}  location: <em>"{t("hero.location")}"</em>,{`\n`}  focus: [<em>"web"</em>, <em>"mobile"</em>],{`\n`}  status: <b>"{t("hero.status")}"</b>{`\n`}{'}'};</code></pre><div className="terminal-status"><span className="pulse" /> system.ready()</div></div></section><ProofStrip t={t} /><ServicesSection t={t} /><section id="work" className="section-block"><div className="section-heading"><div><p className="eyebrow">{t("work.eyebrow")}</p><h2>{t("work.title")}</h2></div><div className="work-controls"><label className="work-type-filter"><span>{t("work.filterLabel")}</span><select value={projectType} onChange={(event) => setProjectType(event.target.value)} aria-label={t("work.filterLabel")}><option value="all">{t("work.allTypes")}</option>{projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label><div className="work-layout-switcher" role="group" aria-label={t("work.layoutLabel")}><button type="button" className={workLayout === "vertical" ? "active" : ""} onClick={() => changeWorkLayout("vertical")} aria-pressed={workLayout === "vertical"}>▦ <span>{t("work.vertical")}</span></button><button type="button" className={workLayout === "horizontal" ? "active" : ""} onClick={() => changeWorkLayout("horizontal")} aria-pressed={workLayout === "horizontal"}>☷ <span>{t("work.horizontal")}</span></button></div></div></div><div className={`project-list projects-${workLayout}`} aria-live="polite">{paginatedProjects.map((project, index) => <Link className="project-row" key={project.id} href={`/${locale}/details?id=${project.id}`} aria-label={`${t("work.caseStudy")}: ${project.projectTitle}`}><div className="project-image">{project.imgPaths[0] && <Image src={project.imgPaths[0]} alt={project.projectTitle} fill sizes="(max-width: 800px) 100vw, 52vw" />}</div><div className="project-info"><span className="project-index">0{(workPage - 1) * projectsPerPage + index + 1}</span><h3>{project.projectTitle}</h3><p>{project.projectSummary || t("work.summary")}</p><div className="tag-list">{project.technologies.slice(0, 5).map((technology) => <span key={technology.name}>{technology.name.replace("_", ".")}</span>)}</div><span className="text-link" aria-hidden="true">{t("work.caseStudy")} <FaArrowUpRightFromSquare /></span></div></Link>)}</div>{totalWorkPages > 1 && <nav className="work-pagination" aria-label={t("work.paginationLabel")}><button type="button" onClick={() => setWorkPage((page) => Math.max(1, page - 1))} disabled={workPage === 1}>{t("work.previous")}</button><span>{t("work.pageOf", { page: workPage, total: totalWorkPages })}</span><button type="button" onClick={() => setWorkPage((page) => Math.min(totalWorkPages, page + 1))} disabled={workPage === totalWorkPages}>{t("work.next")}</button></nav>}</section><DigitalProductsSection locale={locale} /><DesktopAppsSection projects={localizedProjects} locale={locale} /><ProcessSection t={t} /><section id="stack" className="dark-panel"><p className="eyebrow">{t("stack.eyebrow")}</p><h2>{t("stack.title")}<br /><span>{t("stack.accent")}</span></h2><div className="stack-grid">{(Array.isArray(stackItems) ? stackItems : []).map((item, index) => <div className="stack-item" key={item}><span>0{index + 1}</span><FaCode /><strong>{item}</strong></div>)}</div></section><section id="about" className="about-strip"><div><p className="eyebrow">{t("about.eyebrow")}</p><h2>{t("about.title")}<br />{t("about.accent")}</h2></div><p>{t("about.description")}</p></section><section id="contact" className="contact-section"><div><p className="eyebrow">{t("contact.eyebrow")}</p><h2>{t("contact.title")}<br /><span>{t("contact.accent")}</span></h2><p>{t("contact.description")}</p><div className="contact-links"><a href={links.email}><FaEnvelope /> {t("contact.email")}</a><a href={links.whatsapp} target="_blank" rel="noreferrer"><FaWhatsapp /> {t("contact.whatsapp")}</a><a href={links.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> {t("contact.linkedin")}</a><a href={links.github} target="_blank" rel="noreferrer"><FaGithub /> {t("contact.github")}</a><a href={links.facebook} target="_blank" rel="noreferrer"><FaFacebook /> {t("contact.facebook", { defaultValue: "Facebook" })}</a><a href={links.instagram} target="_blank" rel="noreferrer"><FaInstagram /> {t("contact.instagram", { defaultValue: "Instagram" })}</a><a href={links.tiktok} target="_blank" rel="noreferrer"><FaTiktok /> {t("contact.tiktok", { defaultValue: "TikTok" })}</a></div></div><form className="contact-form" onSubmit={submit}><label>{t("contact.name")}<input name="name" required placeholder={t("contact.namePlaceholder")} /></label><label>{t("contact.emailLabel")}<input type="email" required placeholder={t("contact.emailPlaceholder")} /></label><label>{t("contact.message")}<textarea name="message" required minLength="15" placeholder={t("contact.messagePlaceholder")} /></label><button className="button primary" type="submit" disabled={sending}>{sending ? t("contact.sending") : t("contact.send")} <FaArrowUpRightFromSquare /></button>{status === "success" && <small className="success" role="status">{t("contact.sent")}</small>}{status && status !== "success" && <small className="form-error" role="alert">{status}</small>}</form></section><footer className="dev-footer"><span>© {new Date().getFullYear()} codeify</span><a href="#top">{t("footer.back")} ↑</a></footer><ChatWidget /></main>;

}


