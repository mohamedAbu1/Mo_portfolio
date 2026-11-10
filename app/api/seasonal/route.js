import { NextResponse } from "next/server";
import { query } from "@/lib/mysql";
export const dynamic = "force-dynamic";

const seasonalCache = globalThis.__codeifySeasonalCache || { data: null, expiresAt: 0, inFlight: null };
globalThis.__codeifySeasonalCache = seasonalCache;
const SEASONAL_CACHE_TTL = 5 * 60 * 1000;

async function loadSeasonalThemes() {
  const rows = await query("SELECT theme_code,enabled,headline,message,start_date,end_date,accent,background FROM seasonal_themes WHERE enabled=TRUE ORDER BY id ASC");
  return rows;
}

function seasonalResponse(data) {
  const response = NextResponse.json({ data });
  response.headers.set("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=900");
  return response;
}

export async function GET() {
  const now = Date.now();
  if (seasonalCache.data && seasonalCache.expiresAt > now) return seasonalResponse(seasonalCache.data);

  const refresh = seasonalCache.inFlight || (seasonalCache.inFlight = loadSeasonalThemes()
    .then((data) => {
      seasonalCache.data = data;
      seasonalCache.expiresAt = Date.now() + SEASONAL_CACHE_TTL;
      return data;
    }));

  try {
    return seasonalResponse(await refresh);
  } catch {
    if (seasonalCache.data) return seasonalResponse(seasonalCache.data);
    return seasonalResponse([]);
  } finally {
    if (seasonalCache.inFlight === refresh) seasonalCache.inFlight = null;
  }
}
