import type { ScreenId } from "@/types/playback";
import type { NormalizedWeather } from "@/types/weather";

export type ScreenProps = {
  screenId: ScreenId;
  segmentDurationMs: number;
  segmentKey: string | number;
  weather: NormalizedWeather;
};
