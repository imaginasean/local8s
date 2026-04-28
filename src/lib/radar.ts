/**
 * Last-resort radar loop used only when both the API-derived radar URL and any
 * server-side fallback are missing. Wilmington OH (KILN) regional base
 * reflectivity — central/southern Ohio coverage.
 */
export const RADAR_LOOP_FALLBACK_GIF =
  "https://radar.weather.gov/ridge/standard/KILN_loop.gif";

/** @deprecated Use {@link RADAR_LOOP_FALLBACK_GIF}. */
export const RADAR_LOOP_KILN_GIF = RADAR_LOOP_FALLBACK_GIF;

/** Build the standard NWS RIDGE radar loop URL for a given station id. */
export function radarLoopUrlForStation(stationId: string): string {
  return `https://radar.weather.gov/ridge/standard/${stationId}_loop.gif`;
}
