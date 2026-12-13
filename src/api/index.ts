import type { CivicPulseApi } from "@/api/contract";
import { httpApi } from "@/api/http/httpApi";
import { mockApi } from "@/api/mock/mockApi";
import { API_URL, USE_MOCK } from "@/config";

function chooseApi(): CivicPulseApi {
  if (USE_MOCK) {
    return mockApi;
  }

  if (API_URL.length === 0) {
    throw new Error(
      "EXPO_PUBLIC_API_URL is not set. Set it in your .env file, or set EXPO_PUBLIC_USE_MOCK=true to use the mock. Restart with: npx expo start -c"
    );
  }

  return httpApi;
}

export const api: CivicPulseApi = chooseApi();
