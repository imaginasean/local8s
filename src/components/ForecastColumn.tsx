import { WeatherIconPanel } from "@/components/WeatherIconPanel";

type Props = {
  dayLabel: string;
  shortForecast: string;
  lowF: number | null;
  highF: number | null;
};

export function ForecastColumn({ dayLabel, shortForecast, lowF, highF }: Props) {
  const low = lowF != null ? String(lowF) : "—";
  const high = highF != null ? String(highF) : "—";

  return (
    <div className="forecast-column">
      <div className="forecast-column__day">{dayLabel}</div>
      <WeatherIconPanel conditionLabel={shortForecast} iconType="extended" />
      <div className="forecast-column__cond">{shortForecast}</div>
      <div className="forecast-column__lohi">
        <div className="forecast-column__lo-row">
          <span className="forecast-column__lo-label">Lo</span>
          <span className="forecast-column__lo-val">{low}</span>
        </div>
        <div className="forecast-column__hi-row">
          <span className="forecast-column__hi-label">Hi</span>
          <span className="forecast-column__hi-val">{high}</span>
        </div>
      </div>
    </div>
  );
}
