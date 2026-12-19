// The hyperbolic plane at infinity: the points where its lines end, and the two curves that are
// neither lines nor circles (Petrunin, chapter 13, A and C). On the hyperboloid an ideal point is
// a direction of the light cone, a vector n with ⟨n, n⟩ = 0: here with t = 1, so that (x, y) is its
// place on the edge of the disk. It is kept as that, and never as a point very far away: a line
// toward it, or the angle it makes, is as exact as any other.

import { hyperbolic } from './curved.ts'
import type { Curve } from './space.ts'
import { cross, type Vec3 } from './vec3.ts'

const lorentz = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] - a[2] * b[2]
const plus = (a: Vec3, s: number, b: Vec3): Vec3 => [
  a[0] + s * b[0],
  a[1] + s * b[1],
  a[2] + s * b[2],
]
const times = (s: number, a: Vec3): Vec3 => [s * a[0], s * a[1], s * a[2]]
/** Back on the hyperboloid, after rounding */
const onSheet = (p: Vec3): Vec3 => [p[0], p[1], Math.hypot(1, p[0], p[1])]
const onEdge = (n: Vec3): Vec3 => {
  const r = Math.hypot(n[0], n[1])
  return [n[0] / r, n[1] / r, 1]
}

/** How far a line is followed toward infinity to draw it: within 2e-6 of the edge of the disk */
export const FAR = 14

/** Where the line from a through b ends, beyond b */
export function idealEnd(a: Vec3, b: Vec3): Vec3 {
  // The unit tangent at a toward b: b less what of it lies along a
  const c = -lorentz(a, b)
  const w = plus(b, -c, a)
  return onEdge(plus(a, 1 / Math.sqrt(lorentz(w, w)), w))
}

/** The unit tangent at p toward an ideal point */
function tangentTo(p: Vec3, n: Vec3): Vec3 {
  return plus(times(-1 / lorentz(p, n), n), -1, p)
}

/** The point at a distance from p on the way to an ideal point */
export function toIdeal(p: Vec3, n: Vec3, distance: number): Vec3 {
  return onSheet(plus(times(Math.cosh(distance), p), Math.sinh(distance), tangentTo(p, n)))
}

/** Two points of the line that ends at two ideal points, the second one nearer to the second end */
export function betweenIdeals(m: Vec3, n: Vec3): [Vec3, Vec3] {
  const middle = onSheet(times(1 / Math.sqrt(-2 * lorentz(m, n)), plus(m, 1, n)))
  return [middle, toIdeal(middle, n, 1)]
}

type Place = { point: Vec3 } | { ideal: Vec3 }

/**
 * The way from one corner of a triangle to the next, from 0 to 1, when some are at infinity: along
 * the exact line, from a point of it that is not far. Between two points very far apart the
 * formulas of the disk would have no digits left.
 */
export function sideBetween(a: Place, b: Place): (t: number) => Vec3 {
  if ('point' in a && 'point' in b) return (t) => hyperbolic.along(a.point, b.point, t)
  if ('point' in a && 'ideal' in b) return (t) => toIdeal(a.point, b.ideal, t * FAR)
  if ('ideal' in a && 'point' in b) return (t) => toIdeal(b.point, a.ideal, (1 - t) * FAR)
  const [m, n] = [(a as { ideal: Vec3 }).ideal, (b as { ideal: Vec3 }).ideal]
  const [middle] = betweenIdeals(m, n)
  return (t) => toIdeal(middle, t < 0.5 ? m : n, Math.abs(2 * t - 1) * FAR)
}

/** An ordinary point that stands for an ideal one in a drawing */
export const standIn = (n: Vec3): Vec3 => [
  Math.sinh(FAR) * n[0],
  Math.sinh(FAR) * n[1],
  Math.cosh(FAR),
]

/**
 * A curve that turns less than any circle and is not a line. A horocycle is what a circle becomes
 * as its centre goes to infinity; an equidistant holds the points at one distance from a line, on
 * one side of it. Both are sections of the hyperboloid by a plane ⟨p, normal⟩ = level.
 */
export type Cycle =
  /** normal: the ideal centre, so long that the level is −1 */
  | { shape: 'horocycle'; normal: Vec3; level: number; from: Vec3 }
  /** normal: the unit normal of the line; a and b on the line; distance from it, signed as normal */
  | { shape: 'equidistant'; normal: Vec3; level: number; a: Vec3; b: Vec3; distance: number }

export function horocycle(centre: Vec3, through: Vec3): Cycle {
  return {
    shape: 'horocycle',
    normal: times(-1 / lorentz(centre, through), centre),
    level: -1,
    from: through,
  }
}

export function equidistant(a: Vec3, b: Vec3, through: Vec3): Cycle {
  const g = cross(a, b)
  const n: Vec3 = [g[0], g[1], -g[2]]
  const normal = times(1 / Math.sqrt(lorentz(n, n)), n)
  const level = lorentz(through, normal)
  return { shape: 'equidistant', normal, level, a, b, distance: Math.asinh(level) }
}

/** The curve as a function of a parameter, from −∞ to ∞: at s it is about 2s away from where it begins */
export function cycleAt(c: Cycle): (s: number) => Vec3 {
  if (c.shape === 'horocycle') {
    // p + s w + s²/2 n, with w the tangent at p: s is the length along the horocycle
    const toward = tangentTo(c.from, c.normal)
    const g = cross(c.from, toward)
    const w: Vec3 = [g[0], g[1], -g[2]]
    return (u) => {
      const s = Math.sinh(u)
      return onSheet(plus(plus(c.from, s, w), (s * s) / 2, c.normal))
    }
  }
  const d = hyperbolic.distance(c.a, c.b)
  return (s) =>
    onSheet(
      plus(
        times(Math.cosh(c.distance), hyperbolic.along(c.a, c.b, (2 * s) / d)),
        c.level,
        c.normal,
      ),
    )
}

/** The point of the curve nearest to another one */
export function nearestOnCycle(c: Cycle, p: Vec3): Vec3 {
  if (c.shape === 'horocycle') return toIdeal(p, c.normal, Math.log(-lorentz(p, c.normal)))
  // The foot on the line, then up to the curve
  const h = lorentz(p, c.normal)
  const foot = onSheet(times(1 / Math.sqrt(1 + h * h), plus(p, -h, c.normal)))
  return onSheet(plus(times(Math.cosh(c.distance), foot), c.level, c.normal))
}

/** The curve, to find where it meets another */
export const sectionOf = (c: Cycle): Curve<Vec3> => ({
  kind: 'section',
  normal: c.normal,
  level: c.level,
})
