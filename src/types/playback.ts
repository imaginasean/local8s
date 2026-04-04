export type PlaybackPhase = "idle" | "loading" | "playing" | "ended";

export type ScreenId =
  | "intro"
  | "alert"
  | "current"
  | "regional"
  | "radar"
  | "forecast1"
  | "forecast2"
  | "forecast3"
  | "extended"
  | "end";

export const SEGMENT_DURATIONS_MS: Record<ScreenId, number> = {
  intro: 4_000,
  alert: 10_000, // Will be overridden dynamically in App.tsx based on text length
  current: 10_000,
  regional: 10_000,
  radar: 10_000,
  forecast1: 10_000,
  forecast2: 10_000,
  forecast3: 10_000,
  extended: 12_000,
  end: 4_000,
};
