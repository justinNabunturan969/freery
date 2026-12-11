import type { Station } from "./types";
import type { LatLon } from "./eta";

/** Direction of travel along the schematic route. */
export type Direction = "up" | "down" | "unknown";

export interface RouteProjection {
  /** Index of the segment, 0 based, between stations[i] and stations[i+1]. */
  segmentIndex: number;
  /** Fraction along that segment, 0 to 1. */
  t: number;
  /** Position on the whole route, 0 at the first station and 1 at the last. */
  routePosition: number;
  /** How far the raw position sits from the route line, in km. */
  offsetKm: number;
}

/** Local flat frame in kilometres, sufficient over one ferry route. */
function toLocalKm(point: LatLon, origin: LatLon): { x: number; y: number } {
  const latKm = 110.574;
  const lonKm = 111.32 * Math.cos((origin.lat * Math.PI) / 180);
  return {
    x: (point.lon - origin.lon) * lonKm,
    y: (point.lat - origin.lat) * latKm,
  };
}

/** Project a live GPS position onto the nearest segment of the station route. */
export function projectOntoRoute(
  position: LatLon,
  stations: Station[],
): RouteProjection | null {
  if (stations.length < 2) return null;
  const origin = stations[0];
  if (!origin) return null;

  const p = toLocalKm(position, origin);
  let best: RouteProjection | null = null;
  let bestOutside: RouteProjection | null = null;

  for (let i = 0; i < stations.length - 1; i += 1) {
    const a = stations[i];
    const b = stations[i + 1];
    if (!a || !b) continue;

    const A = toLocalKm(a, origin);
    const B = toLocalKm(b, origin);
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const lengthSq = dx * dx + dy * dy;
    if (lengthSq === 0) continue;

    const raw = ((p.x - A.x) * dx + (p.y - A.y) * dy) / lengthSq;
    const t = Math.max(0, Math.min(1, raw));
    const projX = A.x + t * dx;
    const projY = A.y + t * dy;
    const offsetKm = Math.hypot(p.x - projX, p.y - projY);
    const projection = {
      segmentIndex: i,
      t,
      routePosition: (i + t) / (stations.length - 1),
      offsetKm,
    };

    if (raw >= 0 && raw <= 1) {
      if (!best || offsetKm < best.offsetKm) best = projection;
    } else if (!bestOutside || offsetKm < bestOutside.offsetKm) {
      bestOutside = projection;
    }
  }

  return best ?? bestOutside;
}

/** Compare sequential live positions to infer direction of travel. */
export function directionBetween(
  previous: number | null,
  next: number,
): Direction {
  if (previous === null) return "unknown";
  const delta = next - previous;
  if (Math.abs(delta) < 0.0005) return "unknown";
  return delta > 0 ? "up" : "down";
}

/** Index of the next station in the given direction. */
export function nextStationIndex(
  routePosition: number,
  direction: Direction,
  stationCount: number,
): number | null {
  const last = stationCount - 1;
  if (direction === "down") {
    const index = Math.ceil(routePosition) - 1;
    return index < 0 ? null : Math.max(0, Math.min(last, index));
  }
  const index = Math.floor(routePosition) + 1;
  if (index > last) return null;
  return index;
}

/** The segment endpoints used for the live ferry route label. */
export function routeEndpoints(
  routePosition: number,
  direction: Direction,
  segmentIndex: number,
  stationCount: number,
): { fromIndex: number; toIndex: number } {
  const last = stationCount - 1;
  if (direction === "down") {
    const from = Math.min(last, Math.max(0, Math.ceil(routePosition)));
    return { fromIndex: from, toIndex: Math.max(0, from - 1) };
  }
  if (direction === "up") {
    const from = Math.min(last, Math.max(0, Math.floor(routePosition)));
    return { fromIndex: from, toIndex: Math.min(last, from + 1) };
  }
  const from = Math.min(last, Math.max(0, segmentIndex));
  return { fromIndex: from, toIndex: Math.min(last, from + 1) };
}
