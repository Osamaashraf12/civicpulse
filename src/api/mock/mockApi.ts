import type { Complaint } from "@/domain/complaint";
import type { Notification } from "@/domain/notification";

import type { CivicPulseApi } from "@/api/contract";
import { ApiError } from "@/domain/errors";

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

    create: async () => {
      throw new ApiError(
        "unknown",
        "complaints.create is not implemented"
      );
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