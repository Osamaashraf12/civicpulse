import { useQuery } from "@tanstack/react-query";

import { api } from "@/api";
import { LIST_REFRESH_INTERVAL_MS } from "@/config";

// Shared query keys.
export const notificationKeys = {
  all: ["notifications"] as const,
};

// Fetch the signed-in resident's notifications. In real mode they refresh
// on a slow interval, because there is no push.
export function useNotifications() {
  return useQuery({
    queryKey: notificationKeys.all,
    queryFn: () => api.notifications.list(),
    refetchInterval: LIST_REFRESH_INTERVAL_MS,
  });
}
