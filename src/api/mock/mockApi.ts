import type { Complaint, ComplaintStatus } from "@/domain/complaint";

import type { CivicPulseApi } from "@/api/contract";
import {
  REOPEN_REASON_REQUIRED_MESSAGE,
  REPLY_REQUIRED_MESSAGE,
} from "@/domain/actionSchemas";
import { ApiError } from "@/domain/errors";
import { DESCRIPTION_REQUIRED_MESSAGE } from "@/domain/newComplaintSchema";

import { mockAuth } from "@/api/mock/mockAuth";
import {
  nextComplaintId,
  nowIso,
  startRequest,
  type Account,
} from "@/api/mock/mockStore";
import { mockSettings } from "@/api/mock/settings";

// A new complaint starts as Submitted (FR-R-02).
const INITIAL_STATUS: ComplaintStatus = "submitted";

// Looks only in the resident's own complaints (NFR-02).
function findComplaint(account: Account, id: string): Complaint {
  const complaint = account.complaints.find((item) => item.id === id);

  if (!complaint) {
    throw new ApiError(
      "not_found",
      "We couldn't find that complaint. Go back to your complaints list and try again."
    );
  }

  return complaint;
}

// Each resident action is only allowed from one status.
function requireStatus(
  complaint: Complaint,
  status: ComplaintStatus
): void {
  if (complaint.status !== status) {
    throw new ApiError(
      "validation",
      "This complaint has changed. Go back and open it again."
    );
  }
}

// A copy without the texts that belonged to the previous status.
function withoutStatusDetails(complaint: Complaint): Complaint {
  const copy = { ...complaint };

  delete copy.statusReason;
  delete copy.infoRequest;

  return copy;
}

// Puts the new object in the list and returns a copy of it.
function saveComplaint(account: Account, updated: Complaint): Complaint {
  account.complaints = account.complaints.map((item) =>
    item.id === updated.id ? updated : item
  );

  return { ...updated };
}

// Mock implementation of the CivicPulse API.
export const mockApi: CivicPulseApi = {
  auth: mockAuth,

  complaints: {
    async list() {
      const account = await startRequest();

      if (mockSettings.emptyList) {
        return [];
      }

      return account.complaints.map((item) => ({ ...item }));
    },

    async get(id) {
      const account = await startRequest();

      return { ...findComplaint(account, id) };
    },

    async create(input) {
      const account = await startRequest();

      const description = input.description.trim();

      if (description.length === 0) {
        throw new ApiError(
          "validation",
          DESCRIPTION_REQUIRED_MESSAGE,
          { description: DESCRIPTION_REQUIRED_MESSAGE }
        );
      }

      const timestamp = nowIso();

      const complaint: Complaint = {
        id: nextComplaintId(),
        description,
        status: INITIAL_STATUS,
        photos: [...input.photoUris],
        location: {
          latitude: input.location.latitude,
          longitude: input.location.longitude,
        },
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      // The list is newest first, so the new complaint goes to the front.
      account.complaints = [complaint, ...account.complaints];

      return { ...complaint };
    },

    async sendInfo(id, input) {
      const account = await startRequest();

      const reply = input.reply.trim();

      if (reply.length === 0) {
        throw new ApiError("validation", REPLY_REQUIRED_MESSAGE, {
          reply: REPLY_REQUIRED_MESSAGE,
        });
      }

      const current = findComplaint(account, id);
      requireStatus(current, "need_more_information");

      const timestamp = nowIso();

      const updated: Complaint = {
        ...current,
        status: "under_review",
        photos: [...current.photos, ...input.photoUris],
        updatedAt: timestamp,
      };

      if (current.infoRequest !== undefined) {
        updated.infoRequest = {
          ...current.infoRequest,
          reply,
          repliedAt: timestamp,
        };
      }

      return saveComplaint(account, updated);
    },

    async confirmSolved(id) {
      const account = await startRequest();

      const current = findComplaint(account, id);
      requireStatus(current, "resolved");

      return saveComplaint(account, {
        ...withoutStatusDetails(current),
        status: "closed",
        updatedAt: nowIso(),
      });
    },

    // The reason is checked but not stored: Complaint has no field for it.
    async reopen(id, reason) {
      const account = await startRequest();

      if (reason.trim().length === 0) {
        throw new ApiError(
          "validation",
          REOPEN_REASON_REQUIRED_MESSAGE,
          { reason: REOPEN_REASON_REQUIRED_MESSAGE }
        );
      }

      const current = findComplaint(account, id);
      requireStatus(current, "resolved");

      return saveComplaint(account, {
        ...withoutStatusDetails(current),
        status: "reopened",
        updatedAt: nowIso(),
      });
    },
  },

  notifications: {
    async list() {
      const account = await startRequest();

      if (mockSettings.emptyList) {
        return [];
      }

      return account.notifications.map((item) => ({ ...item }));
    },

    // No screen shows an unread state, so there is nothing to change.
    async markRead() {},
  },
};
