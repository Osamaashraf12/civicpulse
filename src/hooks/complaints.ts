import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { api } from "@/api";
import type {
  Complaint,
  ComplaintStatus,
  NewComplaintInput,
} from "@/domain/complaint";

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

// Check whether a complaint is still being processed.
function isBeingChecked(complaint: Complaint): boolean {
  return POLLING_STATUSES.includes(complaint.status);
}

// Fetch the complaints list.
export function useComplaints() {
  return useQuery({
    queryKey: complaintKeys.all,
    queryFn: () => api.complaints.list(),

    refetchInterval: (query) => {
      const complaints = query.state.data;

      if (
        complaints !== undefined &&
        complaints.some(isBeingChecked)
      ) {
        return POLL_INTERVAL_MS;
      }

      return false;
    },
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
        isBeingChecked(complaint)
      ) {
        return POLL_INTERVAL_MS;
      }

      return false;
    },
  });
}

// Send a new complaint.
export function useCreateComplaint() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: NewComplaintInput) =>
      api.complaints.create(input),

    onSuccess: (complaint) => {
      // The details screen can show the new complaint right away.
      queryClient.setQueryData(
        complaintKeys.detail(complaint.id),
        complaint
      );

      // Refresh the list in the background.
      void queryClient.invalidateQueries({
        queryKey: complaintKeys.all,
      });
    },
  });
}