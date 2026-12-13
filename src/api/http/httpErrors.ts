import { PASSWORD_TOO_SHORT_MESSAGE } from "@/domain/authSchemas";
import { ApiError } from "@/domain/errors";

export const NETWORK_MESSAGE =
  "Can't reach the server. Check your connection and try again.";
export const SERVER_MESSAGE =
  "Something went wrong on our side. Try again.";
export const SESSION_ENDED_MESSAGE =
  "Your session ended. Please log in again.";

const NOT_FOUND_MESSAGE =
  "We couldn't find that complaint. Go back to your complaints list and try again.";
const TOO_MANY_MESSAGE = "Too many attempts. Wait a minute and try again.";
const VALIDATION_MESSAGE = "Check what you entered and try again.";
const UNKNOWN_MESSAGE = "Something went wrong. Try again.";
const INVALID_FIELD_MESSAGE = "This value is not valid.";

// Used when the backend sends no detail text.
const FALLBACK_MESSAGES = new Map<number, string>([
  [413, "A picture is too large. Use pictures under 5 MB."],
  [415, "One of the pictures is not a supported type."],
]);

// Backend field names -> the app's field keys.
const FIELD_KEYS = new Map<string, string>([
  ["first_name", "name"],
  ["last_name", "name"],
  ["phone_number", "phoneNumber"],
]);

// Plain texts for fields. The backend's own 422 texts are technical.
const FIELD_MESSAGES = new Map<string, string>([
  ["name", "Enter your first and last name."],
  ["phoneNumber", "Enter your 11-digit phone number."],
  ["email", "Enter a valid email address."],
  ["password", PASSWORD_TOO_SHORT_MESSAGE],
]);

function readDetail(body: unknown): unknown {
  if (typeof body !== "object" || body === null || !("detail" in body)) {
    return undefined;
  }

  return body.detail;
}

function detailText(body: unknown): string | undefined {
  const detail = readDetail(body);

  return typeof detail === "string" && detail.trim().length > 0
    ? detail.trim()
    : undefined;
}

// The last segment of "loc" is the field name.
function lastLocKey(entry: unknown): string | undefined {
  if (typeof entry !== "object" || entry === null || !("loc" in entry)) {
    return undefined;
  }

  const loc: unknown = entry.loc;

  if (!Array.isArray(loc)) {
    return undefined;
  }

  const last: unknown = loc[loc.length - 1];

  return typeof last === "string" ? last : undefined;
}

function fieldErrorsFrom(body: unknown): Record<string, string> | undefined {
  const detail = readDetail(body);

  if (!Array.isArray(detail)) {
    return undefined;
  }

  const entries: unknown[] = detail;
  const errors: Record<string, string> = {};

  for (const entry of entries) {
    const key = lastLocKey(entry);

    if (key === undefined) {
      continue;
    }

    const field = FIELD_KEYS.get(key) ?? key;

    if (errors[field] === undefined) {
      errors[field] = FIELD_MESSAGES.get(field) ?? INVALID_FIELD_MESSAGE;
    }
  }

  return Object.keys(errors).length > 0 ? errors : undefined;
}

// Turns a failed response into the app's ApiError.
export function errorFromResponse(status: number, body: unknown): ApiError {
  if (status === 401) {
    return new ApiError("unauthorized", SESSION_ENDED_MESSAGE);
  }

  if (status === 404) {
    return new ApiError("not_found", NOT_FOUND_MESSAGE);
  }

  if (status === 429) {
    return new ApiError("validation", TOO_MANY_MESSAGE);
  }

  // 5xx text can hold raw service output, so it is never shown.
  if (status >= 500) {
    return new ApiError("server", SERVER_MESSAGE);
  }

  if (status === 422) {
    const fieldErrors = fieldErrorsFrom(body);

    if (fieldErrors !== undefined) {
      const first = Object.values(fieldErrors)[0] ?? VALIDATION_MESSAGE;

      return new ApiError("validation", first, fieldErrors);
    }
  }

  if (
    status === 400 ||
    status === 409 ||
    status === 413 ||
    status === 415 ||
    status === 422
  ) {
    return new ApiError(
      "validation",
      detailText(body) ?? FALLBACK_MESSAGES.get(status) ?? VALIDATION_MESSAGE
    );
  }

  return new ApiError("unknown", UNKNOWN_MESSAGE);
}
