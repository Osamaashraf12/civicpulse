import { tokenStorage } from "@/auth/tokenStorage";
import type { Complaint } from "@/domain/complaint";
import { ApiError } from "@/domain/errors";
import type { Notification } from "@/domain/notification";
import type { Session, SessionUser } from "@/domain/session";

import {
  seedComplaints,
  seedNotifications,
  seedPassword,
  seedUser,
} from "@/api/mock/seed";
import { mockSettings } from "@/api/mock/settings";

export type Account = {
  user: SessionUser;
  password: string;
  complaints: Complaint[];
  notifications: Notification[];
};

const TOKEN_PREFIX = "mock-token-";
const USER_ID_PREFIX = "u-";
const COMPLAINT_ID_PREFIX = "c-";
const NOTIFICATION_ID_PREFIX = "n-";
const TIMESTAMP_OFFSET_HOURS = 2;
const MS_PER_HOUR = 60 * 60 * 1000;
const SESSION_ENDED_MESSAGE = "Your session ended. Please log in again.";

// In memory only: registered accounts are gone after an app reload.
export const accounts: Account[] = [
  {
    user: seedUser,
    password: seedPassword,
    complaints: seedComplaints.map((item) => ({ ...item })),
    notifications: seedNotifications.map((item) => ({ ...item })),
  },
];

// Seed style: "c-07", one above the highest id in use.
function nextId(prefix: string, ids: string[]): string {
  const highest = ids.reduce((max, id) => {
    const value = Number(id.slice(prefix.length));

    return Number.isNaN(value) ? max : Math.max(max, value);
  }, 0);

  return `${prefix}${String(highest + 1).padStart(2, "0")}`;
}

// Ids are unique across all accounts, as on a server.
export function nextComplaintId(): string {
  const ids = accounts.flatMap((account) =>
    account.complaints.map((item) => item.id)
  );

  return nextId(COMPLAINT_ID_PREFIX, ids);
}

export function nextNotificationId(): string {
  const ids = accounts.flatMap((account) =>
    account.notifications.map((item) => item.id)
  );

  return nextId(NOTIFICATION_ID_PREFIX, ids);
}

// A new account starts with no complaints and no notifications.
export function createAccount(
  name: string,
  email: string,
  password: string
): Account {
  const id = nextId(
    USER_ID_PREFIX,
    accounts.map((account) => account.user.id)
  );
  const account: Account = {
    user: { id, name, email },
    password,
    complaints: [],
    notifications: [],
  };

  accounts.push(account);

  return account;
}

export function toSession(account: Account): Session {
  return {
    token: `${TOKEN_PREFIX}${account.user.id}`,
    user: { ...account.user },
  };
}

// Seed style: "2026-12-05T08:15:00+02:00".
export function nowIso(): string {
  const shifted = new Date(
    Date.now() + TIMESTAMP_OFFSET_HOURS * MS_PER_HOUR
  );

  return `${shifted.toISOString().slice(0, 19)}+02:00`;
}

// Simulate a network request.
export async function simulateNetwork(): Promise<void> {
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

// A request from a signed-in resident. The stored token says who it is,
// the way a server reads it from the request.
export async function startRequest(): Promise<Account> {
  const session = await tokenStorage.get();

  await simulateNetwork();

  // Dev panel switch: the session ends on the next request, once.
  if (mockSettings.expireNextRequest) {
    mockSettings.expireNextRequest = false;

    throw new ApiError("unauthorized", SESSION_ENDED_MESSAGE);
  }

  const account = accounts.find(
    (item) => toSession(item).token === session?.token
  );

  if (account === undefined) {
    throw new ApiError("unauthorized", SESSION_ENDED_MESSAGE);
  }

  return account;
}
