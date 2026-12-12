import { z } from "zod";

export const REPLY_REQUIRED_MESSAGE = "Write a message for the admin.";

export const REOPEN_REASON_REQUIRED_MESSAGE =
  "Write why the problem is not fixed.";

// Same field names as SendInfoInput.
export const replySchema = z.object({
  reply: z.string().trim().min(1, REPLY_REQUIRED_MESSAGE),
  photoUris: z.array(z.string()),
});

export const reopenSchema = z.object({
  reason: z.string().trim().min(1, REOPEN_REASON_REQUIRED_MESSAGE),
});

export type ReplyFormValues = z.output<typeof replySchema>;
export type ReopenFormValues = z.output<typeof reopenSchema>;
