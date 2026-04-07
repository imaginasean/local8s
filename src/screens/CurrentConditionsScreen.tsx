import { BroadcastFrame } from "@/components/BroadcastFrame";
import { MetricList } from "@/components/MetricList";
import { RetroPanel } from "@/components/RetroPanel";
import { WeatherIconPanel } from "@/components/WeatherIconPanel";
import { buildCurrentMetricRows, formatWindLine } from "@/lib/buildCurrentMetricRows";
import type { ScreenProps } from "@/screens/types";

export function CurrentConditionsScreen({
  segmentDurationMs,
  segmentKey,
  weather,
}: ScreenProps) {
  const c = weather.current;
  const tempDisplay = c.tempF != null ? `${c.tempF}` : "—";

  const metrics = buildCurrentMetricRows(c);
  const wind = formatWindLine(c);
  const footerB =
    c.humidityPct != null ? `Humidity ${c.humidityPct}% · ${wind}` : wind;

  return (
    <BroadcastFrame
      title="Current Conditions"
      footerMessageA={c.conditionShort.toUpperCase()}
      footerMessageB={footerB.toUpperCase()}
      segmentDurationMs={segmentDurationMs}
      segmentKey={segmentKey}
    >
      <RetroPanel className="screen-current__panel">
        <div className="screen-current__grid">
          <div className="screen-current__left">
            <div className="screen-current__temp-block">
              <span className="screen-current__temp-num">{tempDisplay}</span>
              {c.tempF != null && <span className="screen-current__deg">°</span>}
            </div>
            <div className="screen-current__condition">{c.conditionShort}</div>
            <div className="screen-current__icon-wrap">
              <WeatherIconPanel
                conditionLabel={c.conditionShort}
                iconType="current"
                isDaytime={c.isDaytime}
              />
            </div>
            <div className="screen-current__wind">{wind}</div>
          </div>
          <div className="screen-current__right">
            <div className="screen-current__metro">{c.metroLabel}</div>
            <div className="screen-current__metrics">
              <MetricList rows={metrics} />
            </div>
          </div>
        </div>
      </RetroPanel>
    </BroadcastFrame>
  );
}
