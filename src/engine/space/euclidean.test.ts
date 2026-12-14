import { describe, expect, it } from 'vitest'
import { point, type Point } from '../plane.ts'
import { euclidean as E } from './euclidean.ts'
import { circleThrough, line } from './space.ts'

// Figures with known answers, worked out by hand, so they can be checked without the code.

const near = (p: Point | undefined, x: number, y: number) => {
  expect(p).toBeDefined()
  expect(p!.x).toBeCloseTo(x, 12)
  expect(p!.y).toBeCloseTo(y, 12)
}

describe('the Euclidean plane', () => {
  it('reads and writes the coordinates of a lesson as they are', () => {
    expect(E.fromScene([2, -3])).toEqual(point(2, -3))
    expect(E.toScene(point(2, -3))).toEqual([2, -3])
    expect(E.project(point(2, -3))).toEqual([2, -3])
    expect(E.curvature).toBe(0)
  })

  it('builds I.1 on AB from (0, 0) to (1, 0): C is at (1/2, √3/2), above AB', () => {
    const a = point(0, 0)
    const b = point(1, 0)
    const [c, below] = E.meet(circleThrough(E, a, b), circleThrough(E, b, a))
    near(c, 0.5, Math.sqrt(3) / 2)
    near(below, 0.5, -Math.sqrt(3) / 2)
    expect(E.distance(a, c!)).toBeCloseTo(1, 15)
    expect(E.angle(a, b, c!)).toBeCloseTo(Math.PI / 3, 15)
  })

  it('extends a segment (Postulate 2): from (0, 0) through (2, 1), at twice the length', () => {
    near(E.along(point(0, 0), point(2, 1), 2), 4, 2)
    near(E.along(point(0, 0), point(2, 1), 0.5), 1, 0.5)
  })

  it('meets two lines at one point, and parallel lines nowhere', () => {
    near(E.meet(line(point(0, 0), point(2, 2)), line(point(0, 2), point(2, 0)))[0], 1, 1)
    expect(E.meet(line(point(0, 0), point(1, 0)), line(point(0, 1), point(1, 1)))).toEqual([])
  })

  it('meets a line and a circle in order along the line', () => {
    // The x-axis from left to right, the circle of radius 5 about the origin
    const [first, second] = E.meet(line(point(-10, 0), point(10, 0)), {
      kind: 'circle',
      center: point(0, 0),
      radius: 5,
    })
    near(first, -5, 0)
    near(second, 5, 0)
    // A tangent line touches once; a line far away misses
    expect(
      E.meet(line(point(-1, 5), point(1, 5)), circleThrough(E, point(0, 0), point(5, 0))),
    ).toHaveLength(1)
    expect(
      E.meet(line(point(-1, 6), point(1, 6)), circleThrough(E, point(0, 0), point(5, 0))),
    ).toEqual([])
  })

  it('measures the 3-4-5 triangle: area 6, right angle at the corner', () => {
    const [a, b, c] = [point(0, 0), point(3, 0), point(3, 4)]
    expect(E.area(a, b, c)).toBe(6)
    expect(E.angle(b, a, c)).toBeCloseTo(Math.PI / 2, 15)
    expect(E.side(a, b, c)).toBeGreaterThan(0)
    expect(E.side(a, c, b)).toBeLessThan(0)
  })

  it('moves the plane: a quarter turn, a reflection, a half-turn and a translation', () => {
    const o = point(0, 0)
    near(E.apply(E.rotation(o, Math.PI / 2), point(1, 0)), 0, 1)
    near(E.apply(E.rotation(point(1, 1), Math.PI), point(2, 1)), 0, 1)
    near(E.apply(E.reflection(o, point(1, 0)), point(3, 2)), 3, -2)
    near(E.apply(E.reflection(o, point(1, 1)), point(3, 0)), 0, 3)
    near(E.apply(E.halfTurn(point(1, 1)), point(3, 2)), -1, 0)
    near(E.apply(E.translation(point(1, 1), point(4, 5)), point(0, 0)), 3, 4)
  })

  it('has no angle at a vertex that coincides with a side’s end', () => {
    expect(E.angle(point(1, 1), point(1, 1), point(2, 3))).toBeNaN()
  })
})
