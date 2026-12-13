// The Euclidean plane: points, distances, angles and the intersections that
// constructions need. Plain functions on plain values; no React, no DOM.
// In M0.5 these become the first implementation of the `Space` contract.

export interface Point {
  readonly x: number
  readonly y: number
}

export interface Circle {
  readonly center: Point
  readonly radius: number
}

export function point(x: number, y: number): Point {
  return { x, y }
}

export function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y)
}

export function midpoint(a: Point, b: Point): Point {
  return point((a.x + b.x) / 2, (a.y + b.y) / 2)
}

/** Twice the signed area of triangle a, b, p: positive when p lies to the left of the direction a → b. */
export function cross(a: Point, b: Point, p: Point): number {
  return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)
}

/** The angle a-vertex-b in radians, in [0, π]. NaN when a or b coincides with the vertex. */
export function angle(vertex: Point, a: Point, b: Point): number {
  const ux = a.x - vertex.x
  const uy = a.y - vertex.y
  const vx = b.x - vertex.x
  const vy = b.y - vertex.y
  if ((ux === 0 && uy === 0) || (vx === 0 && vy === 0)) return Number.NaN
  // atan2 of cross and dot stays accurate for angles near 0 and π, where acos does not
  return Math.abs(Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy))
}

/** The circle with the given center that passes through a point (Postulate 3). */
export function circleThrough(center: Point, through: Point): Circle {
  return { center, radius: distance(center, through) }
}

/**
 * Where two circles meet: none, one (tangent) or two points.
 * With two points, the first lies to the left of the direction from the first
 * center to the second, so a construction can name the one it wants.
 * Coincident circles have no finite set of common points and give none.
 */
export function circleIntersections(c1: Circle, c2: Circle, epsilon = 1e-12): Point[] {
  const d = distance(c1.center, c2.center)
  const scale = Math.max(c1.radius, c2.radius, d, 1)
  const tol = epsilon * scale
  if (d < tol) return []
  if (d > c1.radius + c2.radius + tol) return []
  if (d < Math.abs(c1.radius - c2.radius) - tol) return []

  // Distance from c1's center to the chord, along the line of centers
  const a = (d * d + c1.radius * c1.radius - c2.radius * c2.radius) / (2 * d)
  const h2 = c1.radius * c1.radius - a * a
  const ex = (c2.center.x - c1.center.x) / d
  const ey = (c2.center.y - c1.center.y) / d
  const foot = point(c1.center.x + a * ex, c1.center.y + a * ey)
  if (h2 <= tol * tol) return [foot]
  const h = Math.sqrt(h2)
  // Rotating (ex, ey) by +90° points to the left of the line of centers
  return [point(foot.x - h * ey, foot.y + h * ex), point(foot.x + h * ey, foot.y - h * ex)]
}
