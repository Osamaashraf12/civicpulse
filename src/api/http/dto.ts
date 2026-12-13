import { z } from "zod";

import { ApiError } from "@/domain/errors";

import { SERVER_MESSAGE } from "@/api/http/httpErrors";

// Backend shapes. Unknown fields are stripped.

const coordinateSchema = z.union([z.string(), z.number()]);

export const complaintSchema = z.object({
  id: z.string(),
  description: z.string(),
  status: z.string(),
  latitude: coordinateSchema,
  longitude: coordinateSchema,
  created_at: z.string(),
  updated_at: z.string(),
  media: z.array(z.object({ media_url: z.string() })).nullish(),
});

export type ComplaintDto = z.infer<typeof complaintSchema>;

// GET /complaints/mine answers a list of small items.
export const listSchema = z.array(z.unknown());
export const listItemSchema = z.object({ id: z.string() });

export const followupSchema = z.object({
  message: z.string(),
  created_at: z.string(),
});

export const followupListSchema = z.array(followupSchema);

export type FollowupDto = z.infer<typeof followupSchema>;

export const loginResponseSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1),
  user: z.object({
    id: z.string(),
    email: z.string(),
  }),
});

export const profileSchema = z.object({
  profile_type: z.string(),
  first_name: z.string().nullish(),
  last_name: z.string().nullish(),
});

export type ProfileDto = z.infer<typeof profileSchema>;

export const refreshResponseSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1),
});

// A response that does not match its shape means the backend broke its
// contract, so it counts as a server problem.
export function parseDto<S extends z.ZodTypeAny>(
  schema: S,
  value: unknown
): z.infer<S> {
  const result = schema.safeParse(value);

  if (!result.success) {
    throw new ApiError("server", SERVER_MESSAGE);
  }

  return result.data;
}
