# Imgn8sn Local Forecast Demo — Implementation Checklist

## Project goal

Build a **React + Vite 16:9 web demo** that recreates the feel of a **1980s WeatherStar / Local Forecast on the 8s** segment for the user’s **detected current location**, using:

- NWS-based forecast/current conditions
- simpler animated regional radar loop
- background MP3 playback
- concise Piper TTS voiceover using **Amy**
- slight music ducking during voice playback
- authentic retro visuals
- run once and stop

---

# Locked creative and UX decisions

- [x] **Visual style:** near replica of WeatherStar-era presentation
- [x] **Aspect ratio:** 16:9 video-style
- [x] **Playback mode:** auto-playing sequence after user starts it
- [x] **Run behavior:** play once, then stop
- [x] **Radar:** simpler animated radar/image loop
- [x] **Radar region:** broader central Ohio
- [x] **Forecast source preference:** NWS first
- [x] **Location mode:** detected current location
- [x] **Branding:** use **Imgn8sn** logo
- [x] **Logo treatment:** render logo inside a **retro blue plaque**
- [x] **Clock/date:** user’s **real local time**
- [x] **Location label style:** broader metro label
- [x] **Current conditions panel:** classic fuller panel
- [x] **Extended forecast layout:** vertical cards side by side
- [x] **Footer strip behavior:** changes twice per main frame
- [x] **Footer transition:** **hard cut**
- [x] **Music:** user-supplied MP3 plumbing
- [x] **Music ducking:** slight duck while voice plays
- [x] **Voice style:** concise, authentic local-forecast cadence
- [x] **TTS architecture target:** local Node API with streaming support
- [x] **Frontend stack:** React / Vite
- [x] **Requested output:** implementation-ready phased task list

---

# High-level sequence

## Playback order

- [ ] Intro screen
- [ ] Current Conditions
- [ ] Regional Radar
- [ ] Forecast Period 1
- [ ] Forecast Period 2
- [ ] Forecast Period 3
- [ ] Extended Forecast
- [ ] End screen / stop

## Suggested timing

- [ ] Intro: 4 seconds
- [ ] Current Conditions: 10 seconds
- [ ] Radar: 10 seconds
- [ ] Forecast 1: 10 seconds
- [ ] Forecast 2: 10 seconds
- [ ] Forecast 3: 10 seconds
- [ ] Extended Forecast: 12 seconds
- [ ] End screen: 4 seconds

---

# Phase 1 — Project scaffolding

## Frontend

- [ ] Create React + Vite + TypeScript app
- [ ] Add fixed 16:9 playback stage
- [ ] Add retro global stylesheet
- [ ] Add top-level playback state
- [ ] Add screen registry
- [ ] Add dev fixtures for fake weather data

## Backend

- [ ] Create Node service for:
  - [ ] weather aggregation/normalization
  - [ ] Piper TTS proxy
  - [ ] optional audio caching
- [ ] Add environment config for:
  - [ ] weather source URLs
  - [ ] radar asset URLs
  - [ ] Piper endpoint/config
  - [ ] asset paths

## File structure

- [ ] Create folders:
  - [ ] `src/components`
  - [ ] `src/screens`
  - [ ] `src/hooks`
  - [ ] `src/lib`
  - [ ] `src/types`
  - [ ] `src/assets`
  - [ ] `server/routes`
  - [ ] `server/services`

---

# Phase 2 — Broadcast frame and retro visual system

## Global layout shell

- [ ] Build reusable `BroadcastFrame`
- [ ] Reserve fixed regions:
  - [ ] top-left logo plaque
  - [ ] title region
  - [ ] top-right clock/date block
  - [ ] main content area
  - [ ] bottom status strip

## Retro visual language

- [ ] Add warm brown/gold background gradients
- [ ] Add blue/purple content panels
- [ ] Add black panel borders
- [ ] Add subtle inner highlights
- [ ] Add yellow headline treatment with dark outline
- [ ] Add white body text with dark shadow/outline
- [ ] Add subtle CRT softness
- [ ] Add optional scanline overlay
- [ ] Add slight texture/noise layer
- [ ] Tune spacing to feel period-correct, not modern

## Branding

- [ ] Design a **retro blue plaque** component for Imgn8sn logo
- [ ] Create fallback placeholder plaque for development
- [ ] Lock safe plaque size for all screens

---

# Phase 3 — Core reusable UI components

- [ ] `BroadcastFrame`
- [ ] `LogoPlaque`
- [ ] `HeaderTitle`
- [ ] `ClockDateBlock`
- [ ] `FooterStatusStrip`
- [ ] `RetroPanel`
- [ ] `ForecastColumn`
- [ ] `WeatherIconPanel`
- [ ] `MetricList`
- [ ] `SegmentTransitionLayer`

## FooterStatusStrip requirements

- [ ] Accept two short messages per main screen
- [ ] Display message A first
- [ ] Hard cut to message B mid-screen
- [ ] Support screen-specific styles if needed
- [ ] Avoid crawl behavior
- [ ] Maintain consistent height and typography

---

# Phase 4 — Screen implementation

## 4.1 Intro screen

- [ ] Show Imgn8sn retro plaque in top-left
- [ ] Show title text such as `Your Local Forecast`
- [ ] Show real local time/date top-right
- [ ] Show footer strip with two intro messages
- [ ] Keep screen simple and authentic

### Footer examples

- [ ] `YOUR LOCAL FORECAST`
- [ ] `CENTRAL OHIO AREA`

---

## 4.2 Current Conditions screen

Build close to the reference layout.

## Main layout

- [ ] Large current temperature on left
- [ ] Broader metro label near upper center/right
- [ ] Main condition text
- [ ] Large weather icon panel
- [ ] Wind shown lower-left or lower band
- [ ] Metrics list on right

## Metrics list fields

- [ ] Humidity
- [ ] Dewpoint
- [ ] Ceiling if available
- [ ] Visibility
- [ ] Pressure
- [ ] Heat Index or Wind Chill when relevant
- [ ] Graceful omission for unavailable values

## Footer examples

- [ ] primary condition
- [ ] wind or humidity summary

---

## 4.3 Radar screen

- [ ] Full-screen radar loop/image
- [ ] Header title like `Regional Radar`
- [ ] Real local time/date top-right
- [ ] Bottom status strip with two short messages
- [ ] No visible modern controls during playback

### Footer examples

- [ ] `REGIONAL RADAR`
- [ ] `CENTRAL OHIO`

---

## 4.4 Forecast period screens

Create three separate screens using first available forecast periods.

## Per-screen contents

- [ ] Period name prominently displayed
- [ ] Large weather icon
- [ ] Condensed forecast line
- [ ] High/low emphasis
- [ ] Footer strip with two concise messages

### Footer examples

- [ ] `TODAY: PARTLY CLOUDY`
- [ ] `HIGH 67`

---

## 4.5 Extended Forecast screen

Use the WeatherStar-style vertical card approach.

## Layout

- [ ] Title in upper-left
- [ ] Real local time/date upper-right
- [ ] 5 vertical forecast columns if readable
- [ ] If too cramped, split into:
  - [ ] Extended A: first 3 days
  - [ ] Extended B: remaining 2 days + summary
- [ ] Footer strip below columns

## Per-column contents

- [ ] Day label
- [ ] Icon
- [ ] Short condition text
- [ ] Low/High row

### Footer examples

- [ ] `EXTENDED FORECAST`
- [ ] `WARMER BY FRIDAY`

---

## 4.6 End screen

- [ ] Branded closing frame
- [ ] Real local time/date remains visible if desired
- [ ] Music fades or stops cleanly
- [ ] Playback stops completely

### Footer examples

- [ ] `END OF FORECAST`
- [ ] `IMGN8SN`

---

# Phase 5 — Weather data and normalization

## Location and forecast lookup

- [ ] Request browser geolocation on user start
- [ ] Resolve lat/lon to forecast source
- [ ] Resolve broader metro display label
- [ ] Fetch current conditions data
- [ ] Fetch forecast periods
- [ ] Fetch or configure regional radar loop asset

## Normalize frontend payload

- [ ] Create a single normalized weather payload
- [ ] Normalize current conditions fields
- [ ] Normalize first 3 forecast periods
- [ ] Normalize extended forecast days
- [ ] Normalize labels and fallback strings

## Fallback handling

- [ ] If location denied, use configured fallback metro
- [ ] If ceiling unavailable, omit row
- [ ] If heat index not relevant, omit or substitute
- [ ] If pressure unavailable, hide gracefully
- [ ] If radar fails, use static fallback radar image
- [ ] If current data is partial, still render screen

---

# Phase 6 — Narration/script generation

## Script goals

- [ ] Sound concise and authentic
- [ ] Fit fixed segment pacing
- [ ] Be based on NWS-selected periods first
- [ ] Avoid reading raw verbose prose directly

## Narration rules

- [ ] One short sentence preferred
- [ ] Two short clauses max when needed
- [ ] Preserve:
  - [ ] period name
  - [ ] main condition
  - [ ] precip chance if notable
  - [ ] high or low
- [ ] Drop:
  - [ ] long wind phrasing
  - [ ] repetitive details
  - [ ] overly technical wording
  - [ ] clutter that harms pacing

## Example pattern

- [ ] `Today, partly cloudy. High, 67.`
- [ ] `Tonight, mostly cloudy. Low, 52.`
- [ ] `Friday, mostly sunny. High, 79.`
- [ ] `Currently, 61 degrees and partly cloudy in the Columbus area.`

## Deliverables

- [ ] narration formatter utility
- [ ] segment-specific narration map
- [ ] max-length guardrails
- [ ] test fixtures for script output

---

# Phase 7 — Piper TTS Node API

## Backend endpoints

- [ ] Create `POST /api/tts`
- [ ] Accept:
  - [ ] `text`
  - [ ] `voice`
  - [ ] optional pacing/rate
- [ ] Return streamed audio response
- [ ] Add Amy as default voice selection
- [ ] Add text-hash cache option
- [ ] Add timeout and fallback logic
- [ ] Add mock/dev mode

## Architecture goals

- [ ] Support streaming-capable backend
- [ ] Frontend should still prefetch next clip
- [ ] Avoid waiting until exact segment boundary to request audio
- [ ] Keep playback deterministic

## Caching

- [ ] Cache identical segment scripts by hash
- [ ] Reuse cached clip when weather text matches
- [ ] Add clear dev cache option

---

# Phase 8 — Audio playback and ducking

## Music

- [ ] Add user-supplied MP3 support
- [ ] Start music when first screen begins
- [ ] Keep music continuous through sequence
- [ ] Stop or fade music on end screen

## Voiceover

- [ ] Separate voice audio path from music path
- [ ] Play narration near start of each segment
- [ ] Allow visual screen to remain after narration finishes

## Ducking

- [ ] Use Web Audio API
- [ ] Lower music slightly while speech plays
- [ ] Smooth attack/release automation
- [ ] Keep music still audible under narration

## Initial tuning

- [ ] Music normal gain: ~0.75
- [ ] Ducked gain: ~0.45–0.55
- [ ] Attack: ~120ms
- [ ] Release: ~250ms

---

# Phase 9 — Timeline and orchestration

## Playback engine

- [ ] Build deterministic sequence controller
- [ ] Define segments and durations
- [ ] Trigger footer strip changes within each segment
- [ ] Trigger narration playback early in segment
- [ ] Trigger next asset/audio preload while current segment runs
- [ ] Stop at end of sequence

## Segment behavior

- [ ] If narration finishes early, keep screen visible
- [ ] If narration is late, skip or mute that clip and continue
- [ ] If radar asset is slow, hold static frame or fallback
- [ ] Keep footer messages independent from narration

## Footer timing per main frame

- [ ] Message A for first part of screen
- [ ] Hard cut to Message B mid-screen
- [ ] Small remaining hold before next screen

---

# Phase 10 — Authenticity polish

- [ ] Fine-tune gradients to match era feel
- [ ] Fine-tune text outlines and shadows
- [ ] Fine-tune panel edge treatment
- [ ] Fine-tune icon scale and placement
- [ ] Fine-tune clock/date typography
- [ ] Fine-tune footer strip rhythm
- [ ] Fine-tune scanlines and CRT softness
- [ ] Remove anything that feels too modern
- [ ] Review every screen against reference vibe

---

# Phase 11 — Testing and hardening

## Functional

- [ ] Geolocation allowed
- [ ] Geolocation denied
- [ ] Partial weather data
- [ ] Missing radar
- [ ] Slow TTS response
- [ ] Missing audio permission
- [ ] Once-and-stop completion
- [ ] Timing drift across sequence

## Visual

- [ ] 16:9 desktop
- [ ] Different browser sizes
- [ ] Scaled display on TV/monitor
- [ ] Text overflow on long condition strings
- [ ] 5-column extended readability

## Audio

- [ ] MP3 start reliability after user gesture
- [ ] TTS/music sync
- [ ] Ducking smoothness
- [ ] End-of-sequence stop behavior

---

# MVP milestone order

## Milestone 1 — Static retro prototype

- [ ] Build BroadcastFrame
- [ ] Build Current Conditions screen with fake data
- [ ] Build Extended Forecast screen with fake data
- [ ] Build footer strip with hard cuts
- [ ] Build logo plaque
- [ ] Add real clock/date

## Milestone 2 — Full silent sequence

- [ ] Build all screens with fake data
- [ ] Add screen timing
- [ ] Add transitions
- [ ] Add once-and-stop behavior

## Milestone 3 — Live weather

- [ ] Add geolocation
- [ ] Add live forecast data
- [ ] Add live current conditions normalization
- [ ] Add radar loop asset

## Milestone 4 — Audio

- [ ] Add MP3 playback
- [ ] Add Web Audio routing
- [ ] Add ducking
- [ ] Add mock narration

## Milestone 5 — Piper

- [ ] Add streaming-capable Node TTS proxy
- [ ] Add Amy voice
- [ ] Add segment prefetching
- [ ] Add cache

## Milestone 6 — Polish

- [ ] Tune pacing
- [ ] Tune scripts
- [ ] Tune visuals
- [ ] Tune authenticity details

---

# Recommended starter repo tasks

## First commit

- [ ] scaffold React/Vite app
- [ ] scaffold Node server
- [ ] commit project structure
- [ ] add basic README

## Second commit

- [ ] add BroadcastFrame
- [ ] add logo plaque
- [ ] add Current Conditions mock
- [ ] add footer strip hard cuts

## Third commit

- [ ] add all screen mocks
- [ ] add sequence engine
- [ ] add real local clock/date

## Fourth commit

- [ ] add live weather normalization
- [ ] add radar screen
- [ ] add broader metro labeling

## Fifth commit

- [ ] add music
- [ ] add ducking
- [ ] add TTS proxy integration

---

# Nice-to-have after MVP

- [ ] optional loop mode
- [ ] second extended page when 5 columns are cramped
- [ ] user-selectable home location
- [ ] multiple retro themes
- [ ] configurable footer strip message logic
- [ ] transition sound effects
- [ ] save/share rendered forecast run
