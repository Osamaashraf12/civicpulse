import {
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query";

import { isApiError } from "@/domain/errors";

type UnauthorizedHandler = () => void;

let unauthorizedHandler: UnauthorizedHandler | null = null;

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

// One QueryClient for the entire application.
export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleError }),
  mutationCache: new MutationCache({ onError: handleError }),
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});
