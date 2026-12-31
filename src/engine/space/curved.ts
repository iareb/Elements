// The sphere and the hyperbolic plane behind the Space contract, with one set of formulas.
//
// A point is a vector p of ℝ³ with ⟨p, p⟩ = k: on the unit sphere (k = +1, the ordinary dot
// product) or on the upper sheet of the hyperboloid (k = −1, the Lorentz product
// x₁x₂ + y₁y₂ − t₁t₂, with t > 0). Lines are the sections of the surface by planes through
// the origin, circles its sections by other planes, isometries are 3×3 matrices that keep
// the product. The Poincaré disk, (x, y) / (1 + t), is how the hyperboloid is drawn, and
// where hyperbolic distances and angles are computed (see seenFrom).

import type { Curve, Space } from './space.ts'
import { apply, cross, det, dot, IDENTITY, multiply, type Mat3, type Vec3 } from './vec3.ts'

type K = 1 | -1

/**
 * Hyperbolic only: b seen from a, in the Poincaré disk, with a moved to the centre by a
 * Möbius map: (w − z) / (1 − z̄w). Its length is tanh(d/2) and its direction is the
 * direction from a toward b. Far from the centre these disk formulas lose precision like
 * e^R, while the same quantities from the hyperboloid's coordinates lose it like e^(2R).
 */
function seenFrom(a: Vec3, b: Vec3): [number, number] {
  const [zr, zi] = [a[0] / (1 + a[2]), a[1] / (1 + a[2])]
  const [wr, wi] = [b[0] / (1 + b[2]), b[1] / (1 + b[2])]
  const [dr, di] = [wr - zr, wi - zi]
  const [nr, ni] = [1 - (zr * wr + zi * wi), -(zr * wi - zi * wr)]
  const n = nr * nr + ni * ni
  return [(dr * nr + di * ni) / n, (di * nr - dr * ni) / n]
}

const TOLERANCE = 1e-12
const NAN: Vec3 = [Number.NaN, Number.NaN, Number.NaN]

function makeCurved(k: K): Space<Vec3> {
  const sphere = k === 1
  /** ⟨u, v⟩: dot product on the sphere, Lorentz product on the hyperboloid */
  const inner = (u: Vec3, v: Vec3) => u[0] * v[0] + u[1] * v[1] + k * u[2] * v[2]
  /** The vector g such that g · p = ⟨v, p⟩ */
  const lower = (v: Vec3): Vec3 => [v[0], v[1], k * v[2]]
  const C = sphere ? Math.cos : Math.cosh
  const S = sphere ? Math.sin : Math.sinh

  /** Brings a vector close to the surface back onto it. */
  function normalize(p: Vec3): Vec3 {
    if (sphere) {
      const n = Math.hypot(p[0], p[1], p[2])
      return [p[0] / n, p[1] / n, p[2] / n]
    }
    // Keep x and y, which carry the position, and recompute t
    return [p[0], p[1], Math.sqrt(1 + p[0] * p[0] + p[1] * p[1])]
  }

  function distance(a: Vec3, b: Vec3): number {
    if (sphere) return Math.atan2(Math.hypot(...cross(a, b)), dot(a, b))
    return 2 * Math.atanh(Math.hypot(...seenFrom(a, b)))
  }

  /** The unit tangent at a pointing toward b; undefined when b is a or (sphere) its antipode. */
  function tangent(a: Vec3, b: Vec3): Vec3 | undefined {
    const c = k * inner(a, b)
    const w: Vec3 = [b[0] - c * a[0], b[1] - c * a[1], b[2] - c * a[2]]
    const n = Math.sqrt(Math.max(0, inner(w, w)))
    if (!(n > (sphere ? TOLERANCE : 0))) return undefined
    return [w[0] / n, w[1] / n, w[2] / n]
  }

  /** The point at signed distance s from a along the unit tangent u. */
  const walk = (a: Vec3, u: Vec3, s: number): Vec3 => {
    const c = C(s)
    const si = S(s)
    return normalize([c * a[0] + si * u[0], c * a[1] + si * u[1], c * a[2] + si * u[2]])
  }

  function along(a: Vec3, b: Vec3, t: number): Vec3 {
    const d = distance(a, b)
    if (t === 0 || d === 0) return a
    if (t === 1) return b
    const u = tangent(a, b)
    return u ? walk(a, u, t * d) : NAN
  }

  function angle(v: Vec3, a: Vec3, b: Vec3): number {
    const da = distance(v, a)
    const db = distance(v, b)
    if (
      da === 0 ||
      db === 0 ||
      (sphere && Math.min(da, db, Math.PI - da, Math.PI - db) <= TOLERANCE)
    )
      return Number.NaN
    let p: [number, number], q: [number, number]
    if (sphere) {
      // The directions of a and b in an orthonormal frame at v: ⟨a, e⟩ is the component
      // of the tangent toward a, since ⟨v, e⟩ = 0
      const [e1, e2] = frame(v)
      p = [inner(a, e1), inner(a, e2)]
      q = [inner(b, e1), inner(b, e2)]
    } else {
      // The disk is conformal: the directions at v are those of a and b seen from v
      p = seenFrom(v, a)
      q = seenFrom(v, b)
    }
    return Math.abs(Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1]))
  }

  /** Signed position of p along the line from a toward b, measured from a. */
  function lineParameter(a: Vec3, b: Vec3, p: Vec3): number {
    const u = tangent(a, b)
    if (!u) return Number.NaN
    return sphere ? Math.atan2(inner(p, u), inner(p, a)) : Math.asinh(inner(p, u))
  }

  /** A curve as a plane of ℝ³: g · p = h. */
  function plane(c: Curve<Vec3>): { g: Vec3; h: number } {
    if (c.kind === 'line') {
      const g = cross(c.a, c.b)
      const n = Math.hypot(...g)
      return { g: [g[0] / n, g[1] / n, g[2] / n], h: 0 }
    }
    if (c.kind === 'section') return { g: lower(c.normal), h: c.level }
    // Circle: ⟨p, c⟩ = cos r on the sphere, −cosh r on the hyperboloid
    return { g: lower(c.center), h: k * C(c.radius) }
  }

  /**
   * Far from the centre this loses precision like e^(2R): 1e-10 at R = 7, the edge of a
   * drawn disk. Moving the figure to the centre first does not help, since the move
   * itself costs as much.
   */
  function meet(c1: Curve<Vec3>, c2: Curve<Vec3>): Vec3[] {
    const { g: g1, h: h1 } = plane(c1)
    const { g: g2, h: h2 } = plane(c2)
    // The two planes meet in the line p0 + s·d of ℝ³
    const d = cross(g1, g2)
    const dd = dot(d, d)
    if (dd <= TOLERANCE * TOLERANCE * dot(g1, g1) * dot(g2, g2)) return []
    const x1 = cross(g2, d)
    const x2 = cross(g1, d)
    const p0: Vec3 = [
      (h1 * x1[0] - h2 * x2[0]) / dd,
      (h1 * x1[1] - h2 * x2[1]) / dd,
      (h1 * x1[2] - h2 * x2[2]) / dd,
    ]
    // ⟨p0 + s d, p0 + s d⟩ = k
    const qa = inner(d, d)
    const qb = inner(p0, d)
    const qc = inner(p0, p0) - k
    let roots: number[]
    if (Math.abs(qa) <= TOLERANCE * dd) roots = qb === 0 ? [] : [-qc / (2 * qb)]
    else {
      const disc = qb * qb - qa * qc
      // On the unit sphere allow roundoff in the squared norm of the line's closest point.
      const tol = sphere
        ? 8 * Number.EPSILON * dd * Math.max(1, dot(p0, p0))
        : (1e-18 * qa * qa) / dd
      if (disc < -tol) roots = []
      else if (disc <= tol) roots = [-qb / qa]
      else {
        // The stable form: no cancellation between −qb and the root
        const q = -(qb + Math.sign(qb || 1) * Math.sqrt(disc))
        roots = [q / qa, qc / q]
      }
    }
    let points = roots
      .map((s): Vec3 => [p0[0] + s * d[0], p0[1] + s * d[1], p0[2] + s * d[2]])
      .filter((p) => sphere || p[2] > 0)
      .map(normalize)
    if (points.length === 2 && distance(points[0]!, points[1]!) <= 1e-9) points = [points[0]!]
    return order(c1, c2, points)
  }

  function order(c1: Curve<Vec3>, c2: Curve<Vec3>, points: Vec3[]): Vec3[] {
    if (points.length < 2) return points
    if (c1.kind === 'circle' && c2.kind === 'circle')
      return points.sort((p, q) => side(c1.center, c2.center, q) - side(c1.center, c2.center, p))
    const l = c1.kind === 'line' ? c1 : c2
    if (l.kind !== 'line') return points
    const key = (p: Vec3) => lineParameter(l.a, l.b, p)
    // Two lines on the sphere meet in two antipodal points: the one nearer to a first
    if (sphere && c1.kind === 'line' && c2.kind === 'line')
      return points.sort((p, q) => Math.abs(key(p)) - Math.abs(key(q)))
    return points.sort((p, q) => key(p) - key(q))
  }

  const side = (a: Vec3, b: Vec3, p: Vec3) => det(a, b, p)

  /** An orthonormal frame at c: two unit tangents, the second to the left of the first. */
  function frame(c: Vec3): [Vec3, Vec3] {
    if (!sphere) {
      // The first two columns of the Lorentz boost that takes the centre to c: exact, with
      // no cancellation however far c is
      const [x, y, t] = c
      const q = 1 / (1 + t)
      return [
        [1 + x * x * q, x * y * q, x],
        [x * y * q, 1 + y * y * q, y],
      ]
    }
    const axis: Vec3 = Math.abs(c[0]) <= Math.abs(c[1]) ? [1, 0, 0] : [0, 1, 0]
    const e1 = tangent(c, axis) ?? tangent(c, [0, 0, 1])!
    const e2raw = lower(cross(c, e1))
    const n = Math.sqrt(inner(e2raw, e2raw))
    return [e1, [e2raw[0] / n, e2raw[1] / n, e2raw[2] / n]]
  }

  /** The matrix of p ↦ Σ coefficient · x ⟨y, p⟩ */
  function sumOfProducts(terms: [number, Vec3, Vec3][]): Mat3 {
    const m = [0, 0, 0, 0, 0, 0, 0, 0, 0]
    for (const [coefficient, x, y] of terms) {
      const g = lower(y)
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) m[3 * i + j]! += coefficient * x[i]! * g[j]!
    }
    return m as unknown as Mat3
  }

  function rotation(c: Vec3, theta: number): Mat3 {
    const [e1, e2] = frame(c)
    const cos = Math.cos(theta)
    const sin = Math.sin(theta)
    return sumOfProducts([
      [k, c, c],
      [cos, e1, e1],
      [cos, e2, e2],
      [sin, e2, e1],
      [-sin, e1, e2],
    ])
  }

  const halfTurn = (c: Vec3) => rotation(c, Math.PI)

  /**
   * Hyperbolic only: the Lorentz boost that slides the centre to p along their line, and
   * its inverse. Closed forms whose entries grow like e^R, not e^(2R) as a product would.
   */
  function boost(p: Vec3, inverse = false): Mat3 {
    const [x, y, t] = p
    const q = 1 / (1 + t)
    const s = inverse ? -1 : 1
    return [1 + x * x * q, x * y * q, s * x, x * y * q, 1 + y * y * q, s * y, s * x, s * y, t]
  }

  /** Slides the space along the geodesic from one point to another, so that from goes to to. */
  function translation(from: Vec3, to: Vec3): Mat3 {
    // Also when they differ by rounding only, too near for a direction. Antipodes have none either,
    // but no single way leads from one to the other
    const d = distance(from, to)
    if (d === 0 || (d < 1 && !tangent(from, to))) return IDENTITY
    // Sphere: two half-turns, about from and about the midpoint
    if (sphere) return multiply(halfTurn(along(from, to, 0.5)), halfTurn(from))
    // Hyperbolic: move from to the centre, slide the centre to where to went, move back
    const q = applyN(boost(from, true), to)
    return multiply(boost(from), multiply(boost(q), boost(from, true)))
  }

  const applyN = (m: Mat3, p: Vec3) => normalize(apply(m, p))

  return {
    kind: sphere ? 'spherical' : 'hyperbolic',
    curvature: k,
    fromScene: ([x, y]) => {
      if (sphere) {
        const lat = (x * Math.PI) / 180
        const lon = (y * Math.PI) / 180
        return [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)]
      }
      const r2 = x * x + y * y
      return normalize([(2 * x) / (1 - r2), (2 * y) / (1 - r2), (1 + r2) / (1 - r2)])
    },
    toScene: (p) =>
      sphere
        ? [
            (Math.asin(Math.max(-1, Math.min(1, p[2]))) * 180) / Math.PI,
            (Math.atan2(p[1], p[0]) * 180) / Math.PI,
          ]
        : [p[0] / (1 + p[2]), p[1] / (1 + p[2])],
    project: (p) => (sphere ? p : [p[0] / (1 + p[2]), p[1] / (1 + p[2])]),
    distance,
    along,
    angle,
    side,
    area: (a, b, c) => {
      const sum = angle(a, b, c) + angle(b, c, a) + angle(c, a, b)
      // Girard on the sphere (the excess), the defect on the hyperbolic plane
      return sphere ? sum - Math.PI : Math.PI - sum
    },
    meet,
    apply: applyN,
    halfTurn,
    rotation,
    translation,
    reflection: (a, b) => {
      const g = cross(a, b)
      const n = lower(g) // ⟨n, p⟩ = g · p
      const nn = inner(n, n)
      return sumOfProducts([
        [1, [1, 0, 0], [1, 0, 0]],
        [1, [0, 1, 0], [0, 1, 0]],
        [k, [0, 0, 1], [0, 0, 1]],
        [-2 / nn, n, n],
      ])
    },
    random: (next) => {
      const phi = 2 * Math.PI * next()
      if (sphere) {
        const z = 2 * next() - 1
        const r = Math.sqrt(1 - z * z)
        return [r * Math.cos(phi), r * Math.sin(phi), z]
      }
      // Up to radius 0.9 of the disk: hyperbolic distance 2 artanh 0.9 from the centre
      const s = next() * 2 * Math.atanh(0.9)
      return [Math.sinh(s) * Math.cos(phi), Math.sinh(s) * Math.sin(phi), Math.cosh(s)]
    },
  }
}

/** The closest point on a great circle, undefined if the circle or the foot is not unique. */
export function nearestOnGreatCircle(a: Vec3, b: Vec3, p: Vec3): Vec3 | undefined {
  const normal = cross(a, b)
  const length = Math.hypot(...normal)
  if (length <= TOLERANCE) return undefined
  if (Math.abs(dot(normal, p)) <= TOLERANCE * length) return p
  const foot = cross(cross(normal, p), normal)
  const norm = Math.hypot(...foot)
  if (norm <= TOLERANCE * length * length) return undefined
  return [foot[0] / norm, foot[1] / norm, foot[2] / norm]
}

export const sphere = makeCurved(1)
export const hyperbolic = makeCurved(-1)
