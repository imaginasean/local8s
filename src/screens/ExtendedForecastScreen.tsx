import { BroadcastFrame } from "@/components/BroadcastFrame";
import { ForecastColumn } from "@/components/ForecastColumn";
import type { ScreenProps } from "@/screens/types";

export function ExtendedForecastScreen({
  segmentDurationMs,
  segmentKey,
  weather,
}: ScreenProps) {
  return (
    <BroadcastFrame
      title="Extended Forecast"
      footerMessageA="EXTENDED FORECAST"
      footerMessageB="WARMER BY FRIDAY"
      segmentDurationMs={segmentDurationMs}
      segmentKey={segmentKey}
    >
      <div className="screen-extended">
        <div className="screen-extended__columns">
          {weather.extended.map((d) => (
            <ForecastColumn
              key={d.label}
              dayLabel={d.label}
              shortForecast={d.shortForecast}
              lowF={d.lowF}
              highF={d.highF}
            />
          ))}
        </div>
      </div>
    </BroadcastFrame>
  );
}
