import { BroadcastFrame } from "@/components/BroadcastFrame";
import { RetroPanel } from "@/components/RetroPanel";
import type { ScreenId } from "@/types/playback";
import type { ScreenProps } from "@/screens/types";

function periodIndexForScreen(id: ScreenId): number {
  if (id === "forecast1") return 0;
  if (id === "forecast2") return 1;
  return 2;
}

export function ForecastPeriodScreen({ screenId, segmentDurationMs, segmentKey, weather }: ScreenProps) {
  const idx = periodIndexForScreen(screenId);
  const p = weather.periods[idx];
  const name = p?.name ?? "Forecast";
  const text = p?.detailedForecast ?? p?.shortForecast ?? "—";

  const high = p?.tempHighF;
  const low = p?.tempLowF;
  const hiLo =
    high != null
      ? `High ${high}`
      : low != null
        ? `Low ${low}`
        : "";

  const precip =
    p?.precipChancePct != null && p.precipChancePct >= 20
      ? `${p.precipChancePct}% precip`
      : "";

  const footerA = `${name.toUpperCase()}: ${p?.shortForecast.toUpperCase() ?? ""}`.slice(0, 42);
  const footerB = [hiLo.toUpperCase(), precip.toUpperCase()].filter(Boolean).join(" · ") || "—";

  // Add the period name prefix to the text block if it's not already there
  const displayText = text.toUpperCase().startsWith(name.toUpperCase()) 
    ? text 
    : `${name}... ${text}`;

  return (
    <BroadcastFrame
      title="Local Forecast"
      footerMessageA={footerA}
      footerMessageB={footerB}
      segmentDurationMs={segmentDurationMs}
      segmentKey={segmentKey}
    >
      <RetroPanel className="screen-forecast-period__panel">
        <div className="screen-forecast-period__text-block">
          {displayText.toUpperCase()}
        </div>
      </RetroPanel>
    </BroadcastFrame>
  );
}
