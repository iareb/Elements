import { describe, expect, it } from 'vitest'
import { seededRandom } from '../random.ts'
import { hyperbolic, sphere } from './curved.ts'
import { euclidean } from './euclidean.ts'
import { circleThrough, line, type Space } from './space.ts'
import type { Vec3 } from './vec3.ts'

// The laws every space keeps, checked on random figures in the plane, on the sphere and in
// the hyperbolic plane (points kept on the hyperboloid, drawn in the Poincaré disk).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySpace = Space<any>
const SPACES: [string, AnySpace][] = [
  ['plane', euclidean],
  ['sphere', sphere],
  ['hyperbolic plane', hyperbolic],
]
const RUNS = 1000

/** Relative closeness, with lengths of order 1 as the floor */
const close = (a: number, b: number, tol = 1e-9) =>
  Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b))

/** Random triangles with no angle under 5° and, on the sphere, sides under 3 */
function* triangles<P>(space: Space<P>, count: number, seed = 1) {
  const next = seededRandom(seed)
  let made = 0
  while (made < count) {
    const [a, b, c] = [space.random(next), space.random(next), space.random(next)]
    const angles = [space.angle(a, b, c), space.angle(b, c, a), space.angle(c, a, b)]
    const sides = [space.distance(a, b), space.distance(b, c), space.distance(c, a)]
    if (angles.some((x) => !(x > (5 * Math.PI) / 180))) continue
    if (space.kind === 'spherical' && sides.some((s) => s > 3)) continue
    made++
    yield [a, b, c] as const
  }
}

/**
 * The area of a geodesic triangle without its angles: split it into 4ⁿ triangles by the
 * midpoints of the sides, add their areas by Heron's formula on their geodesic sides,
 * then cancel the leading error between n and n + 1 (Richardson).
 */
function integratedArea<P>(space: Space<P>, a: P, b: P, c: P, n = 6): number {
  const heron = (x: P, y: P, z: P) => {
    const [p, q, r] = [space.distance(x, y), space.distance(y, z), space.distance(z, x)].sort(
      (u, v) => v - u,
    ) as [number, number, number]
    // Kahan's form, accurate for thin triangles
    const s = (p + (q + r)) * (r - (p - q)) * (r + (p - q)) * (p + (q - r))
    return Math.sqrt(Math.max(0, s)) / 4
  }
  const sum = (x: P, y: P, z: P, depth: number): number => {
    if (depth === 0) return heron(x, y, z)
    const xy = space.along(x, y, 0.5)
    const yz = space.along(y, z, 0.5)
    const zx = space.along(z, x, 0.5)
    return (
      sum(x, xy, zx, depth - 1) +
      sum(xy, y, yz, depth - 1) +
      sum(zx, yz, z, depth - 1) +
      sum(xy, yz, zx, depth - 1)
    )
  }
  const coarse = sum(a, b, c, n)
  const fine = sum(a, b, c, n + 1)
  return (4 * fine - coarse) / 3
}

describe.each(SPACES)('the %s', (_, space) => {
  it('has a distance: zero on a point, symmetric, with the triangle inequality', () => {
    const next = seededRandom(2)
    for (let i = 0; i < RUNS; i++) {
      const [a, b, c] = [space.random(next), space.random(next), space.random(next)]
      expect(space.distance(a, a)).toBe(0)
      expect(close(space.distance(a, b), space.distance(b, a))).toBe(true)
      expect(space.distance(a, c)).toBeLessThanOrEqual(
        space.distance(a, b) + space.distance(b, c) + 1e-9,
      )
    }
  })

  it('walks along a geodesic at the right distance, without leaving it', () => {
    const next = seededRandom(3)
    for (let i = 0; i < RUNS; i++) {
      const [a, b] = [space.random(next), space.random(next)]
      const d = space.distance(a, b)
      if (space.kind === 'spherical' && d > 3) continue
      const t = 0.05 + next() * 1.45
      // On the sphere a geodesic closes after 2π, and distances stop at π
      if (space.kind === 'spherical' && t * d > 3) continue
      const p = space.along(a, b, t)
      expect(close(space.distance(a, p), t * d, 1e-8)).toBe(true)
      expect(close(space.distance(space.along(a, b, 1), b), 0, 1e-8)).toBe(true)
      // p lies on the ray from a through b
      if (d > 1e-6) expect(space.angle(a, b, p)).toBeLessThan(1e-6)
    }
  })

  it('keeps distances and angles under translations, rotations and reflections', () => {
    const next = seededRandom(4)
    for (let i = 0; i < RUNS; i++) {
      const [a, b, c, f, t] = Array.from({ length: 5 }, () => space.random(next))
      const moves = [
        space.translation(f, t),
        space.rotation(f, (next() - 0.5) * 2 * Math.PI),
        space.reflection(f, t),
        space.halfTurn(t),
      ]
      for (const m of moves) {
        const [a2, b2, c2] = [space.apply(m, a), space.apply(m, b), space.apply(m, c)]
        expect(close(space.distance(a2, b2), space.distance(a, b), 1e-8)).toBe(true)
        expect(close(space.angle(a2, b2, c2), space.angle(a, b, c), 1e-7)).toBe(true)
      }
      if (space.kind === 'spherical' && space.distance(f, t) > 3) continue
      expect(space.distance(space.apply(space.translation(f, t), f), t)).toBeLessThan(1e-8)
    }
  })

  it('turns to the left for a positive angle, and reflects to the other side', () => {
    const next = seededRandom(5)
    for (let i = 0; i < RUNS; i++) {
      const [c, p, q] = [space.random(next), space.random(next), space.random(next)]
      const theta = 0.1 + next() * 2.9
      const r = space.apply(space.rotation(c, theta), p)
      expect(close(space.angle(c, p, r), theta, 1e-7)).toBe(true)
      expect(space.side(c, p, r)).toBeGreaterThan(0)
      const s = space.apply(space.reflection(c, p), q)
      expect(Math.sign(space.side(c, p, s))).toBe(-Math.sign(space.side(c, p, q)))
    }
  })

  it('finds where lines and circles meet, on both curves, in the stated order', () => {
    const next = seededRandom(6)
    let found = 0
    for (let i = 0; i < RUNS; i++) {
      const [a, b, c, d] = Array.from({ length: 4 }, () => space.random(next))
      // On the sphere, radii under π/2 (a radius r and 2π − r give the same circle)
      const scale =
        space.kind === 'spherical' ? Math.min(space.distance(a, b), 1) : space.distance(a, b)
      const r1 = scale * (0.5 + next())
      const r2 = scale * (0.5 + next())
      const c1 = { kind: 'circle' as const, center: a, radius: r1 }
      const c2 = { kind: 'circle' as const, center: b, radius: r2 }
      const onCircle = (p: unknown, center: unknown, r: number) =>
        close(space.distance(center, p), r, 1e-7)
      // A point is on a line when the reflection in the line leaves it where it is
      const onLine = (p: unknown, x: unknown, y: unknown) =>
        space.distance(p, space.apply(space.reflection(x, y), p)) < 1e-7

      const cc = space.meet(c1, c2)
      for (const p of cc) expect(onCircle(p, a, r1) && onCircle(p, b, r2)).toBe(true)
      if (cc.length === 2) expect(space.side(a, b, cc[0])).toBeGreaterThan(0)

      const lc = space.meet(line(c, d), c1)
      for (const p of lc) expect(onLine(p, c, d) && onCircle(p, a, r1)).toBe(true)

      const ll = space.meet(line(a, b), line(c, d))
      for (const p of ll) expect(onLine(p, a, b) && onLine(p, c, d)).toBe(true)
      found += cc.length + lc.length + ll.length
    }
    expect(found).toBeGreaterThan(RUNS)
  })

  it('builds the equilateral triangle of I.1', () => {
    const next = seededRandom(7)
    for (let i = 0; i < RUNS; i++) {
      const [a, b] = [space.random(next), space.random(next)]
      // On the sphere the two circles meet only while AB ≤ 120°: kept for its own test
      if (space.kind === 'spherical' && space.distance(a, b) > 2) continue
      const [c] = space.meet(circleThrough(space, a, b), circleThrough(space, b, a))
      const ab = space.distance(a, b)
      expect(close(space.distance(a, c), ab, 1e-8)).toBe(true)
      expect(close(space.distance(b, c), ab, 1e-8)).toBe(true)
      expect(space.side(a, b, c)).toBeGreaterThan(0)
    }
  })

  it('has triangles whose area matches the integrated area', () => {
    for (const [a, b, c] of triangles(space, 20)) {
      const area = space.area(a, b, c)
      expect(close(area, integratedArea(space, a, b, c), 1e-6)).toBe(true)
    }
  })
})

describe('the angle sum', () => {
  const sum = <P>(space: Space<P>, [a, b, c]: readonly [P, P, P]) =>
    space.angle(a, b, c) + space.angle(b, c, a) + space.angle(c, a, b)

  it('is π in the plane, more on the sphere, less in the hyperbolic plane', () => {
    for (const t of triangles(euclidean, RUNS)) expect(close(sum(euclidean, t), Math.PI)).toBe(true)
    for (const t of triangles(sphere, RUNS)) expect(sum(sphere, t)).toBeGreaterThan(Math.PI)
    for (const t of triangles(hyperbolic, RUNS)) expect(sum(hyperbolic, t)).toBeLessThan(Math.PI)
  })
})

describe('I.1 on the sphere', () => {
  it('fails when AB is more than 120°: the two circles do not meet', () => {
    const a = sphere.fromScene([0, 0])
    const at = (degrees: number) => sphere.fromScene([0, degrees])
    const meets = (degrees: number) =>
      sphere.meet(circleThrough(sphere, a, at(degrees)), circleThrough(sphere, at(degrees), a))
        .length
    expect(meets(119)).toBe(2)
    expect(meets(119.999)).toBe(2)
    expect(meets(120.001)).toBe(0)
    expect(meets(121)).toBe(0)
  })
})

describe('scene coordinates', () => {
  it('go and come back unchanged', () => {
    expect(sphere.toScene(sphere.fromScene([30, -45])).map((x) => +x.toFixed(12))).toEqual([
      30, -45,
    ])
    expect(
      hyperbolic.toScene(hyperbolic.fromScene([0.5, -0.25])).map((x) => +x.toFixed(12)),
    ).toEqual([0.5, -0.25])
  })

  it('put the hyperbolic plane on the hyperboloid, the sphere on the unit sphere', () => {
    const p = hyperbolic.fromScene([0.6, 0.3])
    expect(close(p[0] * p[0] + p[1] * p[1] - p[2] * p[2], -1, 1e-12)).toBe(true)
    const q: Vec3 = sphere.fromScene([10, 20])
    expect(close(Math.hypot(...q), 1, 1e-15)).toBe(true)
  })
})

describe('precision of the hyperbolic plane far from the centre', () => {
  // An equilateral triangle of side 1 at the centre, moved out to distance R
  const o = hyperbolic.fromScene([0, 0])
  const out = (r: number): Vec3 => [Math.sinh(r), 0, Math.cosh(r)]
  const a = o
  const b = hyperbolic.apply(hyperbolic.translation(o, out(1)), o)
  const [c] = hyperbolic.meet(circleThrough(hyperbolic, a, b), circleThrough(hyperbolic, b, a))

  // One pixel from the edge of a disk 800 px wide is at R ≈ 6.7
  it('keeps sides and angles to 1e-9 up to distance 7, the edge of the drawn disk', () => {
    for (let r = 1; r <= 7; r++) {
      const m = hyperbolic.rotation(o, r)
      const t = hyperbolic.translation(o, out(r))
      const [a2, b2, c2] = [a, b, c!].map((p) => hyperbolic.apply(t, hyperbolic.apply(m, p)))
      expect(Math.abs(hyperbolic.distance(a2!, b2!) - 1)).toBeLessThan(1e-9)
      expect(Math.abs(hyperbolic.distance(b2!, c2!) - 1)).toBeLessThan(1e-9)
      expect(Math.abs(hyperbolic.area(a2!, b2!, c2!) - hyperbolic.area(a, b, c!))).toBeLessThan(
        1e-9,
      )
    }
  })

  it('keeps a triangle intact after 10,000 small drags', () => {
    const next = seededRandom(8)
    let [p, q, s] = [a, b, c!]
    for (let i = 0; i < 10_000; i++) {
      const to = hyperbolic.random(next)
      const step = hyperbolic.translation(p, hyperbolic.along(p, to, 0.05))
      ;[p, q, s] = [p, q, s].map((x) => hyperbolic.apply(step, x)) as [Vec3, Vec3, Vec3]
    }
    expect(Math.abs(hyperbolic.distance(p, q) - 1)).toBeLessThan(1e-9)
    expect(Math.abs(hyperbolic.distance(q, s) - 1)).toBeLessThan(1e-9)
  })
})
