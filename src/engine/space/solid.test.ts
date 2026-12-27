import { describe, expect, it } from 'vitest'
import { seededRandom } from '../random.ts'
import {
  crease,
  footOn,
  heightOver,
  isFlat,
  minus,
  norm,
  pierce,
  planeOf,
  sighted,
  solid,
} from './solid.ts'
import { line } from './space.ts'
import { dot, type Vec3 } from './vec3.ts'

const each = (test: (p: () => Vec3) => void) => {
  const random = seededRandom(7)
  for (let i = 0; i < 1000; i++) test(() => solid.random(random))
}

describe('space', () => {
  it('goes through a sheet at a point of the line and of the sheet', () =>
    each((p) => {
      const [a, b, s] = [p(), p(), planeOf([p(), p(), p()])!]
      const x = pierce(a, b, s)!
      const size = 1 + norm(x)
      expect(Math.abs(heightOver(s, x)) / size).toBeLessThan(1e-9)
      expect(norm(minus(footOn(a, b, x), x)) / size).toBeLessThan(1e-6)
    }))

  it('finds the line two sheets share', () =>
    each((p) => {
      const [s, t] = [planeOf([p(), p(), p()])!, planeOf([p(), p(), p()])!]
      const [a, b] = crease(s, t, p())!
      expect(norm(minus(a, b))).toBeCloseTo(1, 9)
      for (const x of [a, b])
        for (const plane of [s, t])
          expect(Math.abs(heightOver(plane, x)) / (1 + norm(x))).toBeLessThan(1e-7)
    }))

  it('has no meeting of a line along a sheet, nor of parallel sheets', () => {
    const floor = planeOf([
      [0, 0, 0],
      [1, 0, 0],
      [0, 1, 0],
    ])!
    expect(pierce([0, 0, 1], [3, 2, 1], floor)).toBeUndefined()
    expect(crease(floor, { normal: [0, 0, 1], level: 4 }, [0, 0, 0])).toBeUndefined()
    expect(
      planeOf([
        [0, 0, 0],
        [1, 1, 1],
        [2, 2, 2],
      ]),
    ).toBeUndefined()
  })

  it('meets lines that cross, not lines that pass by', () =>
    each((p) => {
      const [a, b, c, d] = [p(), p(), p(), p()]
      const found = solid.meet(line(a, b), line(a, c))[0]!
      expect(norm(minus(found, a))).toBeLessThan(1e-6)
      expect(solid.meet(line(a, b), line(c, d))).toEqual([])
    }))

  it('tells a flat polygon from a bent one', () => {
    expect(
      isFlat([
        [0, 0, 0],
        [2, 0, 0],
        [2, 2, 1],
        [0, 2, 1],
      ]),
    ).toBe(true)
    expect(
      isFlat([
        [0, 0, 0],
        [2, 0, 0],
        [2, 2, 1],
        [0, 2, 0],
      ]),
    ).toBe(false)
  })

  it('puts what is seen on the sheet it is bound to', () => {
    const vertices: Vec3[] = [
      [0, 0, 0],
      [4, 0, 0],
      [4, 4, 0],
      [0, 4, 0],
    ]
    expect(
      sighted({ kind: 'polygon', vertices }, [
        [1, 1, 5],
        [1, 1, 4],
      ]),
    ).toEqual([1, 1, 0])
    // Past its edge, on the edge
    expect(
      sighted({ kind: 'polygon', vertices }, [
        [9, 1, 5],
        [9, 1, 4],
      ]),
    ).toEqual([4, 1, 0])
    const p = sighted({ kind: 'segment', from: [0, 0, 0], to: [0, 0, 3] }, [
      [5, 0, 1],
      [4, 0, 1],
    ])!
    expect(norm(minus(p, [0, 0, 1]))).toBeLessThan(1e-9)
  })

  it('measures lengths, angles and areas', () => {
    expect(solid.distance([0, 0, 0], [1, 2, 2])).toBe(3)
    expect(solid.angle([0, 0, 0], [1, 0, 0], [0, 0, 5])).toBeCloseTo(Math.PI / 2, 12)
    expect(solid.area([0, 0, 0], [3, 0, 0], [0, 0, 4])).toBe(6)
    expect(dot([1, 2, 3], [1, 1, 1])).toBe(6)
  })
})
