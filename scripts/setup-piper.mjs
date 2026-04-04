import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

async function download(url, dest) {
  console.log(`Downloading ${url}...`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to download: ${res.statusText}`);
  const fileStream = fs.createWriteStream(dest);
  await pipeline(Readable.fromWeb(res.body), fileStream);
}

async function main() {
  const isWin = process.platform === "win32";
  const venvDir = path.resolve(process.cwd(), ".venv");
  
  const piperExePath = isWin
    ? path.join(venvDir, "Scripts", "piper.exe")
    : path.join(venvDir, "bin", "piper");

  // 1. Setup Python venv and install piper-tts
  if (!fs.existsSync(piperExePath)) {
    console.log("Setting up Python virtual environment and installing piper-tts...");
    const pythonCmd = isWin ? "python" : "python3";
    const fallbackCmd = isWin ? "python3" : "python";
    
    try {
      execSync(`${pythonCmd} -m venv .venv`, { stdio: "inherit" });
    } catch (e) {
      console.log(`Failed with ${pythonCmd}, trying ${fallbackCmd}...`);
      execSync(`${fallbackCmd} -m venv .venv`, { stdio: "inherit" });
    }

    const pipCmd = isWin
      ? path.join(venvDir, "Scripts", "pip")
      : path.join(venvDir, "bin", "pip");

    console.log(`Installing piper-tts using ${pipCmd}...`);
    execSync(`${pipCmd} install piper-tts`, { stdio: "inherit" });
    console.log("piper-tts installed successfully.");
  } else {
    console.log("piper-tts already installed in .venv, skipping download.");
  }

  // 2. Download Voice (Amy Medium)
  const binDir = path.resolve(process.cwd(), "bin");
  const voiceDir = path.join(binDir, "voices");
  if (!fs.existsSync(voiceDir)) {
    fs.mkdirSync(voiceDir, { recursive: true });
  }

  const voiceOnnx = "en_US-ryan-high.onnx";
  const voiceJson = "en_US-ryan-high.onnx.json";
  const voiceBaseUrl = "https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/en/en_US/ryan/high";

  const onnxPath = path.join(voiceDir, voiceOnnx);
  const jsonPath = path.join(voiceDir, voiceJson);

  if (!fs.existsSync(onnxPath)) {
    await download(`${voiceBaseUrl}/${voiceOnnx}`, onnxPath);
  } else {
    console.log(`${voiceOnnx} already exists.`);
  }

  if (!fs.existsSync(jsonPath)) {
    await download(`${voiceBaseUrl}/${voiceJson}`, jsonPath);
  } else {
    console.log(`${voiceJson} already exists.`);
  }

  // Ensure path separators are standardized for the output text
  const relPiperExePath = isWin ? ".venv\\Scripts\\piper.exe" : ".venv/bin/piper";

  console.log("\nSetup complete! Local Piper is ready via Python.");
  console.log(`Binary: ${relPiperExePath}`);
  console.log(`Voice:  bin/voices/${voiceOnnx}`);
}

main().catch(console.error);