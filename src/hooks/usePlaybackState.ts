import { useCallback, useState } from "react";
import type { PlaybackPhase, ScreenId } from "@/types/playback";

export type PlaybackState = {
  phase: PlaybackPhase;
  screenIndex: number;
  runId: number;
  screens: ScreenId[];
};

const initial: PlaybackState = {
  phase: "idle",
  screenIndex: 0,
  runId: 0,
  screens: [],
};

export function usePlaybackState() {
  const [state, setState] = useState<PlaybackState>(initial);

  const start = useCallback((screens: ScreenId[]) => {
    setState((s) => ({
      phase: "loading",
      screenIndex: 0,
      runId: s.runId + 1,
      screens,
    }));
  }, []);

  const beginPlaying = useCallback(() => {
    setState((s) => ({ ...s, phase: "playing", screenIndex: 0 }));
  }, []);

  const advanceScreen = useCallback(() => {
    setState((s) => {
      const next = s.screenIndex + 1;
      if (next >= s.screens.length) {
        return { ...s, phase: "ended", screenIndex: s.screens.length - 1 };
      }
      return { ...s, screenIndex: next };
    });
  }, []);

  const reset = useCallback(() => {
    setState(initial);
  }, []);

  const currentScreenId: ScreenId = state.screens[state.screenIndex] ?? "intro";

  return {
    ...state,
    currentScreenId,
    start,
    beginPlaying,
    advanceScreen,
    reset,
  };
}
