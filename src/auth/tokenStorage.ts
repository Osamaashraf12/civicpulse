import * as SecureStore from "expo-secure-store";

import type { Session } from "@/domain/session";

const SESSION_KEY = "civicpulse.session";
const REFRESH_KEY = "civicpulse.refreshToken";

function isSession(value: unknown): value is Session {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const { token, user } = value as Partial<Session>;

  return (
    typeof token === "string" &&
    typeof user?.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string"
  );
}

// The token is kept with its user, so the app can start without a request.
// The refresh token (real backend only) has its own key and is removed
// whenever the session is.
export const tokenStorage = {
  async get(): Promise<Session | null> {
    const stored = await SecureStore.getItemAsync(SESSION_KEY);

    if (stored === null) {
      return null;
    }

    try {
      const value: unknown = JSON.parse(stored);

      return isSession(value) ? value : null;
    } catch {
      return null;
    }
  },

  set(session: Session): Promise<void> {
    return SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
  },

  async clear(): Promise<void> {
    await Promise.all([
      SecureStore.deleteItemAsync(SESSION_KEY),
      SecureStore.deleteItemAsync(REFRESH_KEY),
    ]);
  },

  getRefreshToken(): Promise<string | null> {
    return SecureStore.getItemAsync(REFRESH_KEY);
  },

  setRefreshToken(token: string): Promise<void> {
    return SecureStore.setItemAsync(REFRESH_KEY, token);
  },

  clearRefreshToken(): Promise<void> {
    return SecureStore.deleteItemAsync(REFRESH_KEY);
  },
};
