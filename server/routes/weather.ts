import { Router } from "express";
import { aggregateWeather } from "../services/weatherAggregator.js";

export const weatherRouter = Router();

weatherRouter.get("/weather", async (req, res) => {
  const lat = Number(req.query.lat);
  const lon = Number(req.query.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    res.status(400).json({ error: "lat and lon query params required" });
    return;
  }
  try {
    const payload = await aggregateWeather(lat, lon);
    res.json(payload);
  } catch (e) {
    const message = e instanceof Error ? e.message : "weather error";
    res.status(501).json({ error: message });
  }
});
