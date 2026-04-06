import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "./config.js";
import { healthRouter } from "./routes/health.js";
import { weatherRouter } from "./routes/weather.js";
import { ttsRouter } from "./routes/tts.js";

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: "32kb" }));

app.use("/api", healthRouter);
app.use("/api", weatherRouter);
app.use("/api", ttsRouter);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "../dist")));

app.listen(config.port, () => {
  console.log(`imgn8sn server http://127.0.0.1:${config.port}`);
});
