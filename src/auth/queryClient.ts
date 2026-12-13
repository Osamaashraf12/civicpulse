import { AppState } from "react-native";

import {
  focusManager,
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query";

import {
  QUERY_MAX_RETRIES,
  RETRY_BASE_DELAY_MS,
  RETRY_MAX_DELAY_MS,
  USE_MOCK,
} from "@/config";
import { isApiError } from "@/domain/errors";

type UnauthorizedHandler = () => void;

let unauthorizedHandler: UnauthorizedHandler | null = null;

// Intervals pause while the app is in the background: React Query's focus
// follows the app state.
focusManager.setEventListener((handleFocus) => {
  const subscription = AppState.addEventListener("change", (state) => {
    handleFocus(state === "active");
  });

  return () => {
    subscription.remove();
  };
});

// Sets what happens when a query or mutation fails as unauthorized.
// Returns a function that removes the handler again.
export function setUnauthorizedHandler(
  handler: UnauthorizedHandler
): () => void {
  unauthorizedHandler = handler;

  return () => {
    if (unauthorizedHandler === handler) {
      unauthorizedHandler = null;
    }
  };
}

function handleError(error: unknown): void {
  if (isApiError(error) && error.kind === "unauthorized") {
    unauthorizedHandler?.();
  }
}

// Network and server errors retry up to twice. The other kinds never do.
// The mock never retries, so its Fail switch shows the error at once.
function shouldRetry(failureCount: number, error: unknown): boolean {
  if (USE_MOCK || failureCount >= QUERY_MAX_RETRIES) {
    return false;
  }

  return (
    isApiError(error) &&
    (error.kind === "network" || error.kind === "server")
  );
}

function retryDelay(failureCount: number): number {
  return Math.min(
    RETRY_BASE_DELAY_MS * 2 ** failureCount,
    RETRY_MAX_DELAY_MS
  );
}

// One QueryClient for the entire application.
export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleError }),
  mutationCache: new MutationCache({ onError: handleError }),
  defaultOptions: {
    queries: {
      retry: shouldRetry,
      retryDelay,
    },
    mutations: {
      retry: false,
    },
  },
});
