import { BroadcastFrame } from "@/components/BroadcastFrame";
import { RetroPanel } from "@/components/RetroPanel";
import type { ScreenProps } from "@/screens/types";

export function IntroScreen({
  segmentDurationMs,
  segmentKey,
}: ScreenProps) {
  return (
    <BroadcastFrame
      title="Your Local Forecast"
      footerMessageA="YOUR LOCAL FORECAST"
      footerMessageB="CENTRAL OHIO AREA"
      segmentDurationMs={segmentDurationMs}
      segmentKey={segmentKey}
    >
      <RetroPanel className="screen-intro-panel">
        <div className="screen-intro">
          <p className="screen-intro__line">Regional conditions and forecast</p>
          <p className="screen-intro__sub">Imgn8sn presentation</p>
        </div>
      </RetroPanel>
    </BroadcastFrame>
  );
}
