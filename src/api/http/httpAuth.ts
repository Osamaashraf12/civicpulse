import { tokenStorage } from "@/auth/tokenStorage";
import { ApiError } from "@/domain/errors";
import type { LoginInput, Session } from "@/domain/session";
import type { CivicPulseApi } from "@/api/contract";

import {
  ensureOk,
  publicRequest,
  requestWithToken,
} from "@/api/http/client";
import {
  loginResponseSchema,
  parseDto,
  profileSchema,
  type ProfileDto,
} from "@/api/http/dto";
import { endpoints } from "@/api/http/endpoints";

const RESIDENT_PROFILE = "resident";
const PHONE_PATTERN = /^[0-9]{11}$/;

const FULL_NAME_MESSAGE = "Enter your first and last name.";
const PHONE_MESSAGE = "Enter your 11-digit phone number.";
const EMAIL_TAKEN_MESSAGE =
  "This email already has an account. Log in instead.";
const WRONG_CREDENTIALS_MESSAGE = "Email or password is not correct.";
const CONFIRM_EMAIL_MESSAGE = "Confirm your email, then log in.";
const RESIDENTS_ONLY_MESSAGE = "This app is for residents.";

// First word is the first name, the rest is the last name.
function splitName(name: string): { first: string; last: string } | null {
  const trimmed = name.trim().replace(/\s+/g, " ");
  const index = trimmed.indexOf(" ");

  if (index === -1) {
    return null;
  }

  return { first: trimmed.slice(0, index), last: trimmed.slice(index + 1) };
}

function fullName(profile: ProfileDto, fallback: string): string {
  const name = [profile.first_name, profile.last_name]
    .filter(
      (part): part is string =>
        typeof part === "string" && part.trim().length > 0
    )
    .join(" ");

  return name.length > 0 ? name : fallback;
}

async function login(input: LoginInput): Promise<Session> {
  const email = input.email.trim().toLowerCase();
  const result = await publicRequest(endpoints.login, {
    method: "POST",
    json: { email, password: input.password },
  });

  // As in the mock, the global handler ignores these while signed out.
  if (result.status === 401) {
    throw new ApiError("unauthorized", WRONG_CREDENTIALS_MESSAGE);
  }

  if (result.status === 403) {
    throw new ApiError("unauthorized", CONFIRM_EMAIL_MESSAGE);
  }

  const tokens = parseDto(loginResponseSchema, ensureOk(result));

  // The session is not stored yet, so the new token is passed directly.
  const profile = parseDto(
    profileSchema,
    await requestWithToken(endpoints.profile, tokens.access_token)
  );

  if (profile.profile_type !== RESIDENT_PROFILE) {
    await tokenStorage.clearRefreshToken();

    throw new ApiError("unauthorized", RESIDENTS_ONLY_MESSAGE);
  }

  await tokenStorage.setRefreshToken(tokens.refresh_token);

  return {
    token: tokens.access_token,
    user: {
      id: tokens.user.id,
      email: tokens.user.email,
      name: fullName(profile, tokens.user.email),
    },
  };
}

export const httpAuth: CivicPulseApi["auth"] = {
  // The backend answers no tokens, so a login follows.
  async register(input) {
    const fieldErrors: Record<string, string> = {};
    const parts = splitName(input.name);
    const phone = input.phoneNumber?.trim() ?? "";

    if (parts === null) {
      fieldErrors.name = FULL_NAME_MESSAGE;
    }

    if (!PHONE_PATTERN.test(phone)) {
      fieldErrors.phoneNumber = PHONE_MESSAGE;
    }

    const firstMessage = Object.values(fieldErrors)[0];

    if (parts === null || firstMessage !== undefined) {
      throw new ApiError(
        "validation",
        firstMessage ?? FULL_NAME_MESSAGE,
        fieldErrors
      );
    }

    const email = input.email.trim().toLowerCase();
    const result = await publicRequest(endpoints.register, {
      method: "POST",
      json: {
        email,
        password: input.password,
        first_name: parts.first,
        last_name: parts.last,
        phone_number: phone,
      },
    });

    if (result.status === 409) {
      throw new ApiError("validation", EMAIL_TAKEN_MESSAGE, {
        email: EMAIL_TAKEN_MESSAGE,
      });
    }

    ensureOk(result);

    return login({ email, password: input.password });
  },

  login,

  // There is no logout route. The AuthProvider clears the session.
  async logout() {
    await tokenStorage.clearRefreshToken();
  },
};
