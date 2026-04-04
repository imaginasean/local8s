import type { NormalizedWeather, ForecastPeriod } from '@/types/weather'
import type { ScreenId } from '@/types/playback'

function formatCurrent(weather: NormalizedWeather): string {
	const c = weather.current
	const temp = c.tempF != null ? `${c.tempF} degrees` : 'an unknown temperature'
	const cond = c.conditionShort.toLowerCase()
	return `Currently, ${temp} and ${cond} in the ${c.metroLabel}.`
}

function formatPeriod(period?: ForecastPeriod): string {
	if (!period) return ''

	// NWS detailedForecast is usually perfectly written for TTS, but can be slightly long.
	// We'll use the first two sentences to keep pacing brisk.
	const text = period.detailedForecast || period.shortForecast
	if (!text) return ''

	const sentences = text.match(/[^.!?]+[.!?]+/g) || [text]
	const concise = sentences.slice(0, 2).join(' ').trim()

	// Add period name prefix if missing
	if (concise.toLowerCase().startsWith(period.name.toLowerCase())) {
		return concise
	}
	return `${period.name}. ${concise}`
}

export function generateNarration(
	screenId: ScreenId,
	weather: NormalizedWeather,
): string {
	let text = ''
	switch (screenId) {
		case 'intro':
			text = 'Here is your local forecast.'
			break
		case 'alert':
			if (weather.alerts[0]) {
				text = `There is a ${weather.alerts[0].event} for your area.`
			}
			break
		case 'current':
			text = formatCurrent(weather)
			break
		case 'regional':
			text = 'Here are the latest observations from around the region.'
			break
		case 'radar':
			text = 'Here is the regional radar.'
			break
		case 'forecast1':
			text = formatPeriod(weather.periods[0])
			break
		case 'forecast2':
			text = formatPeriod(weather.periods[1])
			break
		case 'forecast3':
			text = formatPeriod(weather.periods[2])
			break
		case 'extended':
			text = 'Here is your extended forecast.'
			break
		case 'end':
			text = '' // No narration on the end screen
			break
		default:
			text = ''
	}

	return text.replace(/\bmph\b/gi, 'miles per hour')
}
