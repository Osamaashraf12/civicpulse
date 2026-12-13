import { z } from "zod";

import { isInsideCompound } from "@/utils/compound";

export const DESCRIPTION_REQUIRED_MESSAGE =
  "Write a short description of the problem.";

export const LOCATION_REQUIRED_MESSAGE =
  "Choose where the problem is.";

export const LOCATION_OUTSIDE_MESSAGE =
  "That spot is outside the compound. Move the pin inside it.";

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
    .refine((value) => value !== null, LOCATION_REQUIRED_MESSAGE)
    .refine(
      (value) => value === null || isInsideCompound(value),
      LOCATION_OUTSIDE_MESSAGE
    ),
});

// What the form holds while the person types (location can be null).
export type NewComplaintFormInput = z.input<typeof newComplaintSchema>;

// What the schema gives after validation.
export type NewComplaintFormValues = z.output<typeof newComplaintSchema>;
