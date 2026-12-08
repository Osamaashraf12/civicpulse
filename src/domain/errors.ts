export type ApiErrorKind =
  | "network"
  | "validation"
  | "unauthorized"
  | "not_found"
  | "server"
  | "unknown";

export class ApiError extends Error {
  kind: ApiErrorKind;
  fieldErrors?: Record<string, string>;

  constructor(
    kind: ApiErrorKind,
    message: string,
    fieldErrors?: Record<string, string>
  ) {
    super(message);

    this.name = "ApiError";
    this.kind = kind;

    if (fieldErrors !== undefined) {
      this.fieldErrors = fieldErrors;
    }
  }
}

export function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    value.name === "ApiError"
  );
}