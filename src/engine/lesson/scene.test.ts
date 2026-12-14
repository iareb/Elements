import { describe, expect, it } from 'vitest'
import { point, type Point } from '../plane.ts'
import { seededRandom } from '../random.ts'
import { euclidean as E } from '../space/euclidean.ts'
import { checkScene } from './check.ts'
import { defaultPositions, evaluate, spaceOf, type Figure, type Value } from './scene.ts'
import { sceneDef, type SceneDef } from './schema.ts'

// Scenes are written here as a lesson would write them, and read through the schema.
const scene = (s: unknown): SceneDef => sceneDef.parse(s)

/** I.1: the equilateral triangle on AB */
const I1 = scene({
  space: 'euclidean',
  points: { A: { at: [-1, 0], movable: true }, B: { at: [1, 0], movable: true } },
  objects: {
    AB: { segment: ['A', 'B'], role: 'given' },
    cA: { circle: { center: 'A', through: 'B' } },
    cB: { circle: { center: 'B', through: 'A' } },
    C: { intersection: ['cA', 'cB'], pick: { 'left-of': ['A', 'B'] } },
    AC: { segment: ['A', 'C'] },
    BC: { segment: ['B', 'C'] },
    aCAB: { angle: ['C', 'A', 'B'] },
    ABC: { polygon: ['A', 'B', 'C'] },
  },
  degenerate: [{ when: { coincident: ['A', 'B'] }, response: 'keep-last-valid' }],
})

const at = (x: number, y: number) => point(x, y)
const figureOf = (s: SceneDef, positions: Record<string, Point>): Figure<Point> => {
  const e = evaluate(E, s, positions)
  if (!e.ok) throw new Error(e.reason)
  return e.figure
}
const get = <K extends Value<Point>['kind']>(f: Figure<Point>, name: string, kind: K) => {
  const v = f.get(name)
  expect(v?.kind).toBe(kind)
  return v as Extract<Value<Point>, { kind: K }>
}
const expectAt = (f: Figure<Point>, name: string, x: number, y: number) => {
  const p = get(f, name, 'point').at
  expect(p.x).toBeCloseTo(x, 12)
  expect(p.y).toBeCloseTo(y, 12)
}

describe('evaluating a scene', () => {
  it('builds I.1 from the positions written in the scene: C at (0, √3)', () => {
    const f = figureOf(I1, defaultPositions(E, I1))
    expectAt(f, 'C', 0, Math.sqrt(3))
    expect(get(f, 'AB', 'segment').length).toBeCloseTo(2, 15)
    expect(get(f, 'AC', 'segment').length).toBeCloseTo(2, 15)
    expect(get(f, 'BC', 'segment').length).toBeCloseTo(2, 15)
    expect(get(f, 'cA', 'circle').radius).toBeCloseTo(2, 15)
    expect(get(f, 'aCAB', 'angle').degrees).toBeCloseTo(60, 12)
    expect(get(f, 'ABC', 'polygon').vertices).toHaveLength(3)
  })

  it('follows the free points: with B at (4, 0) and A at (0, 0), C is at (2, 2√3)', () => {
    const f = figureOf(I1, { A: at(0, 0), B: at(4, 0) })
    expectAt(f, 'C', 2, 2 * Math.sqrt(3))
  })

  it('picks the other intersection with right-of: C at (0, −√3)', () => {
    const below = scene({
      ...I1,
      objects: {
        ...I1.objects,
        C: { intersection: ['cA', 'cB'], pick: { 'right-of': ['A', 'B'] } },
      },
    })
    expectAt(figureOf(below, defaultPositions(E, below)), 'C', 0, -Math.sqrt(3))
  })

  it('builds an equilateral triangle on 1000 random segments', () => {
    const next = seededRandom(11)
    for (let i = 0; i < 1000; i++) {
      const [A, B] = [E.random(next), E.random(next)]
      if (E.distance(A, B) < 1e-6) continue
      const f = figureOf(I1, { A, B })
      const ab = get(f, 'AB', 'segment').length
      expect(get(f, 'AC', 'segment').length).toBeCloseTo(ab, 9)
      expect(get(f, 'BC', 'segment').length).toBeCloseTo(ab, 9)
      expect(E.side(A, B, get(f, 'C', 'point').at)).toBeGreaterThan(0)
    }
  })
})

describe('circles that may not meet', () => {
  const twoCircles = (optional: boolean) =>
    scene({
      space: 'euclidean',
      points: { P: { at: [-0.8, 0] }, Q: { at: [0.8, 0] } },
      objects: {
        c1: { circle: { center: 'P', radius: 1 } },
        c2: { circle: { center: 'Q', radius: 1 } },
        X: { intersection: ['c1', 'c2'], pick: { 'left-of': ['P', 'Q'] }, optional },
        Y: { intersection: ['c1', 'c2'], pick: { 'right-of': ['P', 'Q'] }, optional },
        XY: { segment: ['X', 'Y'] },
      },
    })

  it('meet at (0, ±0.6) when the centres are 1.6 apart', () => {
    const f = figureOf(twoCircles(true), { P: at(-0.8, 0), Q: at(0.8, 0) })
    expectAt(f, 'X', 0, 0.6)
    expectAt(f, 'Y', 0, -0.6)
    expect(get(f, 'XY', 'segment').length).toBeCloseTo(1.2, 12)
  })

  it('when optional, leave out the points and whatever is built on them', () => {
    const f = figureOf(twoCircles(true), { P: at(-1.5, 0), Q: at(1.5, 0) })
    expect(f.has('c1')).toBe(true)
    expect(f.has('X')).toBe(false)
    expect(f.has('XY')).toBe(false)
  })

  it('when not optional, stop the construction and say why', () => {
    const e = evaluate(E, twoCircles(false), { P: at(-1.5, 0), Q: at(1.5, 0) })
    expect(e).toEqual({ ok: false, reason: 'X: c1 and c2 do not meet to the left of PQ' })
  })
})

describe('lines and segments', () => {
  const s = scene({
    space: 'euclidean',
    points: {
      A: { at: [0, 0] },
      B: { at: [2, 2] },
      C: { at: [0, 2] },
      D: { at: [2, 0] },
    },
    objects: {
      AB: { segment: ['A', 'B'] },
      CD: { segment: ['C', 'D'] },
      // Segments stand for their whole lines: the lines cross at (1, 1)
      M: { intersection: ['AB', 'CD'], pick: { 'left-of': ['A', 'D'] } },
      cM: { circle: { center: 'M', radius: 1 } },
      // The line AB leaves the circle about M at two points; take the one toward B
      E: { intersection: ['AB', 'cM'], pick: { 'left-of': ['C', 'D'] } },
      // Postulate 2: extend AB beyond B by its own length, then by 1
      F: { along: { from: 'B', direction: ['A', 'B'] } },
      G: { along: { from: 'B', direction: ['A', 'B'], length: 1 } },
      // Through C, the direction of AD: a parallel to AD
      H: { along: { from: 'C', direction: ['A', 'D'] } },
    },
  })

  it('meet where the lines cross, and on the side asked', () => {
    const f = figureOf(s, defaultPositions(E, s))
    expectAt(f, 'M', 1, 1)
    expectAt(f, 'E', 1 + Math.SQRT1_2, 1 + Math.SQRT1_2)
  })

  it('extend a segment by its length or by a given length, and carry a direction', () => {
    const f = figureOf(s, defaultPositions(E, s))
    expectAt(f, 'F', 4, 4)
    expectAt(f, 'G', 2 + Math.SQRT1_2, 2 + Math.SQRT1_2)
    expectAt(f, 'H', 2, 2)
  })

  it('stop when a segment used as a line, or as a direction, has no length', () => {
    const positions = { ...defaultPositions(E, s), B: at(0, 0) }
    const e = evaluate(E, s, positions)
    expect(e).toEqual({ ok: false, reason: 'M: AB has no length, so it has no line' })
  })
})

describe('degenerate configurations', () => {
  const triangle = (response: 'keep-last-valid' | 'suspend-measures') =>
    scene({
      space: 'euclidean',
      points: { A: { at: [0, 0] }, B: { at: [4, 0] }, C: { at: [1, 3] } },
      objects: { ABC: { polygon: ['A', 'B', 'C'] }, aBAC: { angle: ['B', 'A', 'C'] } },
      degenerate: [
        { when: { coincident: ['A', 'B'] }, response: 'keep-last-valid' },
        { when: { collinear: ['A', 'B', 'C'] }, response },
      ],
    })

  it('are not flagged in an ordinary triangle', () => {
    const e = evaluate(E, triangle('suspend-measures'), { A: at(0, 0), B: at(4, 0), C: at(1, 3) })
    expect(e.ok && e.degenerate).toBe(undefined)
  })

  it('keep the last valid figure when two points coincide: only the free points come back', () => {
    const e = evaluate(E, triangle('suspend-measures'), { A: at(1, 1), B: at(1, 1), C: at(1, 3) })
    expect(e.ok && e.degenerate).toBe('keep-last-valid')
    expect(e.ok && [...e.figure.keys()]).toEqual(['A', 'B', 'C'])
  })

  it('suspend the measures when three points fall on one line, but still draw', () => {
    const e = evaluate(E, triangle('suspend-measures'), { A: at(0, 0), B: at(4, 0), C: at(9, 0) })
    expect(e.ok && e.degenerate).toBe('suspend-measures')
    expect(e.ok && e.figure.has('ABC')).toBe(true)
  })

  it('judge "on one line" by the shape, not by where the figure is or how big', () => {
    // The same nearly flat triangle, far from the origin and a thousand times larger
    const flat = { A: at(0, 0), B: at(4, 0), C: at(9, 1e-12) }
    const far = { A: at(5000, 5000), B: at(9000, 5000), C: at(14000, 5000 + 1e-9) }
    const thin = { A: at(0, 0), B: at(4, 0), C: at(9, 0.01) }
    const verdict = (p: Record<string, Point>) => {
      const e = evaluate(E, triangle('suspend-measures'), p)
      return e.ok && e.degenerate
    }
    expect(verdict(flat)).toBe('suspend-measures')
    expect(verdict(far)).toBe('suspend-measures')
    expect(verdict(thin)).toBe(undefined)
  })
})

describe('the spaces a scene can be computed in', () => {
  it('are the plane for now; the disk and the sphere arrive in M2', () => {
    expect(spaceOf('euclidean')).toBe(E)
    expect(spaceOf('poincare-disk')).toBeUndefined()
    expect(spaceOf('sphere')).toBeUndefined()
  })
})

describe('checking a scene', () => {
  it('finds nothing wrong with I.1', () => {
    expect(checkScene(I1)).toEqual([])
  })

  it('reports names used before they are defined, of the wrong kind, or twice', () => {
    const bad = scene({
      space: 'euclidean',
      points: { A: { at: [0, 0] }, B: { at: [1, 0] } },
      objects: {
        C: { intersection: ['cA', 'AB'], pick: { 'left-of': ['A', 'B'] } },
        cA: { circle: { center: 'A', through: 'B' } },
        AB: { segment: ['A', 'cA'] },
        A: { segment: ['A', 'B'] },
        X: { intersection: ['cA', 'cA'], pick: { 'left-of': ['A', 'B'] } },
      },
      degenerate: [{ when: { coincident: ['A', 'C'] }, response: 'keep-last-valid' }],
    })
    expect(checkScene(bad).map((p) => `${p.path.join('.')}: ${p.message}`)).toEqual([
      'objects.C: the curve cA is not defined above',
      'objects.C: the curve AB is not defined above',
      'objects.AB: the endpoint cA should be a point, but it is a circle',
      'objects.A: the name A is used twice in this scene',
      'objects.X: X is where cA meets itself: name two different curves',
      'degenerate.0.when: C is not a free point of this scene',
    ])
  })

  it('reports points outside the disk, and latitudes beyond the poles', () => {
    const disk = scene({ space: 'poincare-disk', points: { P: { at: [0.8, 0.7] } }, objects: {} })
    const sphere = scene({ space: 'sphere', points: { P: { at: [95, 0] } }, objects: {} })
    expect(checkScene(disk)[0]?.message).toBe(
      'P must lie inside the disk (distance from the centre below 1)',
    )
    expect(checkScene(sphere)[0]?.path).toEqual(['points', 'P', 'at'])
  })

  it('rejects a malformed scene through the schema, with a message for the writer', () => {
    const result = sceneDef.safeParse({
      space: 'euclidean',
      points: { 'A-1': { at: [0, 0] } },
      objects: {},
    })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(
      'a name uses letters and digits only, like "AB" or "cA"',
    )
  })
})
