# Imgn8sn — Local Forecast Demo

React + Vite frontend and a small Node API for a WeatherStar-style local forecast sequence. See `PLAN.md` for the full roadmap.

## Scripts

- `npm run dev` — Vite (5173) and API server (8282) together
- `npm run dev:client` — frontend only
- `npm run dev:server` — API only (watch with `tsx`)
- `npm run build` — production client build to `dist/`
- `npm run server` — run API once (no watch)

Copy `.env.example` to `.env` and adjust URLs when wiring live weather and Piper TTS.

## API

- `GET /api/health` — liveness
- `GET /api/weather?lat=&lon=` — reserved for NWS aggregation (returns 501 until implemented)
- `POST /api/tts` — reserved for Piper proxy (501 until implemented)

The Vite dev server proxies `/api` to the backend.
