import { REQUEST_TIMEOUT_MS } from "@/config";
import { ApiError } from "@/domain/errors";

import { NETWORK_MESSAGE } from "@/api/http/httpErrors";

export type HttpResult = {
  status: number;
  ok: boolean;
  body: unknown;
};

export type TransportOptions = {
  method?: "GET" | "POST";
  // A JSON body.
  json?: unknown;
  // A multipart body. A function, so a retry builds a fresh one.
  form?: () => FormData;
  headers?: Record<string, string>;
  token?: string;
  timeoutMs?: number;
};

function parseBody(text: string): unknown {
  if (text.length === 0) {
    return undefined;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

// One request. It throws only for network problems and timeouts; the caller
// decides what a status means. Content-Type of multipart bodies is left to
// React Native, which adds the boundary.
export async function rawRequest(
  url: string,
  options: TransportOptions = {}
): Promise<HttpResult> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...options.headers,
  };
  const controller = new AbortController();
  const init: RequestInit = {
    method: options.method ?? "GET",
    headers,
    signal: controller.signal,
  };

  if (options.token !== undefined) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  if (options.json !== undefined) {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(options.json);
  } else if (options.form !== undefined) {
    init.body = options.form();
  }

  const timer = setTimeout(() => {
    controller.abort();
  }, options.timeoutMs ?? REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, init);
    const text = await response.text();

    return {
      status: response.status,
      ok: response.ok,
      body: parseBody(text),
    };
  } catch {
    throw new ApiError("network", NETWORK_MESSAGE);
  } finally {
    clearTimeout(timer);
  }
}
