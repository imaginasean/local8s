/** Mirror of frontend `NormalizedWeather` for server-side aggregation (keep in sync in Phase 5). */

export type Wind = {
  speedMph: number | null;
  direction: string | null;
  gustMph: number | null;
};

export type CurrentConditions = {
  tempF: number | null;
  conditionShort: string;
  /** True when sun is up at the observation location/time; used for sky icons (e.g. Sunny vs Clear). */
  isDaytime: boolean;
  metroLabel: string;
  wind: Wind;
  humidityPct: number | null;
  dewpointF: number | null;
  ceilingFt: number | null;
  visibilityMi: number | null;
  pressureInHg: number | null;
  heatIndexF: number | null;
  windChillF: number | null;
};

export type ForecastPeriod = {
  name: string;
  shortForecast: string;
  detailedForecast: string;
  iconUrl: string | null;
  tempHighF: number | null;
  tempLowF: number | null;
  precipChancePct: number | null;
};

export type ExtendedDay = {
  label: string;
  shortForecast: string;
  iconUrl: string | null;
  lowF: number | null;
  highF: number | null;
};

export type Alert = {
  event: string;
  headline: string;
  description: string;
};

export type RegionalObservation = {
  stationName: string;
  tempF: number | null;
  conditionShort: string;
  wind: Wind;
};

export type NormalizedWeather = {
  fetchedAt: string;
  radarLoopUrl: string | null;
  /** NWS radar station ID (e.g. "KILN", "KDIX") for the displayed forecast location. */
  radarStationId: string | null;
  /** Human-readable label for the radar coverage area (e.g. "COLUMBUS, OH"). */
  radarLabel: string;
  current: CurrentConditions;
  periods: ForecastPeriod[];
  extended: ExtendedDay[];
  alerts: Alert[];
  regional: RegionalObservation[];
};
