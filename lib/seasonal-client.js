"use client";

let seasonalThemesPromise;

export function loadSeasonalThemes() {
  if (!seasonalThemesPromise) {
    seasonalThemesPromise = fetch("/api/seasonal")
      .then((response) => {
        if (!response.ok) throw new Error(`Unable to load seasonal themes (${response.status})`);
        return response.json();
      })
      .then((payload) => payload.data || [])
      .catch((error) => {
        seasonalThemesPromise = undefined;
        throw error;
      });
  }

  return seasonalThemesPromise;
}
