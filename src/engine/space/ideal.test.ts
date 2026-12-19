import { describe, expect, it } from 'vitest'
import { checkScene } from '../lesson/check.ts'
import { defaultPositions, evaluate, type Value } from '../lesson/scene.ts'
import { sceneDef } from '../lesson/schema.ts'
import { seededRandom } from '../random.ts'
import { hyperbolic as H } from './curved.ts'
import {
  betweenIdeals,
  cycleAt,
  equidistant,
  horocycle,
  idealEnd,
  nearestOnCycle,
  sectionOf,
  toIdeal,
} from './ideal.ts'
import { line } from './space.ts'
import type { Vec3 } from './vec3.ts'

const random = seededRandom(11)
const any = () => H.random(random)
const foot = (p: Vec3, a: Vec3, b: Vec3) => H.along(p, H.apply(H.reflection(a, b), p), 0.5)
/** In the Klein disk a line is a chord: how far c is from the one through a and b */
const offChord = (a: Vec3, b: Vec3, c: Vec3) => {
  const [p, q, r] = [a, b, c].map((v) => [v[0] / v[2], v[1] / v[2]] as const)
  const [ux, uy] = [q![0] - p![0], q![1] - p![1]]
  return (ux * (r![1] - p![1]) - uy * (r![0] - p![0])) / Math.hypot(ux, uy)
}

describe('points at infinity', () => {
  it('are where a line ends, on the edge and beyond its second point', () => {
    for (let i = 0; i < 300; i++) {
      const [a, b] = [any(), any()]
      const n = idealEnd(a, b)
      expect(Math.hypot(n[0], n[1])).toBeCloseTo(1, 12)
      expect(offChord(a, b, n)).toBeCloseTo(0, 9)
      const ahead = H.along(a, b, 5)
      expect(Math.hypot(ahead[0] / ahead[2] - n[0], ahead[1] / ahead[2] - n[1])).toBeLessThan(
        Math.hypot(a[0] / a[2] - n[0], a[1] / a[2] - n[1]),
      )
    }
  })

  it('are walked toward at the distance asked, along that line', () => {
    for (let i = 0; i < 300; i++) {
      const [a, b] = [any(), any()]
      const p = toIdeal(a, idealEnd(a, b), H.distance(a, b))
      expect(H.distance(p, b)).toBeLessThan(1e-7)
    }
  })

  it('two of them have one line between them', () => {
    for (let i = 0; i < 300; i++) {
      const [a, b] = [any(), any()]
      const [p, q] = betweenIdeals(idealEnd(b, a), idealEnd(a, b))
      expect(H.distance(p, q)).toBeCloseTo(1, 7)
      expect(offChord(a, b, p)).toBeCloseTo(0, 8)
      expect(offChord(a, b, q)).toBeCloseTo(0, 8)
      expect(H.distance(b, toIdeal(p, idealEnd(a, b), 3))).toBeLessThan(
        H.distance(a, toIdeal(p, idealEnd(a, b), 3)),
      )
    }
  })
})

describe('the line that meets another only at infinity', () => {
  it('makes the angle of parallelism, whose cosine is tanh of the distance (Petrunin 13.3)', () => {
    for (let i = 0; i < 1000; i++) {
      const [a, b, p] = [any(), any(), any()]
      const q = foot(p, a, b)
      const h = H.distance(p, q)
      if (h < 0.01) continue
      const angles = [idealEnd(a, b), idealEnd(b, a)].map((n) => H.angle(p, q, toIdeal(p, n, 1)))
      // The same on both sides
      expect(angles[0]!).toBeCloseTo(angles[1]!, 7)
      expect(Math.cos(angles[0]!)).toBeCloseTo(Math.tanh(h), 7)
    }
  })

  it('parts the lines that meet the other from those that do not', () => {
    for (let i = 0; i < 300; i++) {
      const [a, b, p] = [any(), any(), any()]
      const q = foot(p, a, b)
      if (H.distance(p, q) < 0.05) continue
      const toward = toIdeal(p, idealEnd(a, b), 1)
      const turned = (by: number) =>
        H.apply(H.rotation(p, H.side(p, q, toward) > 0 ? by : -by), toward)
      expect(H.meet(line(a, b), line(p, turned(-0.01)))).toHaveLength(1)
      expect(H.meet(line(a, b), line(p, turned(0.01)))).toHaveLength(0)
    }
  })
})

describe('horocycles and equidistants', () => {
  it('a horocycle touches the edge at its centre: a circle of the disk through it', () => {
    for (let i = 0; i < 100; i++) {
      const [a, b] = [any(), any()]
      const n = idealEnd(a, b)
      const at = cycleAt(horocycle(n, a))
      expect(H.distance(at(0), a)).toBeLessThan(1e-9)
      // In the disk its points are as far from a centre between O and n as n is
      const disk = [-2, -0.5, 0, 1, 2.5].map((s) => H.project(at(s)) as [number, number])
      const [x, y] = disk[2]!
      const r = ((x - n[0]) ** 2 + (y - n[1]) ** 2) / (2 * (1 - x * n[0] - y * n[1]))
      for (const [u, v] of disk)
        expect(Math.hypot(u - (1 - r) * n[0], v - (1 - r) * n[1])).toBeCloseTo(r, 7)
    }
  })

  it('an equidistant is as far from its line everywhere, on one side', () => {
    for (let i = 0; i < 100; i++) {
      const [a, b, p] = [any(), any(), any()]
      const c = equidistant(a, b, p)
      const h = H.distance(p, foot(p, a, b))
      for (const s of [-1.5, -0.3, 0, 0.8, 1.7]) {
        const q = cycleAt(c)(s)
        expect(H.distance(q, foot(q, a, b))).toBeCloseTo(h, 5)
        expect(Math.sign(H.side(a, b, q))).toBe(Math.sign(H.side(a, b, p)))
      }
    }
  })

  it('neither is a line: between two of its points a line runs on one side', () => {
    const [a, b] = [H.fromScene([-0.5, 0]), H.fromScene([0.5, 0])]
    const p = H.fromScene([0, 0.4])
    const at = cycleAt(equidistant(a, b, p))
    const middle = H.along(at(-1), at(1), 0.5)
    expect(H.distance(middle, foot(middle, a, b))).toBeLessThan(H.distance(p, foot(p, a, b)) - 0.1)
  })

  it('the nearest point of them is on them, and no other one is nearer', () => {
    for (let i = 0; i < 100; i++) {
      const [a, b, p, q] = [any(), any(), any(), any()]
      for (const c of [horocycle(idealEnd(a, b), p), equidistant(a, b, p)]) {
        const near = nearestOnCycle(c, q)
        expect(H.distance(near, nearestOnCycle(c, near))).toBeLessThan(1e-6)
        const d = H.distance(q, near)
        for (let s = -3; s <= 3; s += 0.25)
          expect(H.distance(q, cycleAt(c)(s))).toBeGreaterThan(d - 1e-6)
      }
    }
  })

  it('meet a line where both are', () => {
    const [a, b] = [H.fromScene([-0.5, 0.1]), H.fromScene([0.5, 0])]
    const c = equidistant(a, b, H.fromScene([0, 0.4]))
    const across = line(H.fromScene([0.1, -0.5]), H.fromScene([0, 0.6]))
    const found = H.meet(across, sectionOf(c))
    expect(found).toHaveLength(1)
    expect(H.distance(found[0]!, nearestOnCycle(c, found[0]!))).toBeLessThan(1e-9)
  })
})

describe('in a scene', () => {
  const scene = (objects: unknown, space = 'poincare-disk') =>
    sceneDef.parse({
      space,
      points: { A: { at: [-0.4, 0] }, B: { at: [0.5, 0.1] }, P: { at: [0, 0.5], movable: true } },
      objects,
    })
  const objects = {
    AB: { line: ['A', 'B'] },
    I: { ideal: ['A', 'B'] },
    J: { ideal: ['B', 'A'] },
    K: { ideal: ['A', 'P'] },
    PI: { segment: ['P', 'I'] },
    IJ: { line: ['I', 'J'] },
    IPJ: { angle: ['I', 'P', 'J'] },
    T: { polygon: ['I', 'J', 'K'] },
    U: { polygon: ['P', 'I', 'J'] },
    h: { horocycle: { center: 'I', through: 'P' } },
    e: { equidistant: { of: 'AB', through: 'P' } },
    X: { intersection: ['e', 'IJ'], pick: { 'left-of': ['A', 'B'] }, optional: true },
  }
  it('gives triangles with corners at infinity the area their angles lack, at most 180°', () => {
    const s = scene(objects)
    expect(checkScene(s)).toEqual([])
    const e = evaluate(H, s, defaultPositions(H, s))
    if (!e.ok) throw new Error(e.reason)
    const get = <K extends Value<Vec3>['kind']>(n: string, kind: K) => {
      const v = e.figure.get(n)
      if (v?.kind !== kind) throw new Error(`${n} is not a ${kind}`)
      return v as Extract<Value<Vec3>, { kind: K }>
    }
    expect(get('T', 'polygon').area).toBe(Math.PI)
    // Its sides follow the lines between its corners: the first one is AB
    const [first] = get('T', 'polygon').sides!
    for (const t of [0.4, 0.5, 0.55])
      expect(offChord(H.fromScene([-0.4, 0]), H.fromScene([0.5, 0.1]), first!(t))).toBeCloseTo(0, 9)
    const open = get('IPJ', 'angle').degrees
    expect(get('U', 'polygon').area).toBeCloseTo(Math.PI - (open * Math.PI) / 180, 12)
    expect(get('PI', 'segment').length).toBe(Infinity)
    // The line between the two ends of AB is AB
    const l = get('IJ', 'line')
    expect(offChord(l.a, l.b, H.fromScene([0.5, 0.1]))).toBeCloseTo(0, 9)
    expect(e.figure.has('X')).toBe(false)
  })

  it('is refused elsewhere, and where it would mean nothing', () => {
    const said = (o: unknown, space?: string) => checkScene(scene(o, space)).map((p) => p.message)
    expect(said({ I: { ideal: ['A', 'B'] } }, 'euclidean')).toEqual([
      'I: only the hyperbolic plane has points at infinity',
    ])
    const two = { I: { ideal: ['A', 'B'] }, J: { ideal: ['B', 'A'] } }
    expect(said({ ...two, s: { segment: ['I', 'J'] } })).toEqual([
      's: between two points at infinity there is a whole line (line)',
    ])
    expect(said({ ...two, q: { polygon: ['A', 'I', 'B', 'J'] } })).toEqual([
      'q: only a triangle can have a vertex at infinity',
    ])
    expect(said({ ...two, a: { angle: ['A', 'I', 'B'] } })).toHaveLength(1)
  })
})
