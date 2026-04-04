import { BroadcastFrame } from "@/components/BroadcastFrame";
import { RetroPanel } from "@/components/RetroPanel";
import type { ScreenProps } from "./types";

export function RegionalScreen({
  weather,
  segmentDurationMs,
  segmentKey,
}: ScreenProps) {
  return (
    <BroadcastFrame
      title="Latest Observations"
      footerMessageA={`HUMIDITY: ${weather.current.humidityPct}% DEWPOINT: ${weather.current.dewpointF}°F`}
      footerMessageB={`PRESSURE: ${weather.current.pressureInHg} IN`}
      segmentDurationMs={segmentDurationMs}
      segmentKey={segmentKey}
    >
      <RetroPanel className="screen-regional__panel">
        <div className="screen-regional__header">
          <div className="screen-regional__col-city">CITY</div>
          <div className="screen-regional__col-temp">°F WEATHER</div>
          <div className="screen-regional__col-wind">WIND</div>
        </div>
        
        <div className="screen-regional__list">
          {weather.regional.map((r, i) => (
            <div key={i} className="screen-regional__row">
              <div className="screen-regional__col-city">{r.stationName}</div>
              <div className="screen-regional__col-temp">
                {r.tempF ?? "--"} {r.conditionShort?.toUpperCase() || "FAIR"}
              </div>
              <div className="screen-regional__col-wind">
                {r.wind.speedMph === 0 
                  ? "CALM" 
                  : r.wind.speedMph == null 
                    ? "N/A" 
                    : `${r.wind.direction || "VAR"} ${r.wind.speedMph}`
                }
              </div>
            </div>
          ))}
        </div>
      </RetroPanel>
    </BroadcastFrame>
  );
}