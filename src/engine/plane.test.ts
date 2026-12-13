import { describe, expect, it } from 'vitest'
import {
  angle,
  circleIntersections,
  circleThrough,
  cross,
  distance,
  point,
  type Point,
} from './plane.ts'
import { seededRandom } from './random.ts'

const RUNS = 1000

function randomPoint(random: () => number, size = 20): Point {
  return point((random() - 0.5) * size, (random() - 0.5) * size)
}

describe('distance and angle', () => {
  it('measures a 3-4-5 right triangle', () => {
    const a = point(0, 0)
    const b = point(3, 0)
    const c = point(3, 4)
    expect(distance(a, c)).toBe(5)
    expect(angle(b, a, c)).toBeCloseTo(Math.PI / 2, 15)
  })

  it('gives no angle when a side has zero length', () => {
    const a = point(1, 1)
    expect(angle(a, a, point(2, 2))).toBeNaN()
  })

  it('stays accurate for an angle close to a straight angle', () => {
    const tiny = 1e-9
    const value = angle(point(0, 0), point(-1, 0), point(1, tiny))
    expect(Math.PI - value).toBeCloseTo(tiny, 15)
  })

  // Proposition I.32 in the plane, measured on the figure (not a proof)
  it('adds the angles of a triangle up to two right angles', () => {
    const random = seededRandom(32)
    for (let i = 0; i < RUNS; i++) {
      const [a, b, c] = [randomPoint(random), randomPoint(random), randomPoint(random)]
      if (Math.abs(cross(a, b, c)) < 1e-3) continue // nearly degenerate: skip
      const sum = angle(a, b, c) + angle(b, c, a) + angle(c, a, b)
      expect(sum).toBeCloseTo(Math.PI, 9)
    }
  })
})

describe('circleIntersections', () => {
  it('finds no point when the circles are apart, nested or concentric', () => {
    const unit = { center: point(0, 0), radius: 1 }
    expect(circleIntersections(unit, { center: point(3, 0), radius: 1 })).toEqual([])
    expect(circleIntersections(unit, { center: point(0.1, 0), radius: 0.2 })).toEqual([])
    expect(circleIntersections(unit, { center: point(0, 0), radius: 2 })).toEqual([])
    expect(circleIntersections(unit, unit)).toEqual([])
  })

  it('finds one point when the circles touch', () => {
    const touching = circleIntersections(
      { center: point(0, 0), radius: 1 },
      { center: point(2, 0), radius: 1 },
    )
    expect(touching).toHaveLength(1)
    expect(touching[0]?.x).toBeCloseTo(1, 12)
    expect(touching[0]?.y).toBeCloseTo(0, 12)
  })

  it('puts the left point first, seen from the first center towards the second', () => {
    const [left, right] = circleIntersections(
      { center: point(0, 0), radius: 2 },
      { center: point(2, 0), radius: 2 },
    )
    expect(left?.y).toBeGreaterThan(0)
    expect(right?.y).toBeLessThan(0)
  })

  // Proposition I.1: the three sides of the constructed triangle are equal,
  // checked on random segments of every direction and length
  it('builds an equilateral triangle on any segment, as in I.1', () => {
    const random = seededRandom(1)
    for (let i = 0; i < RUNS; i++) {
      const a = randomPoint(random)
      const b = randomPoint(random)
      const ab = distance(a, b)
      if (ab < 1e-6) continue
      const [c] = circleIntersections(circleThrough(a, b), circleThrough(b, a))
      expect(c).toBeDefined()
      if (!c) continue
      expect(cross(a, b, c)).toBeGreaterThan(0)
      expect(Math.abs(distance(a, c) - ab) / ab).toBeLessThan(1e-12)
      expect(Math.abs(distance(b, c) - ab) / ab).toBeLessThan(1e-12)
    }
  })
})

describe('seededRandom', () => {
  it('repeats the same sequence for the same seed', () => {
    const first = seededRandom(7)
    const second = seededRandom(7)
    for (let i = 0; i < 10; i++) expect(first()).toBe(second())
  })
})
