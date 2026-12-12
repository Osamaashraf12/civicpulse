import type { GeoPoint } from "@/domain/complaint";

// Should have the compound's center location.
// The map opens here when the phone location is not available.
export const DEFAULT_MAP_POSITION: GeoPoint = {
  latitude: 30.03,
  longitude: 31.47,
};

// How far the map is zoomed in (degrees across).
export const MAP_ZOOM = {
  latitudeDelta: 0.004,
  longitudeDelta: 0.004,
} as const;