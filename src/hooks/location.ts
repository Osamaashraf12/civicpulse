import * as Location from "expo-location";
import { useCallback, useEffect, useState } from "react";
import { AppState } from "react-native";

import type { GeoPoint } from "@/domain/complaint";
import { getFakeLocation } from "@/utils/compound";

const POSITION_TIMEOUT_MS = 12000;
const MAP_LOAD_TIMEOUT_MS = 15000;

export type CurrentPosition =
  | { status: "idle" }
  | { status: "finding" }
  | {
      status: "found";
      point: GeoPoint;
      accuracyMeters: number | null;
    }
  | { status: "unavailable" };

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Timed out"));
    }, ms);

    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

// Asks for foreground permission, then reads the phone position once.
// "unavailable" covers permission denied, location off and a timeout.
export function useCurrentPosition(enabled: boolean): CurrentPosition {
  const [state, setState] = useState<CurrentPosition>(
    enabled ? { status: "finding" } : { status: "idle" }
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;

    async function find(): Promise<void> {
      setState({ status: "finding" });

      // Development only (EXPO_PUBLIC_FAKE_LOCATION): the device is not
      // asked. getFakeLocation() is always null in release builds.
      const fake = getFakeLocation();

      if (fake !== null) {
        setState({ status: "found", point: fake, accuracyMeters: null });
        return;
      }

      try {
        const permission =
          await Location.requestForegroundPermissionsAsync();

        if (!permission.granted) {
          if (!cancelled) {
            setState({ status: "unavailable" });
          }
          return;
        }

        const position = await withTimeout(
          Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          }),
          POSITION_TIMEOUT_MS
        );

        if (cancelled) {
          return;
        }

        setState({
          status: "found",
          point: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          accuracyMeters: position.coords.accuracy,
        });
      } catch {
        if (!cancelled) {
          setState({ status: "unavailable" });
        }
      }
    }

    void find();

    return () => {
      cancelled = true;
    };
  }, [enabled, attempt]);

  // Back from Settings: try again, but only if permission is now granted
  // (no new prompt, so a denial cannot loop).
  useEffect(() => {
    if (!enabled || state.status !== "unavailable") {
      return;
    }

    const subscription = AppState.addEventListener(
      "change",
      (next) => {
        if (next !== "active") {
          return;
        }

        void Location.getForegroundPermissionsAsync().then(
          (permission) => {
            if (permission.granted) {
              setAttempt((count) => count + 1);
            }
          }
        );
      }
    );

    return () => {
      subscription.remove();
    };
  }, [enabled, state.status]);

  return state;
}

export type MapLoadStatus = "loading" | "loaded" | "failed";

// react-native-maps has no error callback. The map counts as failed when
// onMapLoaded has not fired within MAP_LOAD_TIMEOUT_MS.
export function useMapLoad() {
  const [status, setStatus] = useState<MapLoadStatus>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (status !== "loading") {
      return;
    }

    const timer = setTimeout(() => {
      setStatus("failed");
    }, MAP_LOAD_TIMEOUT_MS);

    return () => {
      clearTimeout(timer);
    };
  }, [status, attempt]);

  const onLoaded = useCallback(() => {
    setStatus("loaded");
  }, []);

  const retry = useCallback(() => {
    setAttempt((count) => count + 1);
    setStatus("loading");
  }, []);

  return { status, attempt, onLoaded, retry };
}
