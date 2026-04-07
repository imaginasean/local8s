import { getIconUrl } from "@/lib/iconMap";

type Props = {
  /** Short condition for accessible / dev context */
  conditionLabel: string;
  iconType: "current" | "extended";
  /** Current conditions only: selects day vs night sky icons when combined with iconType "current". */
  isDaytime?: boolean;
};

export function WeatherIconPanel({ conditionLabel, iconType, isDaytime }: Props) {
  const iconUrl = getIconUrl(
    conditionLabel,
    iconType,
    iconType === "current" ? { isDaytime } : undefined,
  );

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
