import { FAKE_LOCATION } from "@/config";
import type { GeoPoint } from "@/domain/complaint";

// The compound location contract. The admin dashboard projects every
// complaint with these numbers, so they must match on every client.

export type CompoundBounds = {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
};

export type MapPoint = {
  x: number;
  y: number;
};

const DEFAULT_BOUNDS: CompoundBounds = {
  minLat: 30.025,
  maxLat: 30.03,
  minLng: 31.47,
  maxLng: 31.4758,
};

// Map space is 0..1000 on both axes, origin top-left.
const MAP_SIZE = 1000;
const COORDINATE_DECIMALS = 10000000;

function readNumber(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === "") {
    return fallback;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : fallback;
}

function loadBounds(): CompoundBounds {
  const bounds: CompoundBounds = {
    minLat: readNumber(
      process.env.EXPO_PUBLIC_MAP_MIN_LAT,
      DEFAULT_BOUNDS.minLat
    ),
    maxLat: readNumber(
      process.env.EXPO_PUBLIC_MAP_MAX_LAT,
      DEFAULT_BOUNDS.maxLat
    ),
    minLng: readNumber(
      process.env.EXPO_PUBLIC_MAP_MIN_LNG,
      DEFAULT_BOUNDS.minLng
    ),
    maxLng: readNumber(
      process.env.EXPO_PUBLIC_MAP_MAX_LNG,
      DEFAULT_BOUNDS.maxLng
    ),
  };

  // Overrides that do not make a box are ignored as a whole.
  return bounds.minLat < bounds.maxLat && bounds.minLng < bounds.maxLng
    ? bounds
    : DEFAULT_BOUNDS;
}

export const COMPOUND_BOUNDS: CompoundBounds = loadBounds();

// Compound boundary in map space.
export const BOUNDARY: readonly MapPoint[] = [
  { x: 24, y: 24 },
  { x: 976, y: 24 },
  { x: 976, y: 935 },
  { x: 925, y: 990 },
  { x: 75, y: 990 },
  { x: 24, y: 935 },
];

function round7(value: number): number {
  return Math.round(value * COORDINATE_DECIMALS) / COORDINATE_DECIMALS;
}

// No clamping: a point outside the compound maps outside 0..1000.
export function latLngToMapPoint(point: GeoPoint): MapPoint {
  const { minLat, maxLat, minLng, maxLng } = COMPOUND_BOUNDS;

  return {
    x: ((point.longitude - minLng) / (maxLng - minLng)) * MAP_SIZE,
    y: ((maxLat - point.latitude) / (maxLat - minLat)) * MAP_SIZE,
  };
}

export function mapPointToLatLng(point: MapPoint): GeoPoint {
  const { minLat, maxLat, minLng, maxLng } = COMPOUND_BOUNDS;

  return {
    latitude: round7(maxLat - (point.y / MAP_SIZE) * (maxLat - minLat)),
    longitude: round7(minLng + (point.x / MAP_SIZE) * (maxLng - minLng)),
  };
}

// Clamp only when drawing, never when validating.
export function clampMapPoint(point: MapPoint): MapPoint {
  return {
    x: Math.min(Math.max(point.x, 0), MAP_SIZE),
    y: Math.min(Math.max(point.y, 0), MAP_SIZE),
  };
}

// Ray casting.
export function isPointInPolygon(
  point: MapPoint,
  polygon: readonly MapPoint[]
): boolean {
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const a = polygon[i];
    const b = polygon[j];

    if (a === undefined || b === undefined) {
      continue;
    }

    const crossesRay = a.y > point.y !== b.y > point.y;

    if (
      crossesRay &&
      point.x < ((b.x - a.x) * (point.y - a.y)) / (b.y - a.y) + a.x
    ) {
      inside = !inside;
    }
  }

  return inside;
}

export function isInsideCompound(point: GeoPoint): boolean {
  return isPointInPolygon(latLngToMapPoint(point), BOUNDARY);
}

export const COMPOUND_CENTER: GeoPoint = mapPointToLatLng({
  x: MAP_SIZE / 2,
  y: MAP_SIZE / 2,
});

// Development only: the compound center when EXPO_PUBLIC_FAKE_LOCATION is
// "true", otherwise null. The real location source uses this.
export function getFakeLocation(): GeoPoint | null {
  return FAKE_LOCATION ? { ...COMPOUND_CENTER } : null;
}
