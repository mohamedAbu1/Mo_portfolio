"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FaApple, FaArrowUpRightFromSquare, FaDownload, FaLinux, FaWindows } from "react-icons/fa6";

function formatBytes(value) {
  const bytes = Number(value);
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const units = ["B", "KB", "MB", "GB"];
  const unit = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / (1024 ** unit)).toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
}

function PlatformIcon({ platform }) {
  const value = String(platform || "").toLowerCase();
  if (value.includes("mac") || value.includes("apple")) return <FaApple aria-hidden="true" />;
  if (value.includes("linux")) return <FaLinux aria-hidden="true" />;
  return <FaWindows aria-hidden="true" />;
}

export function DesktopDownloadList({ project, compact = false }) {
  const { t } = useTranslation();
  const downloads = (project?.downloads || []).filter((download) => download?.url);
  if (!downloads.length) return null;

  return <div className={`desktop-download-list${compact ? " is-compact" : ""}`}>
    {downloads.map((download) => <div className="desktop-download-row" key={`${download.id || download.url}-${download.platform}`}>
      <div className="desktop-download-icon"><PlatformIcon platform={download.platform} /></div>
      <div className="desktop-download-meta">
        <strong>{download.name || t("downloads.desktopBuild", { defaultValue: "Desktop build" })}</strong>
        <span>{download.platform || t("downloads.platform", { defaultValue: "Desktop" })}{download.version ? ` · ${t("downloads.version", { defaultValue: "v{{version}}", version: download.version })}` : ""}{download.fileSize ? ` · ${formatBytes(download.fileSize)}` : ""}</span>
      </div>
      <a className="desktop-download-button" href={download.url} download={download.fileName || undefined} target="_blank" rel="noreferrer">
        <FaDownload aria-hidden="true" /> <span>{t("downloads.download", { defaultValue: "Download" })}</span>
      </a>
    </div>)}
  </div>;
}

export default function DesktopAppsSection({ projects = [], locale = "en" }) {
  const { t } = useTranslation();
  const apps = projects.filter((project) => project.downloads?.some((download) => download?.url));
  if (!apps.length) return null;

  return <section id="desktop-releases" className="section-block desktop-apps-section">
    <div className="section-heading desktop-apps-heading">
      <div><p className="eyebrow">{t("downloads.eyebrow", { defaultValue: "05 / desktop releases" })}</p><h2>{t("downloads.title", { defaultValue: "Download my desktop apps." })}</h2></div>
      <p>{t("downloads.description", { defaultValue: "Installers and release builds for desktop products I have created." })}</p>
    </div>
    <div className="desktop-app-grid">
      {apps.map((project) => <article className="desktop-app-card" key={project.id}>
        <div className="desktop-app-card-top"><span className="desktop-app-mark"><FaDownload aria-hidden="true" /></span><span className="desktop-app-label">{t("downloads.available", { defaultValue: "Available release" })}</span></div>
        <h3>{project.projectTitle}</h3>
        <p>{project.projectSummary}</p>
        <DesktopDownloadList project={project} />
        <Link className="desktop-app-details" href={`/${locale}/details?id=${project.id}`}>{t("downloads.details", { defaultValue: "View project details" })} <FaArrowUpRightFromSquare aria-hidden="true" /></Link>
      </article>)}
    </div>
  </section>;
}
