import { useFocusEffect } from "expo-router";
import { useCallback, useRef, useState } from "react";

// Refreshes when the person returns to a screen. The first focus is skipped.
export function useRefreshOnFocus(refetch: () => Promise<unknown>): void {
  const isFirstFocus = useRef(true);

  useFocusEffect(
    useCallback(() => {
      if (isFirstFocus.current) {
        isFirstFocus.current = false;
        return;
      }

      void refetch();
    }, [refetch])
  );
}

// A local flag for the pull spinner, so polls and focus refreshes never show it.
export function usePullRefresh(refetch: () => Promise<unknown>) {
  const [isPulling, setIsPulling] = useState(false);

  async function onPull(): Promise<void> {
    setIsPulling(true);

    try {
      await refetch();
    } finally {
      setIsPulling(false);
    }
  }

  return { isPulling, onPull };
}
