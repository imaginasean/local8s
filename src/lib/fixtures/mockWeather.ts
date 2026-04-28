import type { NormalizedWeather } from "@/types/weather";
import { radarLoopUrlForStation } from "@/lib/radar";

/** Dev fixture: central Ohio–style fake data for static UI work. */
export const MOCK_WEATHER: NormalizedWeather = {
  fetchedAt: new Date().toISOString(),
  radarLoopUrl: radarLoopUrlForStation("KILN"),
  radarStationId: "KILN",
  radarLabel: "COLUMBUS, OH",
  current: {
    tempF: 61,
    conditionShort: "Partly Cloudy",
    isDaytime: true,
    metroLabel: "Columbus Metro Area",
    wind: { speedMph: 12, direction: "SW", gustMph: 22 },
    humidityPct: 58,
    dewpointF: 46,
    ceilingFt: 6500,
    visibilityMi: 10,
    pressureInHg: 29.92,
    heatIndexF: null,
    windChillF: null,
  },
  periods: [
    {
      name: "Today",
      shortForecast: "Partly cloudy",
      detailedForecast: "Partly cloudy today. High near 67. Southwest wind 10 to 15 mph, with gusts as high as 22 mph.",
      iconUrl: null,
      tempHighF: 67,
      tempLowF: null,
      precipChancePct: 15,
    },
    {
      name: "Tonight",
      shortForecast: "Mostly cloudy",
      detailedForecast: "Mostly cloudy tonight. Rain showers likely after midnight. Low near 52. Chance of precipitation is 25%.",
      iconUrl: null,
      tempHighF: null,
      tempLowF: 52,
      precipChancePct: 25,
    },
    {
      name: "Friday",
      shortForecast: "Mostly sunny",
      detailedForecast: "Mostly sunny on Friday, warming up nicely. High near 79. Light south wind around 5 mph.",
      iconUrl: null,
      tempHighF: 79,
      tempLowF: 55,
      precipChancePct: 5,
    },
  ],
  extended: [
    { label: "Sat", shortForecast: "Sunny", iconUrl: null, lowF: 54, highF: 81 },
    { label: "Sun", shortForecast: "Partly cloudy", iconUrl: null, lowF: 56, highF: 78 },
    { label: "Mon", shortForecast: "Chance rain", iconUrl: null, lowF: 58, highF: 72 },
    { label: "Tue", shortForecast: "Mostly cloudy", iconUrl: null, lowF: 52, highF: 68 },
    { label: "Wed", shortForecast: "Clearing", iconUrl: null, lowF: 48, highF: 70 },
  ],
  alerts: [
    {
      event: "Severe Thunderstorm Warning",
      headline: "Severe Thunderstorm Warning issued April 4 at 5:00PM EDT until April 4 at 6:00PM EDT by NWS",
      description: "At 500 PM EDT, a severe thunderstorm was located near Columbus, moving east at 40 mph.\n\nHAZARD...60 mph wind gusts and quarter size hail.\n\nIMPACT...Hail damage to vehicles is expected. Expect wind damage to roofs, siding, and trees."
    }
  ],
  regional: [
    { stationName: "Dayton", tempF: 64, conditionShort: "Cldy", wind: { speedMph: 15, direction: "SW", gustMph: null } },
    { stationName: "Cincinnati", tempF: 66, conditionShort: "Rain", wind: { speedMph: 12, direction: "S", gustMph: null } },
    { stationName: "Toledo", tempF: 59, conditionShort: "Pt Cldy", wind: { speedMph: 8, direction: "W", gustMph: null } },
    { stationName: "Cleveland", tempF: 54, conditionShort: "Mstly Cldy", wind: { speedMph: 20, direction: "NE", gustMph: 30 } },
    { stationName: "Akron", tempF: 55, conditionShort: "Cldy", wind: { speedMph: 18, direction: "N", gustMph: null } },
    { stationName: "Lima", tempF: 62, conditionShort: "Pt Cldy", wind: { speedMph: 10, direction: "W", gustMph: null } },
    { stationName: "Mansfield", tempF: 60, conditionShort: "Mstly Cldy", wind: { speedMph: 14, direction: "NW", gustMph: null } }
  ]
};
