import type { Complaint, ComplaintStatus } from "@/domain/complaint";
import type { Notification } from "@/domain/notification";
import { statusConfig } from "@/domain/statusConfig";

import {
  accounts,
  nextNotificationId,
  nowIso,
  type Account,
} from "@/api/mock/mockStore";
import { POLLING_STATUSES } from "@/config";

// Mock-only functions for the dev panel. They are not part of the contract.

export type DevComplaint = {
  id: string;
  description: string;
  ownerName: string;
  status: ComplaintStatus;
};

// A status that does not poll.
export const STOP_POLLING_STATUS: ComplaintStatus = "under_review";

const DEMO_REASONS: Partial<Record<ComplaintStatus, string>> = {
  blocked: "Demo: the text looks like spam.",
  rejected: "Demo: this is outside the compound's responsibility.",
};

const DEMO_QUESTION = "Demo: please send a clearer photo of the problem.";

// A copy without the texts that belong to the previous status.
function withoutStatusDetails(complaint: Complaint): Complaint {
  const copy = { ...complaint };

  delete copy.statusReason;
  delete copy.infoRequest;

  return copy;
}

function notificationMessage(complaint: Complaint): string {
  if (complaint.infoRequest !== undefined) {
    return complaint.infoRequest.message;
  }

  const base = statusConfig[complaint.status].message;

  return complaint.statusReason !== undefined
    ? `${base} ${complaint.statusReason}`
    : base;
}

function buildNotification(
  complaint: Complaint,
  timestamp: string
): Notification {
  const config = statusConfig[complaint.status];

  return {
    id: nextNotificationId(),
    complaintId: complaint.id,
    title: config.title ?? config.label,
    message: notificationMessage(complaint),
    status: complaint.status,
    isRead: false,
    sentAt: timestamp,
  };
}

// Replaces the complaint (nested objects included) and adds a notification
// for its owner, newest first.
function applyStatus(
  account: Account,
  current: Complaint,
  status: ComplaintStatus
): void {
  const timestamp = nowIso();
  const updated = withoutStatusDetails(current);

  updated.status = status;
  updated.updatedAt = timestamp;

  const reason = DEMO_REASONS[status];

  if (reason !== undefined) {
    updated.statusReason = reason;
  }

  if (status === "need_more_information") {
    updated.infoRequest = {
      id: `r-${current.id}`,
      message: DEMO_QUESTION,
      requestedAt: timestamp,
    };
  }

  account.complaints = account.complaints.map((item) =>
    item.id === updated.id ? updated : item
  );

  account.notifications = [
    buildNotification(updated, timestamp),
    ...account.notifications,
  ];
}

// Every complaint of every account.
export function listDevComplaints(): DevComplaint[] {
  return accounts.flatMap((account) =>
    account.complaints.map((item) => ({
      id: item.id,
      description: item.description,
      ownerName: account.user.name,
      status: item.status,
    }))
  );
}

export function setComplaintStatus(
  id: string,
  status: ComplaintStatus
): boolean {
  for (const account of accounts) {
    const current = account.complaints.find((item) => item.id === id);

    if (current !== undefined) {
      applyStatus(account, current, status);

      return true;
    }
  }

  return false;
}

// Moves every complaint that is being checked to a status that does not
// poll. Returns how many were moved.
export function stopChecking(): number {
  let moved = 0;

  for (const account of accounts) {
    const checked = account.complaints.filter((item) =>
      POLLING_STATUSES.includes(item.status)
    );

    for (const item of checked) {
      applyStatus(account, item, STOP_POLLING_STATUS);
      moved += 1;
    }
  }

  return moved;
}
