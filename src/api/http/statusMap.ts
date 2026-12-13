import type { ComplaintStatus } from "@/domain/complaint";

// The only file that knows the backend's status strings.

const BACKEND_TO_DOMAIN = new Map<string, ComplaintStatus>([
  ["pending", "under_review"],
  ["fake", "blocked"],
  ["under_resolution", "under_resolution"],
  ["resolved", "resolved"],
  ["rejected", "rejected"],
]);

const FALLBACK_STATUS: ComplaintStatus = "under_review";

// Statuses that produce a derived notification, with their backend string
// (used in the notification id).
const NOTIFIABLE = new Map<ComplaintStatus, string>([
  ["under_resolution", "under_resolution"],
  ["resolved", "resolved"],
  ["rejected", "rejected"],
]);

const warned = new Set<string>();

export function mapBackendStatus(status: string): ComplaintStatus {
  const mapped = BACKEND_TO_DOMAIN.get(status);

  if (mapped !== undefined) {
    return mapped;
  }

  if (__DEV__ && !warned.has(status)) {
    warned.add(status);
    console.warn(
      `Unknown complaint status from the backend: "${status}". Shown as under review.`
    );
  }

  return FALLBACK_STATUS;
}

export function notifiableBackendStatus(
  status: ComplaintStatus
): string | undefined {
  return NOTIFIABLE.get(status);
}
