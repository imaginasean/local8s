import { BroadcastFrame } from "@/components/BroadcastFrame";
import { RetroPanel } from "@/components/RetroPanel";
import { audioManager } from "@/lib/audioManager";
import type { ScreenProps } from "@/screens/types";

export function EndScreen({ segmentDurationMs, segmentKey }: ScreenProps) {
  const trackInfo = audioManager.getCurrentTrack();

  return (
    <BroadcastFrame
      title="Local Forecast"
      footerMessageA="END OF FORECAST"
      footerMessageB="IMGN8SN"
      segmentDurationMs={segmentDurationMs}
      segmentKey={segmentKey}
    >
      <RetroPanel className="screen-end__panel">
        <div className="screen-end">
          <p className="screen-end__thanks">Thank you for watching</p>

          {trackInfo && (
            <div className="screen-end__music-box">
              <h3 className="screen-end__music-heading">Local Forecast Music</h3>
              <div className="screen-end__music-info">
                <span className="screen-end__music-label">Title:</span>
                <span className="screen-end__music-value">{trackInfo.title}</span>
              </div>
              <div className="screen-end__music-info">
                <span className="screen-end__music-label">Artist:</span>
                <span className="screen-end__music-value">{trackInfo.artist}</span>
              </div>
            </div>
          )}
        </div>
      </RetroPanel>
    </BroadcastFrame>
  );
}
