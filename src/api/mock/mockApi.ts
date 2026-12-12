import type { Complaint, ComplaintStatus } from "@/domain/complaint";
import type { Notification } from "@/domain/notification";

import type { CivicPulseApi } from "@/api/contract";
import { ApiError } from "@/domain/errors";
import { DESCRIPTION_REQUIRED_MESSAGE } from "@/domain/newComplaintSchema";

import {
  seedComplaints,
  seedNotifications,
} from "@/api/mock/seed";

import { mockSettings } from "@/api/mock/settings";

// Independent in-memory copies of the seed data.
let complaints: Complaint[] = seedComplaints.map(
  (item) => ({ ...item })
);

let notifications: Notification[] = seedNotifications.map(
  (item) => ({ ...item })
);

// A new complaint starts as Submitted (FR-R-02).
const INITIAL_STATUS: ComplaintStatus = "submitted";

const ID_PREFIX = "c-";
const TIMESTAMP_OFFSET_HOURS = 2;
const MS_PER_HOUR = 60 * 60 * 1000;

// Seed style: "c-07", one above the highest id in the list.
function nextComplaintId(): string {
  const highest = complaints.reduce((max, item) => {
    const value = Number(item.id.slice(ID_PREFIX.length));

    return Number.isNaN(value) ? max : Math.max(max, value);
  }, 0);

  return `${ID_PREFIX}${String(highest + 1).padStart(2, "0")}`;
}

// Seed style: "2026-12-05T08:15:00+02:00".
function nowIso(): string {
  const shifted = new Date(
    Date.now() + TIMESTAMP_OFFSET_HOURS * MS_PER_HOUR
  );

  return `${shifted.toISOString().slice(0, 19)}+02:00`;
}

// Simulate a network request.
async function simulateNetwork(): Promise<void> {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, mockSettings.delayMs);
  });

  if (mockSettings.shouldFail) {
    throw new ApiError(
      "network",
      "Can't reach the server. Check your connection and try again."
    );
  }
}

// Mock implementation of the CivicPulse API.
export const mockApi: CivicPulseApi = {
  auth: {
    register: async () => {
      throw new ApiError(
        "unknown",
        "auth.register is not implemented"
      );
    },

    login: async () => {
      throw new ApiError(
        "unknown",
        "auth.login is not implemented"
      );
    },

    logout: async () => {
      throw new ApiError(
        "unknown",
        "auth.logout is not implemented"
      );
    },
  },

  complaints: {
    async list() {
      await simulateNetwork();

      if (mockSettings.emptyList) {
        return [];
      }

      return complaints.map((item) => ({ ...item }));
    },

    async get(id) {
      await simulateNetwork();

      const complaint = complaints.find(
        (item) => item.id === id
      );

      if (!complaint) {
        throw new ApiError(
          "not_found",
          "We couldn't find that complaint. Go back to your complaints list and try again."
        );
      }

      return { ...complaint };
    },

    async create(input) {
      await simulateNetwork();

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
      complaints = [complaint, ...complaints];

      return { ...complaint };
    },

    sendInfo: async () => {
      throw new ApiError(
        "unknown",
        "complaints.sendInfo is not implemented"
      );
    },

    confirmSolved: async () => {
      throw new ApiError(
        "unknown",
        "complaints.confirmSolved is not implemented"
      );
    },

    reopen: async () => {
      throw new ApiError(
        "unknown",
        "complaints.reopen is not implemented"
      );
    },
  },

  notifications: {
    list: async () => {
      throw new ApiError(
        "unknown",
        "notifications.list is not implemented"
      );
    },

    markRead: async () => {
      throw new ApiError(
        "unknown",
        "notifications.markRead is not implemented"
      );
    },
  },
};