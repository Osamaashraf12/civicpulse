import { useQuery } from "@tanstack/react-query";

import { api } from "@/api";
import type { ComplaintStatus } from "@/domain/complaint";

// Shared query keys.
export const complaintKeys = {
  all: ["complaints"] as const,

  detail: (id: string) => ["complaints", id] as const,
};

const POLL_INTERVAL_MS = 3000;

// Only these statuses need automatic polling.
const POLLING_STATUSES: ComplaintStatus[] = [
  "submitted",
  "ai_processing",
];

// Fetch the complaint list.
export function useComplaints() {
  return useQuery({
    queryKey: complaintKeys.all,
    queryFn: () => api.complaints.list(),
  });
}

// Fetch one complaint.
export function useComplaint(id: string) {
  return useQuery({
    queryKey: complaintKeys.detail(id),
    queryFn: () => api.complaints.get(id),

    refetchInterval: (query) => {
      const complaint = query.state.data;

      if (
        complaint !== undefined &&
        POLLING_STATUSES.includes(complaint.status)
      ) {
        return POLL_INTERVAL_MS;
      }

      return false;
    },
  });
}