import type { CurrentConditions } from "@/types/weather";

export function buildCurrentMetricRows(c: CurrentConditions): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = [];

  if (c.humidityPct != null) {
    rows.push({ label: "Humidity", value: `${c.humidityPct}%` });
  }
  if (c.dewpointF != null) {
    rows.push({ label: "Dewpoint", value: `${c.dewpointF}°` });
  }
  if (c.ceilingFt != null) {
    rows.push({ label: "Ceiling", value: `${c.ceilingFt.toLocaleString()} ft` });
  }
  if (c.visibilityMi != null) {
    rows.push({ label: "Visibility", value: `${c.visibilityMi} mi` });
  }
  if (c.pressureInHg != null) {
    rows.push({
      label: "Pressure",
      value: `${c.pressureInHg.toFixed(2)} in`,
    });
  }
  if (c.heatIndexF != null) {
    rows.push({ label: "Heat Index", value: `${c.heatIndexF}°` });
  }
  if (c.windChillF != null) {
    rows.push({ label: "Wind Chill", value: `${c.windChillF}°` });
  }

  return rows;
}

export function formatWindLine(c: CurrentConditions): string {
  const { speedMph, direction, gustMph } = c.wind;
  if (speedMph == null) {
    if (gustMph != null) return `Wind gusts ${gustMph} MPH`;
    return ""; // Unknown wind
  }
  if (speedMph === 0) {
    return "Wind calm";
  }
  const dir = direction ? `${direction} ` : "";
  const base = `Wind ${dir}${speedMph} MPH`;
  if (gustMph != null && gustMph > speedMph) {
    return `${base} gusts ${gustMph} MPH`;
  }
  return base;
}
