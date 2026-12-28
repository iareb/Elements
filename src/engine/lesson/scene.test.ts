import { describe, expect, it } from 'vitest'
import { point, type Point } from '../plane.ts'
import { seededRandom } from '../random.ts'
import { hyperbolic, sphere } from '../space/curved.ts'
import { euclidean as E } from '../space/euclidean.ts'
import type { Space } from '../space/space.ts'
import { checkScene } from './check.ts'
import {
  bending,
  countsOf,
  defaultPositions,
  evaluate,
  factorEnds,
  type Figure,
  polygonArea,
  sizeOf,
  spaceOf,
  timesOf,
  type Value,
  withCounts,
} from './scene.ts'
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

describe('whole lines, corners and multiples', () => {
  const scene = (objects: object, space = 'euclidean') =>
    sceneDef.parse({
      space,
      points: { A: { at: [0, 0] }, B: { at: [4, 2] }, C: { at: [0, 3] }, D: { at: [4, 3] } },
      objects,
    })
  const run = (objects: object, at: Record<string, [number, number]> = {}) => {
    const s = scene(objects)
    const moved = Object.fromEntries(Object.entries(at).map(([n, p]) => [n, point(...p)]))
    return evaluate(E, s, { ...defaultPositions(E, s), ...moved })
  }
  const pointIn = (r: ReturnType<typeof run>, name: string) => {
    const v = r.ok ? r.figure.get(name) : undefined
    return v?.kind === 'point' ? v.at : undefined
  }

  it('meet wherever the two lines do, on either side, with no pick', () => {
    const objects = {
      r: { line: ['A', 'B'] },
      s: { line: ['C', 'D'] },
      X: { intersection: ['r', 's'], optional: true },
    }
    expect(pointIn(run(objects), 'X')).toEqual(point(6, 3))
    expect(pointIn(run(objects, { B: [4, -2] }), 'X')).toEqual(point(-6, 3))
    // Parallel: the point is left out
    const parallel = run(objects, { B: [4, 0] })
    expect(parallel.ok && [...parallel.figure.keys()]).toEqual(['A', 'B', 'C', 'D', 'r', 's'])
  })

  it('cannot draw a line through one point only', () => {
    expect(run({ r: { line: ['A', 'B'] } }, { B: [0, 0] })).toMatchObject({ ok: false })
  })

  it('put a corner level with the first point and in line with the second', () => {
    const r = run({ H: { corner: ['A', 'B'] }, K: { corner: ['B', 'A'] } })
    expect(pointIn(r, 'H')).toEqual(point(4, 0))
    expect(pointIn(r, 'K')).toEqual(point(0, 2))
  })

  it('go a number of times the distance, and stay put when it is nothing', () => {
    const objects = { M: { along: { from: 'A', direction: ['A', 'B'], times: 0.5 } } }
    expect(pointIn(run(objects), 'M')).toEqual(point(2, 1))
    expect(pointIn(run(objects, { B: [0, 0] }), 'M')).toEqual(point(0, 0))
  })

  it('ask which point when there can be two, and for the plane when there is a corner', () => {
    const lines = { r: { line: ['A', 'B'] }, s: { line: ['C', 'D'] } }
    const X = { intersection: ['r', 's'] }
    expect(checkScene(scene({ ...lines, X }))).toEqual([])
    expect(checkScene(scene({ ...lines, X }, 'sphere')).map((p) => p.message)).toEqual([
      'X: these curves can meet in two points, so say which one (pick: left-of or right-of)',
    ])
    const c = { circle: { center: 'A', through: 'B' } }
    expect(
      checkScene(scene({ ...lines, c, X: { intersection: ['r', 'c'] } })).map((p) => p.message),
    ).toHaveLength(1)
    expect(checkScene(scene({ H: { corner: ['A', 'B'] } }, 'sphere'))).toHaveLength(1)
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
  it('are the plane, the hyperbolic plane in the Poincaré disk and the sphere', () => {
    expect(spaceOf('euclidean')).toBe(E)
    expect(spaceOf('poincare-disk')).toBe(hyperbolic)
    expect(spaceOf('sphere')).toBe(sphere)
    expect([E, hyperbolic, sphere].map((s) => s.curvature)).toEqual([0, -1, 1])
  })

  // The same scene, I.1, with coordinates in each space: [x, y] in the disk, [latitude, longitude] on the sphere
  const i1In = (space: 'poincare-disk' | 'sphere', a: [number, number], b: [number, number]) =>
    scene({
      ...I1,
      space,
      points: { A: { at: a, movable: true }, B: { at: b, movable: true } },
    })

  it.each([
    ['poincare-disk', [-0.3, 0], [0.3, 0]],
    ['sphere', [0, -30], [0, 30]],
  ] as const)('build I.1 in the %s: an equilateral triangle, C to the left of AB', (name, a, b) => {
    const s = i1In(name, [...a], [...b])
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const space: Space<any> = spaceOf(name)
    const e = evaluate(space, s, defaultPositions(space, s))
    if (!e.ok) throw new Error(e.reason)
    const length = (n: string) => (e.figure.get(n) as { length: number }).length
    expect(length('AC')).toBeCloseTo(length('AB'), 12)
    expect(length('BC')).toBeCloseTo(length('AB'), 12)
    const at = (n: string) => (e.figure.get(n) as { at: unknown }).at
    expect(space.side(at('A'), at('B'), at('C'))).toBeGreaterThan(0)
    // Not 60°: in the disk the angles are smaller, on the sphere larger
    const angle = (e.figure.get('aCAB') as { degrees: number }).degrees
    if (name === 'sphere') expect(angle).toBeGreaterThan(60)
    else expect(angle).toBeLessThan(60)
  })

  it('cannot build I.1 on the sphere when AB is more than 120°: the circles do not meet', () => {
    const s = i1In('sphere', [0, -61], [0, 61])
    const e = evaluate(sphere, s, defaultPositions(sphere, s))
    expect(e).toEqual({ ok: false, reason: 'C: cA and cB do not meet to the left of AB' })
  })
})

describe('flat triangles in the disk and on the sphere', () => {
  const triangle = (space: 'poincare-disk' | 'sphere', ...at: [number, number][]) =>
    scene({
      space,
      points: { A: { at: at[0] }, B: { at: at[1] }, C: { at: at[2] } },
      objects: { ABC: { polygon: ['A', 'B', 'C'] } },
      degenerate: [{ when: { collinear: ['A', 'B', 'C'] }, response: 'suspend-measures' }],
    })
  const verdict = (s: SceneDef) => {
    const space = spaceOf(s.space)
    const e = evaluate(space, s, defaultPositions(space, s))
    return e.ok && e.degenerate
  }

  it('are flagged on a diameter of the disk, and on a geodesic that is not one', () => {
    expect(verdict(triangle('poincare-disk', [-0.5, 0], [0.1, 0], [0.7, 0]))).toBe(
      'suspend-measures',
    )
    // Three points of the geodesic through (0.5, 0) and (0, 0.5): the circle centred at
    // (1.25, 1.25), orthogonal to the edge of the disk
    const c = 1.25
    const r = Math.sqrt(2 * c * c - 1)
    const on = (t: number): [number, number] => [c + r * Math.cos(t), c + r * Math.sin(t)]
    const [t1, t2] = [Math.atan2(-1.25, 0.5 - c), Math.atan2(0.5 - c, -1.25)]
    expect(verdict(triangle('poincare-disk', on(t1), on((t1 + t2) / 2), on(t2)))).toBe(
      'suspend-measures',
    )
    expect(verdict(triangle('poincare-disk', [-0.5, 0], [0.1, 0], [0.7, 0.05]))).toBe(undefined)
  })

  it('are flagged on one great circle, also when the three points go all around it', () => {
    expect(verdict(triangle('sphere', [0, 0], [0, 40], [0, 90]))).toBe('suspend-measures')
    expect(verdict(triangle('sphere', [0, 0], [0, 120], [0, -120]))).toBe('suspend-measures')
    expect(verdict(triangle('sphere', [30, 0], [0, 120], [0, -120]))).toBe(undefined)
    expect(verdict(triangle('sphere', [0, 0], [0, 40], [5, 90]))).toBe(undefined)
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
      degenerate: [{ when: { coincident: ['A', 'cA'] }, response: 'keep-last-valid' }],
    })
    expect(checkScene(bad).map((p) => `${p.path.join('.')}: ${p.message}`)).toEqual([
      'objects.C: the curve cA is not defined above',
      'objects.C: the curve AB is not defined above',
      'objects.AB: the endpoint cA should be a point, but it is a circle',
      'objects.A: the name A is used twice in this scene',
      'objects.X: X is where cA meets itself: name two different curves',
      'degenerate.0.when: the point cA should be a point, but it is a circle',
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
      'a name uses letters and digits only, like "AB" or "cA", and ′ after a letter, like "A′B′"',
    )
  })
})

describe('lengths copied from a segment', () => {
  const copied = {
    AB: { segment: ['A', 'B'] },
    c: { circle: { center: 'D', radius: 'AB' } },
    F: { along: { from: 'D', direction: ['D', 'E'], length: 'AB' } },
    DF: { segment: ['D', 'F'] },
  }

  it.each(['euclidean', 'sphere', 'poincare-disk'] as const)(
    'carry a length to a circle and along a direction: %s',
    (name) => {
      const space = spaceOf(name)
      const s = scene({
        space: name,
        points: {
          A: { at: [0, 0] },
          B: { at: [0, 0] },
          D: { at: [0, 0] },
          E: { at: [0, 0], on: 'c' },
        },
        objects: { ...copied, DE: { segment: ['D', 'E'] } },
      })
      expect(checkScene(s)).toEqual([])
      const next = seededRandom(31)
      for (let i = 0; i < 300; i++) {
        const [A, B, D, E] = Array.from({ length: 4 }, () => space.random(next))
        const e = evaluate(space, s, { A, B, D, E })
        if (!e.ok) throw new Error(e.reason)
        const length = (n: string) => {
          const v = e.figure.get(n)
          if (v?.kind !== 'segment') throw new Error(n)
          return v.length
        }
        expect(length('DE')).toBeCloseTo(length('AB'), 6)
        expect(length('DF')).toBeCloseTo(length('AB'), 6)
      }
    },
  )

  it('are refused from what is not a segment above', () => {
    const points = { A: { at: [0, 0] }, B: { at: [1, 0] }, D: { at: [2, 0] }, E: { at: [3, 0] } }
    const wrong = (objects: unknown) =>
      checkScene(scene({ space: 'euclidean', points, objects })).length
    expect(wrong(copied)).toBe(0)
    expect(wrong({ ...copied, c: { circle: { center: 'D', radius: 'A' } } })).toBe(1)
    expect(wrong({ c: copied.c, AB: copied.AB })).toBe(1)
    expect(
      wrong({ F: { along: { from: 'D', direction: ['D', 'E'], length: 'AB' } }, AB: copied.AB }),
    ).toBe(1)
  })
})

describe('points turned, mirrored, and bound to a curve', () => {
  const SPACES: [string, SceneDef['space']][] = [
    ['plane', 'euclidean'],
    ['sphere', 'sphere'],
    ['disk', 'poincare-disk'],
  ]
  const at = (f: Figure<unknown>, n: string) => {
    const v = f.get(n)
    if (v?.kind !== 'point') throw new Error(`no point ${n}`)
    return v.at
  }

  it.each(SPACES)('turn by degrees or by an angle, and mirror in a line: %s', (_, name) => {
    const space = spaceOf(name)
    const s = scene({
      space: name,
      points: { A: { at: [0, 0] }, B: { at: [0, 0] }, C: { at: [0, 0] } },
      objects: {
        CAB: { angle: ['B', 'A', 'C'] },
        D: { turn: { point: 'B', around: 'A', by: 90 } },
        E: { turn: { point: 'B', around: 'A', by: 'CAB' } },
        F: { turn: { point: 'B', around: 'A', by: 'CAB', clockwise: true } },
        M: { mirror: { point: 'C', in: ['A', 'B'] } },
        BAD: { angle: ['B', 'A', 'D'], right: true },
      },
    })
    const next = seededRandom(21)
    for (let i = 0; i < 300; i++) {
      const [A, B, C] = [space.random(next), space.random(next), space.random(next)]
      if (space.distance(A, B) < 0.1 || space.distance(A, C) < 0.1) continue
      if (name === 'sphere' && (space.distance(A, B) > 3 || space.distance(A, C) > 3)) continue
      const e = evaluate(space, s, { A, B, C })
      if (!e.ok) throw new Error(e.reason)
      const angle = space.angle(A, B, C)
      expect(space.angle(A, B, at(e.figure, 'D'))).toBeCloseTo(Math.PI / 2, 6)
      for (const n of ['E', 'F']) {
        expect(space.distance(A, at(e.figure, n))).toBeCloseTo(space.distance(A, B), 6)
        expect(space.angle(A, B, at(e.figure, n))).toBeCloseTo(angle, 6)
      }
      // One of the two lies on the side of C, the other is its mirror image
      const m = at(e.figure, 'M')
      expect(space.distance(A, m)).toBeCloseTo(space.distance(A, C), 6)
      expect(space.distance(B, m)).toBeCloseTo(space.distance(B, C), 6)
      const right = e.figure.get('BAD')
      expect(right?.kind === 'angle' && right.right).toBe(true)
    }
  })

  it.each(SPACES)('keep a bound point on its curve, at the nearest place: %s', (_, name) => {
    const space = spaceOf(name)
    const bound = scene({
      space: name,
      points: {
        O: { at: [0, 0] },
        A: { at: [0, 0] },
        P: { at: [0, 0], movable: true, on: 'c' },
        Q: { at: [0, 0], movable: true, on: 'r' },
        S: { at: [0, 0], movable: true, on: 'OA' },
      },
      objects: {
        c: { circle: { center: 'O', through: 'A' } },
        r: { line: ['O', 'A'] },
        OA: { segment: ['O', 'A'] },
        OP: { segment: ['O', 'P'] },
      },
    })
    expect(checkScene(bound)).toEqual([])
    const next = seededRandom(22)
    for (let i = 0; i < 300; i++) {
      const [O, A, P] = [space.random(next), space.random(next), space.random(next)]
      const r = space.distance(O, A)
      if (r < 0.1 || r > 1.5) continue
      const e = evaluate(space, bound, { O, A, P, Q: P, S: P })
      if (!e.ok) throw new Error(e.reason)
      const [p, q, s] = ['P', 'Q', 'S'].map((n) => at(e.figure, n))
      expect(space.distance(O, p)).toBeCloseTo(r, 6)
      // On a line the mirror leaves it where it is
      expect(space.distance(q, space.apply(space.reflection(O, A), q))).toBeLessThan(1e-6)
      expect(space.distance(O, s) + space.distance(s, A)).toBeCloseTo(r, 6)
      // Nothing else on the circle, the line or the segment is nearer
      for (const t of [0, 0.25, 0.5, 0.75, 1]) {
        const other = space.along(O, A, t)
        expect(space.distance(P, s)).toBeLessThan(space.distance(P, other) + 1e-6)
      }
      const around = space.apply(space.rotation(O, next() * 6), A)
      if (name !== 'sphere')
        expect(space.distance(P, p)).toBeLessThan(space.distance(P, around) + 1e-6)
    }
  })

  it('judge a bound point that falls on another as a degenerate figure', () => {
    const s = scene({
      space: 'euclidean',
      points: { O: { at: [0, 0] }, A: { at: [1, 0] }, P: { at: [0, 1], on: 'c' } },
      objects: {
        c: { circle: { center: 'O', through: 'A' } },
        OAP: { angle: ['O', 'A', 'P'] },
      },
      degenerate: [{ when: { coincident: ['A', 'P'] }, response: 'keep-last-valid' }],
    })
    const place = (x: number, y: number) =>
      evaluate(E, s, { O: point(0, 0), A: point(1, 0), P: point(x, y) })
    expect(place(0, 3)).toMatchObject({ ok: true })
    expect(place(0, 3)).not.toHaveProperty('degenerate')
    expect(place(5, 0)).toMatchObject({ ok: true, degenerate: 'keep-last-valid' })
  })
})

describe('the area of a polygon', () => {
  it('counts its unit squares, hollow or not, from any corner and either way round', () => {
    const ell = [at(0, 0), at(5, 0), at(5, 1), at(3, 1), at(3, 3), at(0, 3)]
    for (let i = 0; i < ell.length; i++) {
      const turned = [...ell.slice(i), ...ell.slice(0, i)]
      expect(polygonArea(E, turned)).toBeCloseTo(11, 12)
      expect(polygonArea(E, [...turned].reverse())).toBeCloseTo(11, 12)
    }
  })

  it('is the sum of its parts in the disk and on the sphere too', () => {
    const cases: [Space<unknown>, [number, number][]][] = [
      [
        hyperbolic as Space<unknown>,
        [
          [-0.5, -0.3],
          [0.4, -0.4],
          [0.1, 0],
          [0.5, 0.5],
        ],
      ],
      [
        sphere as Space<unknown>,
        [
          [0, 0],
          [0, 60],
          [15, 25],
          [50, 10],
        ],
      ],
    ]
    for (const [space, corners] of cases) {
      const [a, b, c, d] = corners.map((x) => space.fromScene(x))
      // c is a hollow corner, so the line from b to d leaves the figure and the one from a to c does not
      const parts = space.area(a, b, c) + space.area(a, c, d)
      expect(polygonArea(space, [b, c, d, a])).toBeCloseTo(parts, 9)
    }
  })
})

describe('routes on the sphere', () => {
  const routes = scene({
    space: 'sphere',
    points: { A: { at: [60, 10], movable: true }, B: { at: [60, 100], movable: true } },
    objects: {
      AB: { segment: ['A', 'B'] },
      around: { segment: ['A', 'B'], way: 'long' },
      parallel: { segment: ['A', 'B'], way: 'flat' },
      Ap: { antipode: 'A' },
    },
  })
  const figure = () => {
    const e = evaluate(sphere, routes, defaultPositions(sphere, routes))
    if (!e.ok) throw new Error(e.reason)
    return e.figure
  }
  const length = (f: Figure<unknown>, n: string) => {
    const v = f.get(n)
    if (v?.kind !== 'segment') throw new Error(`${n} is not a segment`)
    return v.length
  }

  it('go the short way, the long way, or along a parallel', () => {
    const f = figure()
    expect(length(f, 'AB') + length(f, 'around')).toBeCloseTo(2 * Math.PI, 12)
    // Along the parallel at 60°: a quarter of a circle of radius cos 60°
    expect(length(f, 'parallel')).toBeCloseTo((Math.PI / 2) * Math.cos(Math.PI / 3), 5)
    expect(length(f, 'parallel')).toBeGreaterThan(length(f, 'AB'))
  })

  it('have opposite points, half a turn apart', () => {
    const f = figure()
    const a = f.get('A')
    const ap = f.get('Ap')
    if (a?.kind !== 'point' || ap?.kind !== 'point') throw new Error('no points')
    expect(sphere.distance(a.at, ap.at)).toBeCloseTo(Math.PI, 12)
    expect(sphere.toScene(ap.at)[0]).toBeCloseTo(-60, 9)
  })

  it('are refused off the sphere, and cannot stand for a line', () => {
    const plane = { ...routes, space: 'euclidean' as const, points: routes.points }
    expect(checkScene(scene({ ...plane, facing: [0, 0] })).map((p) => p.message)).toEqual([
      'facing is for what turns: the sphere, the hyperboloid and space',
      'around: only on the sphere does a segment go the long way, or straight on a map',
      'parallel: only on the sphere does a segment go the long way, or straight on a map',
      'Ap: only the sphere has opposite points',
    ])
    const crossing = scene({
      ...routes,
      objects: {
        ...routes.objects,
        eq: { line: ['A', 'Ap'] },
        X: { intersection: ['parallel', 'AB'], pick: { 'left-of': ['A', 'B'] } },
      },
    })
    expect(checkScene(crossing).map((p) => p.message)).toEqual([
      'X: parallel is not the shorter arc, so it does not stand for its line',
    ])
  })
})

describe('slices of the sphere', () => {
  const slices = scene({
    space: 'sphere',
    points: {
      N: { at: [90, 0] },
      A: { at: [0, 0], movable: true },
      B: { at: [0, 90], movable: true },
      C: { at: [0, 180] },
    },
    objects: { quarter: { lune: ['A', 'N', 'B'] }, half: { lune: ['A', 'N', 'C'] } },
  })
  const area = (f: Figure<unknown>, n: string) => {
    const v = f.get(n)
    if (v?.kind !== 'polygon') throw new Error(`${n} is not a polygon`)
    return v.area
  }

  it('have twice their angle as area: a quarter of the sphere at 90°, a half at 180°', () => {
    const e = evaluate(sphere, slices, defaultPositions(sphere, slices))
    if (!e.ok) throw new Error(e.reason)
    expect(area(e.figure, 'quarter')).toBeCloseTo(Math.PI, 12)
    expect(area(e.figure, 'half')).toBeCloseTo(2 * Math.PI, 9)
    // The edge runs from the pole to the opposite one
    const q = e.figure.get('quarter')
    if (q?.kind !== 'polygon') throw new Error('no slice')
    expect(q.vertices.some((p) => sphere.toScene(p)[0] < -89.999)).toBe(true)
    // And matches the area of its edge measured as a polygon, away from the poles
    expect(polygonArea(sphere, q.vertices.slice(1, 24))).toBeLessThan(area(e.figure, 'quarter'))
  })

  it('are only on the sphere', () => {
    const plane = { space: 'euclidean' as const, points: slices.points, objects: slices.objects }
    expect(checkScene(scene(plane)).map((p) => p.message)).toContain(
      'quarter: only the sphere has slices between half great circles',
    )
  })
})

describe('a row of equal triangles', () => {
  const objects = {
    D: { carry: { point: 'B', from: 'A', to: 'C' } },
    all: { row: { triangle: ['A', 'B', 'C'], count: 'n', of: 'triangles' } },
    bases: { row: { triangle: ['A', 'B', 'C'], count: 'n', of: 'bases' } },
    tips: { row: { triangle: ['A', 'B', 'C'], count: 'n', of: 'tips', next: 'D' } },
    BD: { segment: ['B', 'D'] },
    AC: { segment: ['A', 'C'] },
    Z: { along: { from: 'A', direction: ['A', 'C'], times: 'n' } },
  }
  const counts = { n: { at: 3, from: 1, to: 6 } }
  const make = (space: string, a: number[], b: number[], c: number[]) =>
    scene({ space, counts, points: { A: { at: a }, B: { at: b }, C: { at: c } }, objects })
  const places: [string, SceneDef][] = [
    ['the plane', make('euclidean', [0, 0], [1, 2], [2, 0])],
    ['the disk', make('poincare-disk', [-0.5, -0.1], [-0.3, 0.3], [-0.2, -0.1])],
    ['the sphere', make('sphere', [0, 0], [45, 25], [0, 60])],
  ]
  const read = (s: SceneDef, n: number) => {
    const space = spaceOf(s.space)
    const e = evaluate(space, withCounts(s, { n }), defaultPositions(space, s))
    if (!e.ok) throw new Error(e.reason)
    const f = e.figure as Figure<unknown>
    const road = (name: string) => f.get(name) as Extract<Value<unknown>, { kind: 'road' }>
    const long = (name: string) => (f.get(name) as { length: number }).length
    const place = (name: string) => (f.get(name) as { at: unknown }).at
    const all = (f.get('all') as Extract<Value<unknown>, { kind: 'row' }>).triangles
    return { space, road, long, place, all }
  }

  it.each(places)(
    'has as many as the count says, all equal, each from where the last ends, on %s',
    (_, s) => {
      for (const n of [1, 2, 5]) {
        const { space, road, long, place, all } = read(s, n)
        expect(all).toHaveLength(n)
        const sides = (t: unknown[]) => [0, 1, 2].map((i) => space.distance(t[i], t[(i + 1) % 3]))
        all.forEach((t, i) => {
          sides(t).forEach((x, k) => expect(x).toBeCloseTo(sides(all[0]!)[k]!, 9))
          if (i > 0) expect(space.distance(t[0], all[i - 1]![2])).toBeCloseTo(0, 6)
        })
        expect(road('bases').length).toBeCloseTo(n * long('AC'), 9)
        expect(road('tips').length).toBeCloseTo((n - 1) * long('BD'), 9)
        expect(space.distance(place('Z'), road('bases').stops.at(-1))).toBeCloseTo(0, 6)
      }
    },
  )

  it('closes on the sphere: six bases of 60° go round, and are 360° long', () => {
    const { space, road, place } = read(places[2]![1], 6)
    expect(space.distance(road('bases').stops.at(-1), place('A'))).toBeCloseTo(0, 6)
    expect(road('bases').length).toBeCloseTo(2 * Math.PI, 9)
  })

  it('keeps a count within its limits', () => {
    const s = places[0]![1]
    expect(withCounts(s, { n: 99 }).counts!.n!.at).toBe(6)
    expect(withCounts(s, { n: 0 }).counts!.n!.at).toBe(1)
    expect(withCounts(s, {})).toBe(s)
  })

  it('refuses a count that is not there, and one with the name of an object', () => {
    const bad = scene({
      space: 'euclidean',
      counts: { A: counts.n },
      points: { A: { at: [0, 0] }, B: { at: [1, 2] }, C: { at: [2, 0] } },
      objects: { all: { row: { triangle: ['A', 'B', 'C'], count: 'n', of: 'triangles' } } },
    })
    expect(checkScene(bad).map((p) => p.message)).toEqual([
      'the name A is used twice in this scene',
      'the count n is not in this scene: list it under counts',
    ])
  })
})

describe('a sphere that grows', () => {
  // I.1 on a sphere: three sides of length 1, whatever the radius
  const s = scene({
    space: 'sphere',
    counts: { r: { at: 1, from: 1, to: 10 } },
    radius: 'r',
    points: { O: { at: [0, 0] }, E: { at: [0, 90] } },
    objects: {
      B: { along: { from: 'O', direction: ['O', 'E'], length: 1 } },
      c1: { circle: { center: 'O', through: 'B' } },
      c2: { circle: { center: 'B', through: 'O' } },
      C: { intersection: ['c1', 'c2'], pick: { 'left-of': ['O', 'B'] } },
      T: { polygon: ['O', 'B', 'C'] },
    },
  })
  const at = (r: number) => {
    const grown = withCounts(s, { r })
    const space = spaceOf('sphere')
    const e = evaluate(space, grown, defaultPositions(space, grown))
    if (!e.ok) throw new Error(e.reason)
    const T = e.figure.get('T') as Extract<Value<unknown>, { kind: 'polygon' }>
    const side = space.distance(T.vertices[0], T.vertices[1]) * r
    return { side, ...bending(grown, T) }
  }

  it('keeps the sides, and the excess for each unit of area is 1/r²', () => {
    for (const r of [1, 2, 5, 10]) {
      const { side, area, excess } = at(r)
      expect(side).toBeCloseTo(1, 9)
      expect((excess / area) * (Math.PI / 180)).toBeCloseTo(1 / r ** 2, 6)
    }
    // Toward the triangle of the plane, of area √3/4
    expect(at(10).area).toBeCloseTo(Math.sqrt(3) / 4, 2)
  })

  it('shows its slider whatever is drawn', () => {
    expect(countsOf(s, ['T'])).toEqual(['r'])
  })

  it('refuses a radius off the sphere, or one that starts from 0', () => {
    const plane = scene({
      space: 'euclidean',
      counts: { r: { at: 1, from: 0, to: 3 } },
      radius: 'r',
      points: { A: { at: [0, 0] } },
      objects: {},
    })
    expect(checkScene(plane).map((p) => p.message)).toEqual([
      'radius is for a scene on the sphere',
      'the radius of a sphere starts from 1 or more',
    ])
  })
})

describe('a plane with numbers', () => {
  const turner = (step?: number) =>
    scene({
      space: 'euclidean',
      points: {
        O: { at: [0, 0] },
        E: { at: [1, 0] },
        P: { at: [0, 1], movable: true, on: 'c', ...(step && { step }) },
      },
      objects: {
        c: { circle: { center: 'O', radius: 1 } },
        EOP: { angle: ['E', 'O', 'P'], whole: true },
      },
    })
  const degreesAt = (t: number, step?: number) => {
    const r = (t * Math.PI) / 180
    const f = figureOf(turner(step), {
      O: at(0, 0),
      E: at(1, 0),
      P: at(2 * Math.cos(r), 2 * Math.sin(r)),
    })
    return get(f, 'EOP', 'angle').degrees
  }

  it('counts a whole angle to the left, past 180°', () => {
    for (const t of [30, 90, 179, 181, 200, 270, 359]) expect(degreesAt(t)).toBeCloseTo(t, 9)
  })

  it('moves by jumps: whole multiples on the squares, degrees on a circle', () => {
    expect(degreesAt(47, 5)).toBeCloseTo(45, 9)
    expect(degreesAt(358, 5)).toBeCloseTo(0, 9)
    const free = scene({
      space: 'euclidean',
      points: { P: { at: [0, 0], movable: true, step: 1 } },
      objects: {},
    })
    expectAt(figureOf(free, { P: at(2.4, -1.6) }), 'P', 2, -2)
  })

  const wave = scene({
    space: 'euclidean',
    axes: { degrees: 90 },
    counts: {
      t: { at: 90, from: 0, to: 720, as: 'angle' },
      h: { at: 15, from: 0, to: 20, as: 'height' },
    },
    points: { O: { at: [0, 0] }, E: { at: [1, 0] } },
    objects: {
      w: { wave: { to: 't', height: 'h' } },
      half: { wave: { to: 360, period: 180, shift: 45 } },
      Q: { reached: { wave: 'w', at: 't' } },
      P: { turn: { point: 'E', around: 'O', by: 't' } },
    },
  })

  it('draws a wave over degrees, as high, as long and as far aside as it is told', () => {
    const f = figureOf(wave, defaultPositions(E, wave))
    // 90° is one unit across, and heights are counted in tenths
    expectAt(f, 'Q', 1, 1.5)
    expectAt(f, 'P', 0, 1)
    const half = get(f, 'half', 'graph')
    expect(half.at(45).y).toBeCloseTo(0, 12)
    expect(half.at(90).y).toBeCloseTo(1, 12)
    expect(half.at(270).y).toBeCloseTo(1, 12)
  })

  it('keeps the room of a wave while its sliders move, and follows them', () => {
    const now = figureOf(wave, defaultPositions(E, wave))
    const later = withCounts(wave, { t: 270, h: 10 })
    const f = figureOf(later, defaultPositions(E, later))
    expectAt(f, 'Q', 3, -1)
    for (const g of [now, f]) {
      const [low, high] = get(g, 'w', 'graph').frame
      expect([low.x, low.y, high.x, high.y]).toEqual([0, -2, 8, 2])
    }
    expect(countsOf(wave, ['w', 'P'])).toEqual(['t', 'h'])
  })

  it('refuses axes on a sphere, and a wave with no degrees under it', () => {
    const messages = (s: unknown) => checkScene(scene(s)).map((p) => p.message)
    expect(messages({ space: 'sphere', axes: true, points: {}, objects: {} })).toEqual([
      'axes with their numbers: only in the plane',
    ])
    expect(
      messages({
        space: 'euclidean',
        axes: true,
        points: {},
        objects: { w: { wave: { to: 360 } } },
      }),
    ).toEqual(['w: a wave needs an axis in degrees (axes: { degrees: 90 })'])
  })
})

describe('a figure that grows from a point', () => {
  /** ABC, and DEF from O, so many times as large, in any space */
  const grown = (space: string, k = 20) =>
    scene({
      space,
      counts: { k: { at: k, from: 5, to: 30, as: 'factor' } },
      points: {
        O: { at: [0, 0] },
        A: { at: [0.1, 0.1], movable: true },
        B: { at: [0.3, 0.1], movable: true },
        C: { at: [0.1, 0.25], movable: true },
      },
      objects: {
        D: { along: { from: 'O', direction: ['O', 'A'], times: 'k' } },
        E: { along: { from: 'O', direction: ['O', 'B'], times: 'k' } },
        F: { along: { from: 'O', direction: ['O', 'C'], times: 'k' } },
        AB: { segment: ['A', 'B'] },
        AC: { segment: ['A', 'C'] },
        DE: { segment: ['D', 'E'] },
        DF: { segment: ['D', 'F'] },
        ABC: { polygon: ['A', 'B', 'C'] },
        DEF: { polygon: ['D', 'E', 'F'] },
        BAC: { angle: ['B', 'A', 'C'] },
        EDF: { angle: ['E', 'D', 'F'] },
      },
    })
  const made = (s: SceneDef) => {
    const space = spaceOf(s.space)
    const e = evaluate(space, s, defaultPositions(space, s))
    if (!e.ok) throw new Error(e.reason)
    return e.figure
  }

  it('multiplies the sides by the factor, in tenths, and the area by its square', () => {
    for (const k of [5, 15, 20, 30]) {
      const f = made(grown('euclidean', k))
      expect(timesOf(f, 'DE', 'AB')).toBeCloseTo(k / 10, 9)
      expect(timesOf(f, 'DF', 'AC')).toBeCloseTo(k / 10, 9)
      expect(timesOf(f, 'DEF', 'ABC')).toBeCloseTo((k / 10) ** 2, 9)
      expect(sizeOf(f, 'EDF')).toBeCloseTo(sizeOf(f, 'BAC')!, 9)
    }
  })

  it('makes no model in the hyperbolic plane: sides grow more than the factor, and angles change', () => {
    const f = made(grown('poincare-disk'))
    // Twice as far from O, the ends of a side are more than twice as far from each other
    expect(timesOf(f, 'DE', 'AB')!).toBeGreaterThan(2.02)
    // One angle alone may grow or shrink: what matters is that it does not stay
    expect(Math.abs(sizeOf(f, 'EDF')! - sizeOf(f, 'BAC')!)).toBeGreaterThan(1)
  })

  it('has no ratio to something with no size', () => {
    const s = grown('euclidean')
    const p = { O: at(0, 0), A: at(1, 1), B: at(1, 1), C: at(2, 1) }
    expect(timesOf(figureOf(s, p), 'DE', 'AB')).toBeUndefined()
  })

  it('knows its smallest and its largest, whatever the slider says, and which slider it follows', () => {
    const ends = factorEnds(grown('euclidean', 20))!
    expect(ends.map((s) => timesOf(made(s), 'DE', 'AB')!.toFixed(3))).toEqual(['0.500', '3.000'])
    expect(factorEnds(I1)).toBeUndefined()
    expect(countsOf(grown('euclidean'), ['D'])).toEqual(['k'])
  })

  it('refuses a factor of nothing', () => {
    const s = grown('euclidean')
    const zero = { ...s, counts: { k: { at: 5, from: 0, to: 30, as: 'factor' as const } } }
    expect(checkScene(zero).map((p) => p.message)).toEqual([
      'k: a factor starts from 1, a tenth, or more',
    ])
  })
})
