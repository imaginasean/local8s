import { useState, useCallback } from "react";
import type { NormalizedWeather } from "@/types/weather";
import { MOCK_WEATHER } from "@/lib/fixtures/mockWeather";

type WeatherState = {
  data: NormalizedWeather | null;
  error: string | null;
  isLoading: boolean;
};

// Default fallback to Columbus, OH if geolocation fails
const FALLBACK_LAT = 39.9612;
const FALLBACK_LON = -82.9988;

export function useWeather() {
  const [state, setState] = useState<WeatherState>({
    data: null,
    error: null,
    isLoading: false,
  });

  const fetchWeather = useCallback(async (lat: number, lon: number) => {
    try {
      const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setState({ data, error: null, isLoading: false });
      return data;
    } catch (err) {
      console.warn("Failed to fetch live weather, falling back to mock data", err);
      // Fallback to mock data on failure to keep the app working
      setState({ data: MOCK_WEATHER, error: String(err), isLoading: false });
      return MOCK_WEATHER;
    }
  }, []);

  const loadWeatherAndStart = useCallback((onReady: (data: NormalizedWeather) => void) => {
    setState(s => ({ ...s, isLoading: true, error: null }));
    
    // Allow URL overrides for testing (e.g. ?lat=40.7128&lon=-74.0060)
    const params = new URLSearchParams(window.location.search);
    const overrideLat = params.get("lat");
    const overrideLon = params.get("lon");

    if (overrideLat && overrideLon) {
      console.log(`Using manual override coordinates: ${overrideLat}, ${overrideLon}`);
      fetchWeather(parseFloat(overrideLat), parseFloat(overrideLon)).then(onReady);
      return;
    }

    if (!navigator.geolocation) {
      console.warn("Geolocation not supported, using fallback location");
      fetchWeather(FALLBACK_LAT, FALLBACK_LON).then(onReady);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeather(pos.coords.latitude, pos.coords.longitude).then(onReady);
      },
      (err) => {
        console.warn("Geolocation denied or failed, using fallback location", err);
        fetchWeather(FALLBACK_LAT, FALLBACK_LON).then(onReady);
      },
      { timeout: 5000, maximumAge: 300000 }
    );
  }, [fetchWeather]);

  return {
    ...state,
    loadWeatherAndStart
  };
}
