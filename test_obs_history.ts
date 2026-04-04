import { config } from "./server/config.js";

async function test() {
  const stationId = "https://api.weather.gov/stations/KOSU"; // Ohio State University Airport, which had null above
  console.log("Fetching /observations array...");
  const obsRes = await fetch(`${stationId}/observations`);
  const obsData = await obsRes.json();
  const obs = obsData.features.slice(0, 10);
  
  for (const o of obs) {
    console.log(o.properties.timestamp);
    console.log("Wind Speed:", o.properties.windSpeed);
  }
}

test().catch(console.error);