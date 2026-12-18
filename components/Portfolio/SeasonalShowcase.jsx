"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaMoon, FaGift, FaStar, FaWandMagicSparkles, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { getSeasonForDate, getSeasonOverride, mergeSeasonalThemes, setSeasonOverride } from "@/constants/seasonalThemes";
import MemorialPrayer from "@/components/Portfolio/MemorialPrayer";
import { loadSeasonalThemes } from "@/lib/seasonal-client";

export default function SeasonalShowcase() {
  const { t } = useTranslation();
  const [themes, setThemes] = useState(mergeSeasonalThemes());
  const [seasonCode, setSeasonCode] = useState("default");

  const resetSeasonalMode = () => {
    setSeasonOverride("default");
    setSeasonCode("default");
    document.body.dataset.season = "default";
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete("season");
    window.history.replaceState({}, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
    window.dispatchEvent(new CustomEvent("seasonchange", { detail: "default" }));
  };

  useEffect(() => {
    const onSeasonChange = (event) => setSeasonCode(event.detail || "default");
    window.addEventListener("seasonchange", onSeasonChange);
    setSeasonCode(document.body.dataset.season || getSeasonOverride() || "default");
    loadSeasonalThemes().then((data) => setThemes(mergeSeasonalThemes(data))).catch(() => {});
    return () => window.removeEventListener("seasonchange", onSeasonChange);
  }, []);

  useEffect(() => {
    if (!seasonCode || seasonCode === "default") setSeasonCode(document.body.dataset.season || getSeasonOverride() || getSeasonForDate(themes));
  }, [themes, seasonCode]);

  const code = seasonCode || getSeasonForDate(themes);
  const theme = themes.find((item) => item.theme_code === code) || { theme_code: "default", headline: t("season.studio"), message: "Quiet interface. Clear work.", accent: "#8ff0c2", background: "#11151b" };
  const seasonLabels = { default: t("season.studio"), ramadan: t("season.ramadan"), eidFitr: t("season.eidFitr"), eidAdha: t("season.eidAdha"), newYear: t("season.newYear"), valentines: t("season.valentines"), mothersDay: t("season.mothersDay") };
  return <section className={"seasonal-showcase season-" + theme.theme_code} style={{ "--season-accent": theme.accent, "--season-bg": theme.background }} aria-label={seasonLabels[theme.theme_code] || t("season.studio")}><div className="seasonal-layout"><div className="seasonal-symbol" aria-hidden="true"><span className="season-orb"/><span className="season-crescent"><FaMoon/></span><span className="season-star season-star-one"><FaStar/></span><span className="season-star season-star-two"><FaStar/></span><span className="season-gift"><FaGift/></span></div><div className="seasonal-copy"><span className="seasonal-label"><FaWandMagicSparkles/> {seasonLabels[theme.theme_code] || t("season.studio")}</span><h2>{theme.headline}</h2><p>{theme.message}</p><a href="#work">{t("season.explore")} <FaArrowUpRightFromSquare/></a>{theme.theme_code !== "default" && <button className="button ghost season-reset" type="button" onClick={resetSeasonalMode}>{t("season.reset", { defaultValue: "Return to normal mode" })}</button>}</div></div><div className="seasonal-lines" aria-hidden="true"/><MemorialPrayer embedded /></section>;
}

