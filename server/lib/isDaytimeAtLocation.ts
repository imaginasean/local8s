/**
 * Solar position for a geographic point and instant (UTC-based math).
 * Algorithm aligned with common suncalc-style approximations (Meeus / NOAA).
 */

const PI = Math.PI;
const rad = PI / 180;
const dayMs = 86_400_000;
const J1970 = 2_440_588;
const J2000 = 2_451_545;
const e = rad * 23.4397;

function toJulian(ms: number): number {
  return ms / dayMs - 0.5 + J1970;
}

function toDays(ms: number): number {
  return toJulian(ms) - J2000;
}

function solarMeanAnomaly(d: number): number {
  return rad * (357.5291 + 0.98560028 * d);
}

function eclipticLongitude(M: number): number {
  const C = rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  const P = rad * 102.9372;
  return M + C + P + PI;
}

function rightAscension(l: number, b: number): number {
  return Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
}

function declination(l: number, b: number): number {
  return Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
}

function sunCoords(d: number): { dec: number; ra: number } {
  const M = solarMeanAnomaly(d);
  const L = eclipticLongitude(M);
  return { dec: declination(L, 0), ra: rightAscension(L, 0) };
}

function siderealTime(d: number, lw: number): number {
  return rad * (280.16 + 360.9856235 * d) - lw;
}

function altitude(H: number, phi: number, dec: number): number {
  return Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
}

/** Sun altitude in degrees (geometric; no atmospheric refraction). */
export function solarAltitudeDegrees(lat: number, lon: number, when: Date): number {
  const lw = rad * -lon;
  const phi = rad * lat;
  const d = toDays(when.getTime());
  const c = sunCoords(d);
  const H = siderealTime(d, lw) - c.ra;
  return (altitude(H, phi, c.dec) * 180) / PI;
}

/** True when the sun is above the geometric horizon at the given location and time. */
export function isDaytimeAtLocation(lat: number, lon: number, when: Date): boolean {
  return solarAltitudeDegrees(lat, lon, when) > 0;
}
