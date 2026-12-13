import type { CivicPulseApi } from "@/api/contract";
import {
  accounts,
  createAccount,
  simulateNetwork,
  toSession,
} from "@/api/mock/mockStore";
import {
  EMAIL_REQUIRED_MESSAGE,
  MIN_PASSWORD_LENGTH,
  NAME_REQUIRED_MESSAGE,
  PASSWORD_TOO_SHORT_MESSAGE,
  PHONE_INVALID_MESSAGE,
  PHONE_PATTERN,
  PHONE_REQUIRED_MESSAGE,
} from "@/domain/authSchemas";
import { ApiError } from "@/domain/errors";

const EMAIL_TAKEN_MESSAGE =
  "This email already has an account. Log in instead.";
const WRONG_CREDENTIALS_MESSAGE = "Email or password is not correct.";

function findByEmail(email: string) {
  return accounts.find((account) => account.user.email === email);
}

export const mockAuth: CivicPulseApi["auth"] = {
  async register(input) {
    await simulateNetwork();

    const name = input.name.trim();
    const email = input.email.trim().toLowerCase();
    const phoneNumber = input.phoneNumber.trim();
    const fieldErrors: Record<string, string> = {};

    if (name.length === 0) {
      fieldErrors.name = NAME_REQUIRED_MESSAGE;
    }

    if (email.length === 0) {
      fieldErrors.email = EMAIL_REQUIRED_MESSAGE;
    } else if (findByEmail(email) !== undefined) {
      fieldErrors.email = EMAIL_TAKEN_MESSAGE;
    }

    if (phoneNumber.length === 0) {
      fieldErrors.phoneNumber = PHONE_REQUIRED_MESSAGE;
    } else if (!PHONE_PATTERN.test(phoneNumber)) {
      fieldErrors.phoneNumber = PHONE_INVALID_MESSAGE;
    }

    if (input.password.length < MIN_PASSWORD_LENGTH) {
      fieldErrors.password = PASSWORD_TOO_SHORT_MESSAGE;
    }

    const firstMessage = Object.values(fieldErrors)[0];

    if (firstMessage !== undefined) {
      throw new ApiError("validation", firstMessage, fieldErrors);
    }

    return toSession(createAccount(name, email, input.password));
  },

  // A server answers 401 here too. Nobody is signed in yet, so the global
  // handler ignores it.
  async login(input) {
    await simulateNetwork();

    const account = findByEmail(input.email.trim().toLowerCase());

    if (account === undefined || account.password !== input.password) {
      throw new ApiError("unauthorized", WRONG_CREDENTIALS_MESSAGE);
    }

    return toSession(account);
  },

  async logout() {
    await simulateNetwork();
  },
};
