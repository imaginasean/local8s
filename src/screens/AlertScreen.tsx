import { BroadcastFrame } from "@/components/BroadcastFrame";
import { RetroPanel } from "@/components/RetroPanel";
import type { ScreenProps } from "./types";

/**
 * Clean up the messy NWS alert description, removing excessive blank lines and indentations.
 */
function cleanAlertText(text: string): string {
  if (!text) return "";
  return text
    .replace(/\r/g, "")
    .replace(/\n{3,}/g, "\n\n") // Max two newlines
    .replace(/ +/g, " ")        // Collapse multiple spaces
    .trim();
}

export function AlertScreen({
  weather,
  segmentDurationMs,
  segmentKey,
}: ScreenProps) {
  const alert = weather.alerts[0];
  if (!alert) return null;

  const text = cleanAlertText(alert.description);

  return (
    <BroadcastFrame
      title="Local Forecast"
      footerMessageA={alert.event}
      footerMessageB="Stay Tuned to Imgn8sn"
      segmentDurationMs={segmentDurationMs}
      segmentKey={segmentKey}
    >
      <RetroPanel className="screen-alert__panel">
        <div className="screen-alert__headline-box">
          <div className="screen-alert__asterisks">* * * * * * * * * * * * * * * * * * * * * * * * * * * * * *</div>
          <div className="screen-alert__headline">{alert.headline.split(" by ")[0] /* Strip by NWS... for brevity */}</div>
          <div className="screen-alert__asterisks">* * * * * * * * * * * * * * * * * * * * * * * * * * * * * *</div>
        </div>
        <div className="screen-alert__desc-container">
          <div className="screen-alert__desc-scroll" style={{ animationDuration: `${segmentDurationMs}ms` }}>
            {text}
          </div>
        </div>
      </RetroPanel>
    </BroadcastFrame>
  );
}