import type { CivicPulseApi } from "@/api/contract";
import { mockApi } from "@/api/mock/mockApi";

const isMockEnabled =
  process.env.EXPO_PUBLIC_USE_MOCK === "true";

if (!isMockEnabled) {
  throw new Error(
    "No API adapter is configured yet. The HTTP adapter arrives in step 16. Set EXPO_PUBLIC_USE_MOCK=true in your .env file."
  );
}

export const api: CivicPulseApi = mockApi;