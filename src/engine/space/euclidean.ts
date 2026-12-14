// The Euclidean plane behind the Space contract, on top of plane.ts.
// Points are { x, y }; isometries are homogeneous 3×3 matrices.

import { angle, circleIntersections, cross, distance, point, type Point } from '../plane.ts'
import type { Curve, Space } from './space.ts'
import { apply, type Mat3 } from './vec3.ts'

const TOLERANCE = 1e-12

function lineLine(a1: Point, b1: Point, a2: Point, b2: Point): Point[] {
  const rx = b1.x - a1.x
  const ry = b1.y - a1.y
  const sx = b2.x - a2.x
  const sy = b2.y - a2.y
  const den = rx * sy - ry * sx
  if (Math.abs(den) <= TOLERANCE * Math.hypot(rx, ry) * Math.hypot(sx, sy)) return []
  const t = ((a2.x - a1.x) * sy - (a2.y - a1.y) * sx) / den
  return [point(a1.x + t * rx, a1.y + t * ry)]
}

/** Where the line through a and b meets a circle, in order from a toward b. */
function lineCircle(a: Point, b: Point, center: Point, radius: number): Point[] {
  const length = distance(a, b)
  const ux = (b.x - a.x) / length
  const uy = (b.y - a.y) / length
  const fx = a.x - center.x
  const fy = a.y - center.y
  const half = ux * fx + uy * fy
  const c = fx * fx + fy * fy - radius * radius
  const disc = half * half - c
  const tol = TOLERANCE * Math.max(radius * radius, fx * fx + fy * fy, 1)
  if (disc < -tol) return []
  const at = (s: number) => point(a.x + s * ux, a.y + s * uy)
  if (disc <= tol) return [at(-half)]
  const root = Math.sqrt(disc)
  return [at(-half - root), at(-half + root)]
}

function meet(c1: Curve<Point>, c2: Curve<Point>): Point[] {
  if (c1.kind === 'circle' && c2.kind === 'circle')
    return circleIntersections(
      { center: c1.center, radius: c1.radius },
      { center: c2.center, radius: c2.radius },
    )
  if (c1.kind === 'line' && c2.kind === 'line') return lineLine(c1.a, c1.b, c2.a, c2.b)
  const [l, c] = c1.kind === 'line' ? [c1, c2] : [c2, c1]
  if (l.kind !== 'line' || c.kind !== 'circle') return []
  return lineCircle(l.a, l.b, c.center, c.radius)
}

export const euclidean: Space<Point> = {
  kind: 'euclidean',
  curvature: 0,
  fromScene: ([x, y]) => point(x, y),
  toScene: (p) => [p.x, p.y],
  project: (p) => [p.x, p.y],
  distance,
  along: (a, b, t) => point(a.x + t * (b.x - a.x), a.y + t * (b.y - a.y)),
  angle,
  side: cross,
  area: (a, b, c) => Math.abs(cross(a, b, c)) / 2,
  meet,
  apply: (m, p) => {
    const [x, y] = apply(m, [p.x, p.y, 1])
    return point(x, y)
  },
  halfTurn: (c) => [-1, 0, 2 * c.x, 0, -1, 2 * c.y, 0, 0, 1],
  translation: (from, to) => [1, 0, to.x - from.x, 0, 1, to.y - from.y, 0, 0, 1],
  rotation: (c, theta) => {
    const cos = Math.cos(theta)
    const sin = Math.sin(theta)
    return [cos, -sin, c.x - cos * c.x + sin * c.y, sin, cos, c.y - sin * c.x - cos * c.y, 0, 0, 1]
  },
  reflection: (a, b): Mat3 => {
    const length = distance(a, b)
    const ux = (b.x - a.x) / length
    const uy = (b.y - a.y) / length
    const m00 = 2 * ux * ux - 1
    const m01 = 2 * ux * uy
    const m11 = 2 * uy * uy - 1
    return [m00, m01, a.x - m00 * a.x - m01 * a.y, m01, m11, a.y - m01 * a.x - m11 * a.y, 0, 0, 1]
  },
  random: (next) => point((next() - 0.5) * 20, (next() - 0.5) * 20),
}
