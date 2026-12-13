import type { ComplaintCategory } from "@/domain/complaint";

export const categoryLabels: Record<ComplaintCategory, string> = {
  maintenance: "Maintenance",
  security: "Security",
  cleaning: "Cleaning",
  noise: "Noise",
  electricity: "Electricity",
  plumbing: "Plumbing",
  other: "Other",
};

// The order the choices are shown in.
export const complaintCategories: readonly ComplaintCategory[] = [
  "maintenance",
  "security",
  "cleaning",
  "noise",
  "electricity",
  "plumbing",
  "other",
];

export const DEFAULT_CATEGORY: ComplaintCategory = "other";
