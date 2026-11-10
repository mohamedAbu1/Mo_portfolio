"use client";

import { useEffect } from "react";
import { getSeasonForDate, getSeasonOverride, mergeSeasonalThemes } from "@/constants/seasonalThemes";
import { loadSeasonalThemes } from "@/lib/seasonal-client";

function applySeason(code) {
  document.body.dataset.season = code;
  window.dispatchEvent(new CustomEvent("seasonchange", { detail: code }));
}

export default function SeasonalThemeSync() {
  useEffect(() => {
    let alive = true;
    loadSeasonalThemes()
      .then((data) => {
        if (alive) applySeason(getSeasonOverride() || getSeasonForDate(mergeSeasonalThemes(data)));
      })
      .catch(() => {
        if (alive) applySeason(getSeasonOverride() || getSeasonForDate(mergeSeasonalThemes()));
      });
    return () => { alive = false; };
  }, []);
  return null;
}

