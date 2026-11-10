"use client";

let seasonalThemesPromise;

export function loadSeasonalThemes() {
  if (!seasonalThemesPromise) {
    seasonalThemesPromise = fetch("/api/seasonal")
      .then((response) => (response.ok ? response.json() : { data: [] }))
      .then((payload) => payload.data || [])
      .catch((error) => {
        seasonalThemesPromise = undefined;
        throw error;
      });
  }

  return seasonalThemesPromise;
}
