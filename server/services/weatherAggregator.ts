import { config } from "../config.js";
import { isDaytimeAtLocation } from "../lib/isDaytimeAtLocation.js";
import type { NormalizedWeather, CurrentConditions, ForecastPeriod, ExtendedDay, Wind } from "./weatherTypes.js";

function mToMi(m: number | null): number | null {
  if (m == null) return null;
  return Math.round(m * 0.000621371);
}

function cToF(c: number | null): number | null {
  if (c == null) return null;
  return Math.round((c * 9) / 5 + 32);
}

function kmhToMph(kmh: number | null): number | null {
  if (kmh == null) return null;
  return Math.round(kmh * 0.621371);
}

function mToFt(m: number | null): number | null {
  if (m == null) return null;
  return Math.round(m * 3.28084);
}

function paToInHg(pa: number | null): number | null {
  if (pa == null) return null;
  return Number((pa * 0.0002953).toFixed(2));
}

function degreesToDirection(deg: number | null): string | null {
  if (deg == null) return null;
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  return dirs[Math.floor(deg / 22.5 + 0.5) % 16];
}

async function fetchJson(url: string) {
  const req = await fetch(url, {
    headers: {
      "User-Agent": "imgn8sn-local-forecast/1.0",
      "Accept": "application/geo+json"
    }
  });
  if (!req.ok) throw new Error(`NWS API error: ${req.status} on ${url}`);
  return req.json();
}

function formatStationName(name: string | undefined): string {
  if (!name) return "Unknown";
  // Often names are "City, Airport" or "City / Airport", so we take the first part
  let clean = name.split(",")[0].split("/")[0].trim();
  
  // Abbreviate common long words if there was no comma
  clean = clean
    .replace(/\bInternational\b/ig, "Intl")
    .replace(/\bRegional\b/ig, "Rgnl")
    .replace(/\bMunicipal\b/ig, "Muni")
    .replace(/\bAirport\b/ig, "Apt")
    .replace(/\bAir National Guard Base\b/ig, "ANGB")
    .replace(/\bAir Force Base\b/ig, "AFB")
    .replace(/\bExecutive\b/ig, "Exec")
    .replace(/\bField\b/ig, "Fld")
    .replace(/\bCounty\b/ig, "Co")
    .replace(/\bState University\b/ig, "State Univ")
    .replace(/\bUniversity\b/ig, "Univ");

  // Remove trailing " Apt" or " Rgnl" etc if it makes the city name too long
  // For regional view we mostly just care about the city name anyway
  if (clean.length > 15) {
    clean = clean.replace(/\s+(Intl|Rgnl|Muni|Apt|ANGB|AFB|Exec|Fld|Co|State Univ|Univ)(\s+Apt)?$/i, "");
  }

  // If it's still suspiciously long, try to pick out the most important word (often the city name)
  return clean;
}

function abbreviateCondition(cond: string | undefined | null): string {
  if (!cond) return "Fair";
  return cond
    .replace(/\bPartly\b/ig, "Pt")
    .replace(/\bMostly\b/ig, "Mstly")
    .replace(/\bCloudy\b/ig, "Cldy")
    .replace(/\bThunderstorm\b/ig, "T-Storm")
    .replace(/\bThunderstorms\b/ig, "T-Storms")
    .replace(/\bLight\b/ig, "Lgt")
    .replace(/\bHeavy\b/ig, "Hvy")
    .replace(/\bShowers\b/ig, "Shwrs")
    .replace(/\bSnow\b/ig, "Snw")
    .replace(/\bFreezing\b/ig, "Frzg")
    .replace(/\bDrizzle\b/ig, "Drzl");
}

export async function aggregateWeather(lat: number, lon: number): Promise<NormalizedWeather> {
  const pointsUrl = `${config.nwsBaseUrl}/points/${lat.toFixed(4)},${lon.toFixed(4)}`;
  const points = await fetchJson(pointsUrl);
  const p = points.properties;

  const city = p.relativeLocation?.properties?.city;
  const state = p.relativeLocation?.properties?.state;
  const metroLabel = city && state ? `${city} Area` : config.fallbackMetroLabel;

  const radarStationId: string | null = typeof p.radarStation === "string" && p.radarStation.length > 0
    ? p.radarStation
    : null;
  const radarLoopUrl = radarStationId
    ? `https://radar.weather.gov/ridge/standard/${radarStationId}_loop.gif`
    : config.radarLoopUrl;
  const radarLabel = (city && state ? `${city}, ${state}` : config.fallbackMetroLabel).toUpperCase();

  const [forecast, stationsList, alertsRes] = await Promise.all([
    fetchJson(p.forecast),
    fetchJson(p.observationStations),
    fetch(`${config.nwsBaseUrl}/alerts/active?point=${lat.toFixed(4)},${lon.toFixed(4)}`, {
      headers: { "User-Agent": "imgn8sn-local-forecast/1.0" }
    }).then(r => r.ok ? r.json() : null).catch(() => null)
  ]);

  const stations = stationsList.features || [];
  let obs: any = {};
  if (stations.length > 0) {
    try {
      const stationId = stations[0].properties.stationIdentifier;
      const obsData = await fetchJson(`${config.nwsBaseUrl}/stations/${stationId}/observations/latest`);
      obs = obsData.properties || {};
    } catch (e) {
      console.warn("Failed to fetch latest observation, using empty current conditions", e);
    }
  }

  // Fetch up to 7 regional stations
  const regionalStations = stations.slice(0, 7);
  const regionalPromises = regionalStations.map(async (s: any) => {
    try {
      const res = await fetch(`${s.id}/observations/latest`, {
        headers: { "User-Agent": "imgn8sn-local-forecast/1.0" }
      });
      if (!res.ok) return null;
      const o = await res.json();
      
      const spd = kmhToMph(o.properties.windSpeed?.value);
      const wind: Wind = {
        speedMph: spd,
        direction: spd ? degreesToDirection(o.properties.windDirection?.value) : null,
        gustMph: kmhToMph(o.properties.windGust?.value)
      };

      return {
        stationName: formatStationName(s.properties.name),
        tempF: cToF(o.properties.temperature?.value),
        conditionShort: abbreviateCondition(o.properties.textDescription),
        wind
      };
    } catch {
      return null;
    }
  });

  const regionalResults = await Promise.all(regionalPromises);
  const regional = regionalResults.filter(Boolean);

  const rawAlerts = (alertsRes?.features || []).map((f: any) => ({
    event: f.properties.event,
    headline: f.properties.headline,
    description: f.properties.description
  }));

  // Sort alerts by severity (Tornado > Severe T-Storm > Flood > Other Warnings > Watches/Advisories)
  const getAlertPriority = (event: string) => {
    const lower = event.toLowerCase();
    if (lower.includes("tornado warning")) return 100;
    if (lower.includes("severe thunderstorm warning")) return 90;
    if (lower.includes("flash flood warning")) return 80;
    if (lower.includes("flood warning")) return 70;
    if (lower.includes("warning")) return 50;
    if (lower.includes("watch")) return 30;
    if (lower.includes("advisory")) return 20;
    return 10;
  };

  const alerts = rawAlerts.sort((a: any, b: any) => {
    return getAlertPriority(b.event) - getAlertPriority(a.event);
  });

  const rawPeriods = forecast.properties?.periods || [];

  // Parse wind
  let speedMph = kmhToMph(obs.windSpeed?.value);
  let direction = speedMph ? degreesToDirection(obs.windDirection?.value) : null;
  const gustMph = kmhToMph(obs.windGust?.value);

  if (speedMph == null && rawPeriods.length > 0) {
    // Fallback to forecast if the station observation is missing wind data
    const fw = rawPeriods[0].windSpeed; // e.g. "10 to 15 mph" or "7 mph"
    if (fw) {
      const matches = fw.match(/(\d+)/g);
      if (matches && matches.length > 0) {
        // Pick the highest number in the range
        speedMph = parseInt(matches[matches.length - 1], 10);
        direction = rawPeriods[0].windDirection || null;
      }
    }
  }

  const wind: Wind = {
    speedMph,
    direction,
    gustMph
  };

  // Icon day/night must follow "now" at the grid point, not obs.timestamp. NWS "latest"
  // observations can carry an older issuance time; using that made Clear show the moon at noon.
  const isDaytime = isDaytimeAtLocation(lat, lon, new Date());

  const current: CurrentConditions = {
    tempF: cToF(obs.temperature?.value),
    conditionShort: obs.textDescription || "Fair",
    isDaytime,
    metroLabel,
    wind,
    humidityPct: obs.relativeHumidity?.value ? Math.round(obs.relativeHumidity.value) : null,
    dewpointF: cToF(obs.dewpoint?.value),
    ceilingFt: mToFt(obs.cloudLayers?.[0]?.base?.value),
    visibilityMi: mToMi(obs.visibility?.value),
    pressureInHg: paToInHg(obs.barometricPressure?.value),
    heatIndexF: cToF(obs.heatIndex?.value),
    windChillF: cToF(obs.windChill?.value)
  };

  const periods: ForecastPeriod[] = rawPeriods.slice(0, 3).map((p: any) => ({
    name: p.name,
    shortForecast: p.shortForecast,
    detailedForecast: p.detailedForecast,
    iconUrl: p.icon,
    tempHighF: p.isDaytime ? p.temperature : null,
    tempLowF: !p.isDaytime ? p.temperature : null,
    precipChancePct: p.probabilityOfPrecipitation?.value || null
  }));

  // Extended needs to group by day.
  const extended: ExtendedDay[] = [];
  const dayGroups = new Map<string, { day: any, night: any }>();
  
  if (rawPeriods.length > 0) {
    // Identify the first two distinct days in the forecast (Today and Tomorrow)
    const uniqueDays = Array.from(new Set(rawPeriods.map((p: any) => 
      new Date(p.startTime).toLocaleDateString('en-US', { weekday: 'short' })
    )));
    const skipDays = uniqueDays.slice(0, 2);
    
    for (const p of rawPeriods) {
      const d = new Date(p.startTime);
      const dayKey = d.toLocaleDateString('en-US', { weekday: 'short' });
      
      // Skip Today and Tomorrow so the extended forecast starts cleanly at Tomorrow + 1
      if (skipDays.includes(dayKey)) continue;
      
      if (!dayGroups.has(dayKey)) dayGroups.set(dayKey, { day: null, night: null });
      
      const group = dayGroups.get(dayKey)!;
      if (p.isDaytime && !group.day) group.day = p;
      if (!p.isDaytime && !group.night) group.night = p;
    }

    for (const [label, { day, night }] of dayGroups.entries()) {
      const base = day || night;
      if (!base) continue;

      extended.push({
        label,
        shortForecast: base.shortForecast,
        iconUrl: base.icon,
        lowF: night?.temperature ?? null,
        highF: day?.temperature ?? null
      });
      if (extended.length >= 5) break;
    }
  }

  return {
    fetchedAt: new Date().toISOString(),
    radarLoopUrl,
    radarStationId,
    radarLabel,
    current,
    periods,
    extended,
    alerts,
    regional
  };
}