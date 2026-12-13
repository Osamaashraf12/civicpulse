import { tokenStorage } from "@/auth/tokenStorage";
import { API_URL } from "@/config";
import { ApiError } from "@/domain/errors";

import {
  errorFromResponse,
  SESSION_ENDED_MESSAGE,
} from "@/api/http/httpErrors";
import { refreshSession } from "@/api/http/refresh";
import {
  rawRequest,
  type HttpResult,
  type TransportOptions,
} from "@/api/http/transport";

export type RequestOptions = Omit<TransportOptions, "token">;

function url(path: string): string {
  return `${API_URL}${path}`;
}

// Returns the body of a successful response, or throws the ApiError.
export function ensureOk(result: HttpResult): unknown {
  if (!result.ok) {
    throw errorFromResponse(result.status, result.body);
  }

  return result.body;
}

// No token: register and login. The caller reads the status itself.
export function publicRequest(
  path: string,
  options: RequestOptions = {}
): Promise<HttpResult> {
  return rawRequest(url(path), options);
}

// An explicit token, for the profile call during login (the session is
// not stored yet). No refresh and no retry.
export async function requestWithToken(
  path: string,
  token: string,
  options: RequestOptions = {}
): Promise<unknown> {
  return ensureOk(await rawRequest(url(path), { ...options, token }));
}

// A signed-in call. The token is read from storage on every request. After
// a 401 the session is refreshed once (when configured) and the request is
// retried once.
export async function request(
  path: string,
  options: RequestOptions = {}
): Promise<unknown> {
  const session = await tokenStorage.get();

  if (session === null) {
    throw new ApiError("unauthorized", SESSION_ENDED_MESSAGE);
  }

  const first = await rawRequest(url(path), {
    ...options,
    token: session.token,
  });

  if (first.status !== 401) {
    return ensureOk(first);
  }

  const token = await refreshSession(session.token);

  if (token === null) {
    throw errorFromResponse(401, first.body);
  }

  return ensureOk(await rawRequest(url(path), { ...options, token }));
}
