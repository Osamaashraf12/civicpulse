import { isApiError } from "@/domain/errors";

// The API's message for one form field, if the error carries one.
export function getFieldError(
  error: unknown,
  field: string
): string | undefined {
  if (!isApiError(error) || error.kind !== "validation") {
    return undefined;
  }

  return error.fieldErrors?.[field];
}
