import { useQuery } from "@tanstack/react-query";

import { api } from "@/api";

// Shared query keys.
export const notificationKeys = {
  all: ["notifications"] as const,
};

// Fetch the signed-in resident's notifications.
export function useNotifications() {
  return useQuery({
    queryKey: notificationKeys.all,
    queryFn: () => api.notifications.list(),
  });
}
