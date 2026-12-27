import { describe, expect, it } from 'vitest'
import { litBy, nearestOnRing, onRing, raysOf, ringIn, sightedOnRing } from './conic.ts'
import { add, heightOver, isInside, minus, norm, pierce, planeOf } from './solid.ts'
import { cross, dot, type Vec3 } from './vec3.ts'

// A lamp 1 above a ring of radius 3/4: the rays go down 4 for every 3 they go out
const lamp: Vec3 = [0, 0, 3]
const level = planeOf([
  [-1, -1, 2],
  [1, -1, 2],
  [1, 1, 2],
])!
const ring = ringIn(level, [0, 0, 2], [0.75, 0, 2])!

/** A sheet through (1, 0, 1.2) that goes up `rise` for each 1 to the right */
const board = (rise: number, half = 40): Vec3[] => {
  const n = Math.hypot(1, rise)
  const u: Vec3 = [1 / n, 0, rise / n]
  const at = (a: number, y: number) => add([1, y, 1.2], u, a)
  return [at(-half, -half), at(half, -half), at(half, half), at(-half, half)]
}
/** The conic through five points, as the coefficients of x², xy, y², x, y, 1: B² − 4AC tells its kind */
const kindOf = (corners: Vec3[], both = false) => {
  const s = planeOf(corners)!
  const u = minus(corners[1]!, corners[0]!)
  const a: Vec3 = [u[0] / norm(u), u[1] / norm(u), u[2] / norm(u)]
  const b = cross(s.normal, a)
  const all = litBy(ring, lamp, corners, both).arcs.flat()
  const flat = all.map((p) => [dot(minus(p, [1, 0, 1.2]), a), dot(minus(p, [1, 0, 1.2]), b)])
  const row = ([x, y]: number[]) => [x! * x!, x! * y!, y! * y!, x!, y!, 1]
  const near = flat.filter(([x, y]) => Math.hypot(x!, y!) < 6)
  const m = [0, 1, 2, 3, 4].map((i) => row(near[Math.floor((i * near.length) / 5)]!))
  for (let c = 0; c < 5; c++) {
    const best = m.slice(c).reduce((p, r) => (Math.abs(r[c]!) > Math.abs(p[c]!) ? r : p))
    m.splice(m.indexOf(best), 1)
    m.splice(c, 0, best)
    for (const r of m) {
      if (r === best) continue
      const k = r[c]! / best[c]!
      best.forEach((v, i) => (r[i]! -= k * v))
    }
  }
  const k = [...m.map((r, i) => -r[5]! / r[i]!), 1]
  const off = Math.max(
    ...near.map((p) => {
      const terms = row(p).map((v, i) => v * k[i]!)
      return Math.abs(terms.reduce((x, y) => x + y)) / Math.max(...terms.map(Math.abs))
    }),
  )
  return { off, kind: k[1]! ** 2 - 4 * k[0]! * k[2]! }
}

describe('the shadow of a circle', () => {
  it('is a circle on a sheet parallel to it', () => {
    const { arcs, lit } = litBy(ring, lamp, board(0))
    expect(arcs).toHaveLength(1)
    expect(norm(minus(arcs[0]![0]!, arcs[0]!.at(-1)!))).toBeLessThan(1e-9)
    for (const p of arcs[0]!) expect(Math.hypot(p[0], p[1])).toBeCloseTo(1.35, 9)
    expect(lit).toHaveLength(1)
  })

  it('is on the sheet, on its rays and within its edges', () => {
    for (const rise of [0.5, 4 / 3, 3]) {
      const corners = board(rise, 3)
      const s = planeOf(corners)!
      for (const p of litBy(ring, lamp, corners, true).arcs.flat()) {
        expect(Math.abs(heightOver(s, p))).toBeLessThan(1e-9)
        expect(
          isInside(
            corners.map((c) => add([1, 0, 1.2], minus(c, [1, 0, 1.2]), 1.0001)),
            s,
            p,
          ),
        ).toBe(true)
        expect(norm(minus(pierce(lamp, p, level)!, ring.center))).toBeCloseTo(0.75, 9)
      }
    }
  })

  it('is an ellipse, a parabola or a hyperbola, as the sheet rises less, as much or more than the rays', () => {
    for (const [rise, sign] of [
      [0.4, -1],
      [1, -1],
      [4 / 3, 0],
      [2, 1],
      [50, 1],
    ] as const) {
      const { off, kind } = kindOf(board(rise))
      expect(off).toBeLessThan(1e-6)
      if (sign === 0) expect(Math.abs(kind)).toBeLessThan(1e-6)
      else expect(Math.sign(kind)).toBe(sign)
    }
    // The rays drawn backwards add the other branch of one same hyperbola
    expect(kindOf(board(50), true).off).toBeLessThan(1e-6)
    expect(litBy(ring, lamp, board(50), true).arcs).toHaveLength(2)
    expect(litBy(ring, lamp, board(0.4), true).arcs).toHaveLength(1)
  })

  it('has rays that stop at the sheet', () => {
    const rays = raysOf(ring, lamp, board(0), 12)
    expect(rays).toHaveLength(12)
    for (const [a, b] of rays) {
      expect(a).toEqual(lamp)
      expect(b[2]).toBeCloseTo(1.2, 9)
    }
    expect(raysOf(ring, lamp, board(50, 3), 12, true)).toHaveLength(24)
  })

  it('keeps a point on the ring', () => {
    expect(norm(minus(nearestOnRing(ring, [0, 5, 7]), [0, 0.75, 2]))).toBeLessThan(1e-9)
    expect(nearestOnRing(ring, [0, 0, 2])).toEqual(onRing(ring, 0))
    const p = sightedOnRing(ring, [
      [-3, 0, 9],
      [-3, 0, 0],
    ])!
    expect(norm(minus(p, [-0.75, 0, 2]))).toBeLessThan(1e-9)
    expect(sightedOnRing(ring, [lamp, [1, 1, 3]])).toBeUndefined()
  })
})
