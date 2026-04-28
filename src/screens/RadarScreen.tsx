import { useState } from "react";
import { BroadcastFrame } from "@/components/BroadcastFrame";
import { RetroPanel } from "@/components/RetroPanel";
import { RADAR_LOOP_FALLBACK_GIF } from "@/lib/radar";
import type { ScreenProps } from "@/screens/types";

export function RadarScreen({
  segmentDurationMs,
  segmentKey,
  weather,
}: ScreenProps) {
  const src = weather.radarLoopUrl ?? RADAR_LOOP_FALLBACK_GIF;
  const footerLabel = weather.radarLabel?.trim() || "REGIONAL";
  const [failed, setFailed] = useState(false);

  return (
    <BroadcastFrame
      title="Regional Radar"
      footerMessageA="REGIONAL RADAR"
      footerMessageB={footerLabel}
      segmentDurationMs={segmentDurationMs}
      segmentKey={segmentKey}
    >
      <RetroPanel className="screen-radar__panel">
        <div className="screen-radar__frame">
          {!failed ? (
            <img
              className="screen-radar__img"
              src={src}
              alt="Regional radar loop"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="screen-radar__fallback" aria-hidden />
          )}
        </div>
      </RetroPanel>
    </BroadcastFrame>
  );
}
