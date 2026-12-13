import { z } from "zod";

export const MIN_PASSWORD_LENGTH = 8;

export const NAME_REQUIRED_MESSAGE = "Enter your name.";
export const EMAIL_REQUIRED_MESSAGE = "Enter your email.";
export const EMAIL_INVALID_MESSAGE = "Enter an email like you@example.com.";
export const PHONE_REQUIRED_MESSAGE = "Enter your phone number.";
export const PHONE_INVALID_MESSAGE = "Enter your 11-digit phone number.";
export const PASSWORD_REQUIRED_MESSAGE = "Enter your password.";
export const PASSWORD_TOO_SHORT_MESSAGE = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;

export const PHONE_PATTERN = /^[0-9]{11}$/;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const email = z
  .string()
  .trim()
  .min(1, EMAIL_REQUIRED_MESSAGE)
  .regex(EMAIL_PATTERN, EMAIL_INVALID_MESSAGE);

export const loginSchema = z.object({
  email,
  password: z.string().min(1, PASSWORD_REQUIRED_MESSAGE),
});

export const registerSchema = z.object({
  name: z.string().trim().min(1, NAME_REQUIRED_MESSAGE),
  email,
  phoneNumber: z
    .string()
    .trim()
    .min(1, PHONE_REQUIRED_MESSAGE)
    .regex(PHONE_PATTERN, PHONE_INVALID_MESSAGE),
  password: z.string().min(MIN_PASSWORD_LENGTH, PASSWORD_TOO_SHORT_MESSAGE),
});
