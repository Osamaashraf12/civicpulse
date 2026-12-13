import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { api } from "@/api";
import {
  LIST_REFRESH_INTERVAL_MS,
  POLL_INTERVAL_MS,
  POLLING_STATUSES,
} from "@/config";
import type {
  Complaint,
  NewComplaintInput,
  SendInfoInput,
} from "@/domain/complaint";

// Shared query keys.
export const complaintKeys = {
  all: ["complaints"] as const,

  detail: (id: string) => ["complaints", id] as const,
};

// Check whether a complaint is still being processed.
function isBeingChecked(complaint: Complaint): boolean {
  return POLLING_STATUSES.includes(complaint.status);
}

// Fetch the complaints list. It polls while something is being checked.
// Otherwise it refreshes on a slow interval in real mode only.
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

      return LIST_REFRESH_INTERVAL_MS;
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

// Shows the changed complaint at once, then reloads the list and details.
function useStoreComplaint() {
  const queryClient = useQueryClient();

  return (complaint: Complaint) => {
    queryClient.setQueryData(
      complaintKeys.detail(complaint.id),
      complaint
    );

    // The "all" key is also the prefix of every detail key.
    void queryClient.invalidateQueries({
      queryKey: complaintKeys.all,
    });
  };
}

// Answer the admin's question.
export function useSendInfo() {
  const storeComplaint = useStoreComplaint();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: SendInfoInput }) =>
      api.complaints.sendInfo(id, input),
    onSuccess: storeComplaint,
  });
}

// Confirm that a resolved problem is fixed.
export function useConfirmSolved() {
  const storeComplaint = useStoreComplaint();

  return useMutation({
    mutationFn: (id: string) => api.complaints.confirmSolved(id),
    onSuccess: storeComplaint,
  });
}

// Ask to reopen a resolved complaint.
export function useReopen() {
  const storeComplaint = useStoreComplaint();

  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      api.complaints.reopen(id, reason),
    onSuccess: storeComplaint,
  });
}
