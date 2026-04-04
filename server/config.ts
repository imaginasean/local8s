import dotenv from 'dotenv'
dotenv.config({ override: true })

function env(name: string, fallback = ''): string {
	return process.env[name] ?? fallback
}

export const config = {
	port: Number(env('PORT', '8282')) || 8282,
	/** Base URL for NWS API (gridpoints, stations) — wired in Phase 5. */
	nwsBaseUrl: env('NWS_BASE_URL', 'https://api.weather.gov'),
	/** Radar loop (default: KILN regional GIF for central/southern Ohio). */
	radarLoopUrl: env(
		'RADAR_LOOP_URL',
		'https://radar.weather.gov/ridge/standard/KILN_loop.gif',
	),
	/** Piper / TTS — Phase 7. */
	piperPath: env('PIPER_PATH', '.venv/bin/piper'),
	piperVoice: env('PIPER_VOICE', 'bin/voices/en_US-ryan-high.onnx'),
	ttsCacheDir: env('TTS_CACHE_DIR', '.cache/tts'),
	/** Fallback metro when geolocation is denied. */
	fallbackMetroLabel: env('FALLBACK_METRO_LABEL', 'Central Ohio Area'),
	mockTts: env('MOCK_TTS', '0') === '1',
}
