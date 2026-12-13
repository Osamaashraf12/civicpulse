import type { CivicPulseApi } from "@/api/contract";

import { httpAuth } from "@/api/http/httpAuth";
import { httpComplaints } from "@/api/http/httpComplaints";
import { hydrateComplaints } from "@/api/http/hydrate";
import { notificationsFromComplaints } from "@/api/http/mappers";

const httpNotifications: CivicPulseApi["notifications"] = {
  // The backend has no notifications. They come from the same hydrated list.
  async list() {
    return notificationsFromComplaints(await hydrateComplaints());
  },

  // No screen shows an unread state, so there is nothing to change.
  async markRead() {},
};

// HTTP implementation of the CivicPulse API (the real backend).
export const httpApi: CivicPulseApi = {
  auth: httpAuth,
  complaints: httpComplaints,
  notifications: httpNotifications,
};
