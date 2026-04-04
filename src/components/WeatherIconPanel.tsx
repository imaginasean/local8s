import { getIconUrl } from "@/lib/iconMap";

type Props = {
  /** Short condition for accessible / dev context */
  conditionLabel: string;
  iconType: "current" | "extended";
};

export function WeatherIconPanel({ conditionLabel, iconType }: Props) {
  const iconUrl = getIconUrl(conditionLabel, iconType);

  return (
    <div className="weather-icon-panel" title={conditionLabel} aria-hidden>
      {iconUrl ? (
        <img src={iconUrl} alt={conditionLabel} className="weather-icon-panel__img" />
      ) : (
        <div className="weather-icon-panel__glyph" />
      )}
    </div>
  );
}
