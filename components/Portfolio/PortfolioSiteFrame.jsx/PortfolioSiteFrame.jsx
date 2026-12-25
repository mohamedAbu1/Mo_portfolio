"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/context/ThemeContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import PwaInstallButton from "@/components/PwaInstallButton";

export default function PortfolioSiteFrame({ locale = "en", children }) {
  const { themeName, toggleThemeFun } = useTheme();
  const { data: session } = useSession();
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    ["work", t("nav.work")],
    ["downloads", t("nav.downloads", { defaultValue: "Downloads" })],
    ["services", t("nav.services")],
    ["stack", t("nav.stack")],
    ["about", t("nav.about")],
    ["contact", t("nav.contact")],
  ];

  const homeHref = (section = "top") => "/" + locale + "#" + section;

  return (
    <main className={"portfolio-shell " + themeName}>
      <a className="skip-link" href="#main-content">
        {t("nav.skipToContent", { defaultValue: "Skip to content" })}
      </a>

      <nav className="dev-nav" aria-label={t("nav.navigation", { defaultValue: "Primary navigation" })}>
        <Link className="brand" href={homeHref()}>
          <Image className="brand-logo" src="/images/mohamed-abu-logo.png" alt="codeify" width={42} height={42} priority />
          <span className="brand-copy">
            <span className="brand-name-row">
              <span className="brand-code">&lt;/&gt;</span>
              <span className="brand-name">CODEIFY</span>
            </span>
            <span className="brand-role">FULL-STACK DEVELOPER</span>
          </span>
        </Link>

        <div className="nav-links">
          {navItems.map(([id, label]) => (
            <Link key={id} href={id === "downloads" ? "/" + locale + "/downloads" : homeHref(id)}>
              {label}
            </Link>
          ))}
        </div>

        <div className="nav-tools">
          <LanguageSwitcher />
          <PwaInstallButton />
          {session ? (
            <>
              {session.user?.role === "admin" && (
                <Link className="dashboard-link" href={"/" + locale + "/dashboard"}>
                  {t("nav.dashboard", { defaultValue: "Dashboard" })}
                </Link>
              )}
              <button className="logout-link" type="button" onClick={() => signOut({ callbackUrl: "/" + locale })}>
                {t("nav.signOut", { defaultValue: "Sign out" })}
              </button>
            </>
          ) : (
            <Link className="login-link" href={"/" + locale + "/login"}>
              {t("nav.signIn")}
            </Link>
          )}
          <button className="theme-switch" type="button" onClick={toggleThemeFun} aria-label={t("nav.theme")}>
            {themeName === "dark" ? "☼" : "◐"}
          </button>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={t("nav.menu", { defaultValue: "Toggle navigation menu" })}
          aria-expanded={menuOpen}
        >
          ☰
        </button>
      </nav>

      <div className={"mobile-menu " + (menuOpen ? "open" : "")}>
        {navItems.map(([id, label]) => (
          <Link key={id} href={id === "downloads" ? "/" + locale + "/downloads" : homeHref(id)} onClick={() => setMenuOpen(false)}>
            {label}
          </Link>
        ))}
      </div>

      <div id="main-content">{children}</div>

      <footer className="dev-footer">
        <span>© {new Date().getFullYear()} codeify</span>
        <Link href={homeHref()}>{t("footer.back")} ↑</Link>
      </footer>
    </main>
  );
}
