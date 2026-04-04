import { Router } from "express";
import { config } from "../config.js";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { existsSync, mkdirSync, createReadStream } from "node:fs";

export const ttsRouter = Router();

function hashText(text: string) {
  return createHash("md5").update(text).digest("hex");
}

ttsRouter.post("/tts", (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== "string") {
    res.status(400).json({ error: "Missing text payload" });
    return;
  }

  // Very basic caching
  const cacheDir = config.ttsCacheDir;
  if (!existsSync(cacheDir)) {
    mkdirSync(cacheDir, { recursive: true });
  }

  const voiceStr = config.piperVoice;
  const hash = hashText(`${voiceStr}:${text}`);
  const cachePath = join(cacheDir, `${hash}.wav`);

  if (existsSync(cachePath)) {
    res.set("Content-Type", "audio/wav");
    createReadStream(cachePath).pipe(res);
    return;
  }

  if (config.mockTts) {
    console.log("MOCK TTS requested:", text);
    res.status(501).json({ error: "MOCK_TTS is enabled, no audio generated." });
    return;
  }

  console.log(`Generating TTS (${voiceStr}): ${text}`);
  
  res.set("Content-Type", "audio/wav");

  const piper = spawn(config.piperPath, [
    "--model", voiceStr,
    "--output_file", cachePath
  ], {
    stdio: ["pipe", "ignore", "inherit"]
  });

  piper.stdin.write(text);
  piper.stdin.end();

  piper.on("close", (code) => {
    if (code === 0 && existsSync(cachePath)) {
      createReadStream(cachePath).pipe(res);
    } else {
      res.status(500).end();
    }
  });

  piper.on("error", (err) => {
    console.error("Piper spawn error:", err);
    if (!res.headersSent) res.status(500).end();
  });
});
