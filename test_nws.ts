import { config } from "./server/config.js";

async function test() {
  const lat = 40.12, lon = -82.93; // Westerville
  console.log("Fetching alerts...");
  const alertRes = await fetch(`${config.nwsBaseUrl}/alerts/active?point=${lat},${lon}`);
  const alerts = await alertRes.json();
  if (alerts.features.length) {
    const f = alerts.features[0].properties;
    console.log("HEADLINE:\n", f.headline);
    console.log("DESCRIPTION:\n", f.description);
    console.log("INSTRUCTION:\n", f.instruction);
  }
}

test().catch(console.error);