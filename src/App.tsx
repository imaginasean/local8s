import { useEffect, useRef } from 'react'
import { BroadcastStage } from '@/components/BroadcastStage'
import { usePlaybackState } from '@/hooks/usePlaybackState'
import { useWeather } from '@/hooks/useWeather'
import { renderScreen } from '@/screens/registry'
import { SEGMENT_DURATIONS_MS } from '@/types/playback'
import { audioManager } from '@/lib/audioManager'
import { generateNarration } from '@/lib/narration'
import type { ScreenId } from '@/types/playback'

export default function App() {
	const playback = usePlaybackState()
	const weather = useWeather()
	const hasStartedAudio = useRef(false)
	const hasAutoStarted = useRef(false)
	const lastScreenVo = useRef<string | null>(null)

	const getSegmentDuration = (screenId: ScreenId, weatherData: any) => {
		let dur = SEGMENT_DURATIONS_MS[screenId] || 5000
		if (screenId === 'alert' && weatherData?.alerts?.[0]) {
			const len = weatherData.alerts[0].description.length || 0
			// Increased scroll speed (was 60ms per character, now 45ms)
			dur = Math.max(15000, len * 30)
		}
		return dur
	}

	useEffect(() => {
		if (playback.phase !== 'loading') return

		if (!hasStartedAudio.current) {
			hasStartedAudio.current = true
			audioManager.playBgm('/music/bgm.mp3', {
				title: 'Where You Are Supposed To Be',
				artist: 'imgn8sn',
			})
		}

		const t = window.setTimeout(() => {
			playback.beginPlaying()
		}, 400)
		return () => window.clearTimeout(t)
	}, [playback.phase, playback.beginPlaying])

	useEffect(() => {
		if (playback.phase === 'ended') {
			audioManager.fadeOutBgm()
			hasStartedAudio.current = false

			// Pause for 15 seconds after the 3s fade out, then restart
			const timer = window.setTimeout(() => {
				playback.start(playback.screens)
			}, 18000)

			return () => window.clearTimeout(timer)
		}

		if (playback.phase !== 'playing') return

		let isCancelled = false

		async function handleSegment() {
			let minDuration = getSegmentDuration(
				playback.currentScreenId,
				weather.data,
			)
			const startMs = Date.now()

			// Trigger Voiceover for this segment
			let hasVoice = false
			if (weather.data && lastScreenVo.current !== playback.currentScreenId) {
				lastScreenVo.current = playback.currentScreenId
				const text = generateNarration(playback.currentScreenId, weather.data)
				if (text) {
					hasVoice = true
					try {
						await audioManager.playNarrationText(text)
					} catch (err) {
						console.warn('TTS generation/playback failed:', err)
					}
				}
			}

			const elapsedMs = Date.now() - startMs

			// Customizable delay after the voice stops before advancing to the next slide
			const POST_VOICEOVER_DELAY_MS = 2000

			// If voice played, ensure we wait at least POST_VOICEOVER_DELAY_MS after it finished.
			// If no voice played, just ensure we hit the minDuration.
			const targetDurationMs = hasVoice
				? Math.max(minDuration, elapsedMs + POST_VOICEOVER_DELAY_MS)
				: minDuration

			const remainingMs = Math.max(0, targetDurationMs - elapsedMs)

			if (!isCancelled) {
				window.setTimeout(() => {
					if (!isCancelled) playback.advanceScreen()
				}, remainingMs)
			}
		}

		handleSegment()

		return () => {
			isCancelled = true
		}
	}, [
		playback.phase,
		playback.screenIndex,
		playback.currentScreenId,
		playback.advanceScreen,
		playback.start,
		playback.screens,
		weather.data,
	])

	const handleStart = () => {
		weather.loadWeatherAndStart((data) => {
			const screens: ScreenId[] = ['intro']

			if (data.alerts && data.alerts.length > 0) {
				screens.push('alert')
			}

			screens.push('current')

			if (data.regional && data.regional.length > 0) {
				screens.push('regional')
			}

			screens.push(
				'radar',
				'forecast1',
				'forecast2',
				'forecast3',
				'extended',
				'end',
			)

			playback.start(screens)
		})
	}

	useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		if (params.get('autoplay') === '1' && !hasAutoStarted.current) {
			hasAutoStarted.current = true
			handleStart()
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [])

	const showIdleOverlay =
		playback.phase === 'idle' ||
		(playback.phase === 'loading' && playback.runId === 1)
	const segmentKey = `${playback.runId}-${playback.screenIndex}`

	return (
		<div className='app-root'>
			<BroadcastStage>
				{weather.data &&
					playback.phase !== 'idle' &&
					renderScreen({
						screenId: playback.currentScreenId,
						segmentDurationMs: getSegmentDuration(
							playback.currentScreenId,
							weather.data,
						),
						segmentKey,
						weather: weather.data,
					})}
				{showIdleOverlay && (
					<div className='idle-overlay'>
						<p className='idle-overlay__title'>Imgn8sn Local Forecast</p>
						<button
							type='button'
							className='start-btn'
							disabled={weather.isLoading || playback.phase === 'loading'}
							onClick={handleStart}
						>
							{weather.isLoading || playback.phase === 'loading'
								? 'Loading…'
								: 'Start'}
						</button>
					</div>
				)}
				{import.meta.env.DEV && weather.data && (
					<div className='dev-fixture-hint'>
						Location: {weather.data.current.metroLabel} ·{' '}
						{weather.data.current.tempF ?? '—'}°F
						{weather.error && ` (Error: ${weather.error})`}
					</div>
				)}
			</BroadcastStage>
		</div>
	)
}
