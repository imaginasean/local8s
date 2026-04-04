import { config } from "./server/config.js";

async function test() {
  const lat = 40.12, lon = -82.93; // Westerville
  const pointsRes = await fetch(`${config.nwsBaseUrl}/points/${lat},${lon}`);
  const points = await pointsRes.json();
  const obsUrl = points.properties.observationStations;
  
  const stationsRes = await fetch(obsUrl);
  const stationsData = await stationsRes.json();
  const stations = stationsData.features.slice(0, 5);
  
  for (const s of stations) {
    const res = await fetch(`${s.id}/observations/latest`);
    if (!res.ok) continue;
    const obs = await res.json();
    console.log(s.properties.name);
    console.log("Wind Speed:", obs.properties.windSpeed);
    console.log("Wind Dir:", obs.properties.windDirection);
  }
}

test().catch(console.error);