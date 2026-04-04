import type { ComponentType } from "react";
import type { ScreenId } from "@/types/playback";
import type { ScreenProps } from "@/screens/types";
import { CurrentConditionsScreen } from "@/screens/CurrentConditionsScreen";
import { EndScreen } from "@/screens/EndScreen";
import { ExtendedForecastScreen } from "@/screens/ExtendedForecastScreen";
import { ForecastPeriodScreen } from "@/screens/ForecastPeriodScreen";
import { IntroScreen } from "@/screens/IntroScreen";
import { RadarScreen } from "@/screens/RadarScreen";
import { AlertScreen } from "@/screens/AlertScreen";
import { RegionalScreen } from "@/screens/RegionalScreen";

export type { ScreenProps };

export const screenRegistry: Record<ScreenId, ComponentType<ScreenProps>> = {
  intro: IntroScreen,
  alert: AlertScreen,
  current: CurrentConditionsScreen,
  regional: RegionalScreen,
  radar: RadarScreen,
  forecast1: ForecastPeriodScreen,
  forecast2: ForecastPeriodScreen,
  forecast3: ForecastPeriodScreen,
  extended: ExtendedForecastScreen,
  end: EndScreen,
};

export function renderScreen(props: ScreenProps) {
  const Cmp = screenRegistry[props.screenId];
  return <Cmp {...props} />;
}
