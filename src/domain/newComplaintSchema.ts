import { z } from "zod";

export const DESCRIPTION_REQUIRED_MESSAGE =
  "Write a short description of the problem.";

export const LOCATION_REQUIRED_MESSAGE =
  "Choose where the problem is.";

// Same field names as NewComplaintInput. Location is null until chosen.
export const newComplaintSchema = z.object({
  description: z.string().trim().min(1, DESCRIPTION_REQUIRED_MESSAGE),
  photoUris: z.array(z.string()),
  location: z
    .object({
      latitude: z.number(),
      longitude: z.number(),
    })
    .nullable()
    .refine((value) => value !== null, LOCATION_REQUIRED_MESSAGE),
});

// What the form holds while the person types (location can be null).
export type NewComplaintFormInput = z.input<typeof newComplaintSchema>;

// What the schema gives after validation.
export type NewComplaintFormValues = z.output<typeof newComplaintSchema>;