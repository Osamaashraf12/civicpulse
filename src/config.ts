import type { ComplaintStatus, GeoPoint } from "@/domain/complaint";

// Env values are read as process.env.NAME so Expo can inline them.
export const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK === "true";

// The real backend cannot take a reply, confirm a solution or reopen.
export const features = {
  residentActions: USE_MOCK,
  infoReply: USE_MOCK,
} as const;

export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? "")
  .trim()
  .replace(/\/+$/, "");

export const SUPABASE_URL = (process.env.EXPO_PUBLIC_SUPABASE_URL ?? "")
  .trim()
  .replace(/\/+$/, "");

export const SUPABASE_ANON_KEY = (
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? ""
).trim();

// Development only: "use my location" returns the compound center.
export const FAKE_LOCATION =
  __DEV__ && process.env.EXPO_PUBLIC_FAKE_LOCATION === "true";

// Center of the default compound bounds. COMPOUND_CENTER in utils/compound
// is the one that follows the EXPO_PUBLIC_MAP_* overrides.
export const DEFAULT_MAP_POSITION: GeoPoint = {
  latitude: 30.0275,
  longitude: 31.4729,
};

// How far the map is zoomed in (degrees across): 1.4 times the bounds span.
export const MAP_ZOOM = {
  latitudeDelta: 0.007,
  longitudeDelta: 0.0081,
} as const;

// Polling and refresh.
export const POLL_INTERVAL_MS = 3000;

// Only these statuses need automatic polling.
export const POLLING_STATUSES: ComplaintStatus[] = [
  "submitted",
  "ai_processing",
];

// Real mode only: the list and the notifications refetch on this interval.
export const LIST_REFRESH_INTERVAL_MS: number | false = USE_MOCK
  ? false
  : 30000;

// HTTP adapter.
export const REQUEST_TIMEOUT_MS = 15000;
export const CREATE_TIMEOUT_MS = 60000;
export const HYDRATE_PARALLEL_LIMIT = 4;

// Query retries (real mode only).
export const QUERY_MAX_RETRIES = 2;
export const RETRY_BASE_DELAY_MS = 1000;
export const RETRY_MAX_DELAY_MS = 4000;
