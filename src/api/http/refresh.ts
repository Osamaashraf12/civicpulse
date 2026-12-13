import { tokenStorage } from "@/auth/tokenStorage";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/config";
import { ApiError } from "@/domain/errors";

import { refreshResponseSchema } from "@/api/http/dto";
import { endpoints } from "@/api/http/endpoints";
import { SERVER_MESSAGE } from "@/api/http/httpErrors";
import { rawRequest } from "@/api/http/transport";

// Resident sessions are refreshed straight against Supabase Auth with the
// public anon key. The backend's own refresh route is admin-only and is
// never called.

let inFlight: Promise<string | null> | null = null;

async function performRefresh(failedToken: string): Promise<string | null> {
  const session = await tokenStorage.get();

  if (session === null) {
    return null;
  }

  // Another request already refreshed after this one started.
  if (session.token !== failedToken) {
    return session.token;
  }

  const refreshToken = await tokenStorage.getRefreshToken();

  if (refreshToken === null) {
    return null;
  }

  // A network failure throws here: a bad connection must not sign anyone out.
  const result = await rawRequest(`${SUPABASE_URL}${endpoints.supabaseRefresh}`, {
    method: "POST",
    headers: { apikey: SUPABASE_ANON_KEY },
    json: { refresh_token: refreshToken },
  });

  if (result.status === 400 || result.status === 401) {
    return null;
  }

  if (!result.ok) {
    throw new ApiError("server", SERVER_MESSAGE);
  }

  const parsed = refreshResponseSchema.safeParse(result.body);

  if (!parsed.success) {
    return null;
  }

  // The refresh token rotates, so the new pair is stored at once.
  await tokenStorage.setRefreshToken(parsed.data.refresh_token);
  await tokenStorage.set({
    token: parsed.data.access_token,
    user: session.user,
  });

  return parsed.data.access_token;
}

// Resolves to the new access token, or null when refreshing is not possible.
// Concurrent callers share one attempt.
export function refreshSession(failedToken: string): Promise<string | null> {
  if (SUPABASE_URL.length === 0 || SUPABASE_ANON_KEY.length === 0) {
    return Promise.resolve(null);
  }

  if (inFlight !== null) {
    return inFlight;
  }

  const attempt: Promise<string | null> = performRefresh(failedToken).finally(
    () => {
      inFlight = null;
    }
  );

  inFlight = attempt;

  return attempt;
}
