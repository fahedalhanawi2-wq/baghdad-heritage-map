/** Small geography helpers, shared by the page and the tests. */

const EARTH_RADIUS_M = 6371008.8;
const toRadians = (degrees) => (degrees * Math.PI) / 180;

/** Great-circle distance between two points in metres. */
export function haversine(a, b) {
  const dLat = toRadians(b.lat - a.lat);
  const dLon = toRadians(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2
    + Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(h));
}

/** Straight-line length of each leg of a route, and the total, in metres. */
export function routeLegs(points) {
  const legs = [];
  for (let index = 1; index < points.length; index += 1) {
    legs.push(haversine(points[index - 1], points[index]));
  }
  return { legs, total: legs.reduce((sum, leg) => sum + leg, 0) };
}

/** True when a point lies inside a { south, north, west, east } box. */
export function inBox(point, box) {
  return point.lat >= box.south && point.lat <= box.north && point.lon >= box.west && point.lon <= box.east;
}

/** Round a distance to the nearest 10 metres for display. */
export function roundMetres(metres) {
  return Math.round(metres / 10) * 10;
}
