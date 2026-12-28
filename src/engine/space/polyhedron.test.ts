import { describe, expect, it } from 'vitest'
import { angleOfRegular, bodyOf, countOf, fanOf, polyhedron, SOLIDS } from './polyhedron.ts'
import { heightOver, isFlat, minus, norm, planeOf } from './solid.ts'
import { cross, dot, type Vec3 } from './vec3.ts'

const FIVE = ['tetrahedron', 'cube', 'octahedron', 'dodecahedron', 'icosahedron'] as const
const O: Vec3 = [0, 0, 0]
const sidesOf = (f: readonly Vec3[]) => f.map((p, i) => norm(minus(f[(i + 1) % f.length]!, p)))
/** Whether two flat polygons without hollows, level with the ground, share more than an edge */
function overlap(a: readonly Vec3[], b: readonly Vec3[]): boolean {
  const apart = (p: readonly Vec3[], q: readonly Vec3[]) =>
    p.some((v, i) => {
      const d = minus(p[(i + 1) % p.length]!, v)
      const n: Vec3 = [d[1], -d[0], 0]
      const on = (ps: readonly Vec3[]) => ps.map((x) => dot(n, x))
      const [s, t] = [on(p), on(q)]
      return Math.max(...s) <= Math.min(...t) + 1e-9 || Math.max(...t) <= Math.min(...s) + 1e-9
    })
  return !apart(a, b) && !apart(b, a)
}

describe('solids with flat faces', () => {
  it('counts corners, sides and faces', () => {
    expect(Object.fromEntries(SOLIDS.map((n) => [n, countOf(n)]))).toEqual({
      tetrahedron: [4, 6, 4],
      cube: [8, 12, 6],
      octahedron: [6, 12, 8],
      dodecahedron: [20, 30, 12],
      icosahedron: [12, 30, 20],
      bipyramid: [5, 9, 6],
      pyramid: [5, 8, 5],
      prism: [6, 9, 5],
      'cut-cube': [10, 15, 7],
      ball: [60, 90, 32],
      frame: [16, 32, 16],
    })
  })

  it('gives V − E + F = 2 without a hole and 0 with one, also when the faces are cut up', () => {
    for (const n of SOLIDS)
      for (const split of [false, true]) {
        const [v, e, f] = countOf(n, split)
        expect(v - e + f, n).toBe(n === 'frame' ? 0 : 2)
        if (split) expect(2 * e).toBe(3 * f)
      }
  })

  it('has flat faces, each side shared by two of them, turning left seen from outside', () => {
    for (const n of SOLIDS) {
      const { corners, faces, convex } = polyhedron(n)
      const ends = faces.flatMap((f) => f.map((a, i) => `${a} ${f[(i + 1) % f.length]}`))
      expect(new Set(ends).size, n).toBe(ends.length)
      for (const e of ends) expect(ends).toContain(e.split(' ').reverse().join(' '))
      for (const f of faces) {
        const ps = f.map((i) => corners[i]!)
        expect(isFlat(ps)).toBe(true)
        if (convex) expect(planeOf(ps)!.level, n).toBeGreaterThan(0)
      }
    }
  })

  it('makes the five regular: equal sides, equal faces, as many at each corner', () => {
    for (const n of FIVE) {
      const { corners, faces } = polyhedron(n)
      const lengths = faces.flatMap((f) => sidesOf(f.map((i) => corners[i]!)))
      for (const l of lengths) expect(l).toBeCloseTo(lengths[0]!, 9)
      expect(new Set(faces.map((f) => f.length)).size).toBe(1)
      const at = corners.map((_, i) => faces.filter((f) => f.includes(i)).length)
      expect(new Set(at).size).toBe(1)
      expect(at[0]! * angleOfRegular(faces[0]!.length)).toBeLessThan(360)
    }
    // Six equal triangles too, but three at some corners and four at others
    const { corners, faces } = polyhedron('bipyramid')
    for (const l of faces.flatMap((f) => sidesOf(f.map((i) => corners[i]!))))
      expect(l).toBeCloseTo(norm(minus(corners[0]!, corners[1]!)), 9)
    expect(corners.map((_, i) => faces.filter((f) => f.includes(i)).length).sort()).toEqual([
      3, 3, 4, 4, 4,
    ])
  })

  it('opens into a flat net that does not overlap, its faces keeping their sides', () => {
    for (const n of FIVE) {
      const closed = bodyOf(n, O, 2)
      for (const open of [0.3, 1]) {
        const body = bodyOf(n, O, 2, { open })
        body.faces.forEach((f, i) =>
          sidesOf(f).forEach((l, k) => expect(l).toBeCloseTo(sidesOf(closed.faces[i]!)[k]!, 9)),
        )
      }
      const { faces } = bodyOf(n, O, 2, { open: 1 })
      const ground = planeOf(faces[0]!)!
      for (const p of faces.flat()) expect(heightOver(ground, p)).toBeCloseTo(0, 9)
      faces.forEach((a, i) =>
        faces.slice(i + 1).forEach((b) => expect(overlap(a, b), n).toBe(false)),
      )
    }
  })

  it('comes to pieces: as many, as large, each moved away from the middle', () => {
    const [whole, apart] = [bodyOf('cube', O, 2), bodyOf('cube', O, 2, { apart: 0.5 })]
    expect([apart.corners.length, apart.edges.length, apart.faces.length]).toEqual([8, 12, 6])
    apart.faces.forEach((f, i) => {
      expect(isFlat(f)).toBe(true)
      sidesOf(f).forEach((l, k) => expect(l).toBeCloseTo(sidesOf(whole.faces[i]!)[k]!, 9))
    })
    // No corner is left on an edge, and no two faces share one
    for (const c of apart.corners)
      for (const p of [...apart.edges.flat(), ...apart.faces.flat()])
        expect(norm(minus(c, p))).toBeGreaterThan(0.1)
    for (const p of [...apart.corners, ...apart.edges.flat(), ...apart.faces.flat()])
      expect(norm(p)).toBeLessThanOrEqual(apart.reach + 1e-9)
  })

  it('blows up onto the sphere', () => {
    const { round, corners } = bodyOf('pyramid', [1, 2, 3], 2, { round: 1 })
    for (const p of [...round!.skin, ...corners, ...round!.edges.flat().map((e) => e.at)])
      expect(norm(minus(p, [1, 2, 3]))).toBeCloseTo(2, 9)
  })
})

describe('regular polygons around a corner', () => {
  const open = (sides: number, count: number, fold: number) => fanOf(sides, count, O, 1, fold)

  it('folds shut where the angles make less than a whole turn: five ways in all', () => {
    const shut = [3, 4, 5, 6, 7, 8].flatMap((sides) =>
      [3, 4, 5, 6]
        .filter((count) => count * angleOfRegular(sides) < 360 - 1e-9)
        .map((c) => [sides, c]),
    )
    expect(shut).toEqual([
      [3, 3],
      [3, 4],
      [3, 5],
      [4, 3],
      [5, 3],
    ])
    for (const [sides, count] of shut) {
      const { faces } = open(sides!, count!, 1)
      // The last side of the last face is the first of the first
      expect(norm(minus(faces.at(-1)!.at(-1)!, faces[0]![1]!))).toBeCloseTo(0, 9)
      for (const f of faces) {
        expect(isFlat(f)).toBe(true)
        for (const l of sidesOf(f)) expect(l).toBeCloseTo(1, 9)
      }
    }
  })

  it('lies flat when it is open, and stays flat where there is no room', () => {
    for (const [sides, count, fold] of [
      [3, 5, 0],
      [3, 6, 1],
      [4, 4, 1],
      [5, 4, 1],
      [6, 3, 1],
    ] as const)
      for (const p of open(sides, count, fold).faces.flat()) expect(p[2]).toBeCloseTo(0, 6)
    const [a, b] = open(6, 3, 0).faces
    expect(norm(cross(minus(a![1]!, a![0]!), minus(b![1]!, b![0]!)))).toBeGreaterThan(0.5)
  })
})
