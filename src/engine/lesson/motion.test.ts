import { describe, expect, it } from 'vitest'
import { seededRandom } from '../random.ts'
import { hyperbolic, sphere } from '../space/curved.ts'
import { euclidean } from '../space/euclidean.ts'
import type { Space } from '../space/space.ts'
import { arriving, movement } from './motion.ts'
import { defaultPositions, evaluate, spaceOf } from './scene.ts'
import { sceneDef } from './schema.ts'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnySpace = Space<any>
const SPACES: [string, AnySpace][] = [
  ['plane', euclidean],
  ['sphere', sphere],
  ['hyperbolic plane', hyperbolic],
]
const TIMES = [0, 0.2, 0.5, 0.8, 1]

/** Random points close enough to each other for the sphere and the disk to stay precise */
function near(space: AnySpace, next: () => number, count: number) {
  const origin = space.fromScene([0, 0])
  return Array.from({ length: count }, () => {
    const p = space.random(next)
    const d = space.distance(origin, p)
    return space.along(origin, p, Math.min(1, 1 / d))
  })
}

describe.each(SPACES)('a movement in the %s', (_, space) => {
  it('starts where the figure is, ends where it goes, and keeps its shape all the way', () => {
    const next = seededRandom(11)
    for (let i = 0; i < 300; i++) {
      const figure = near(space, next, 3)
      const [u, v] = near(space, next, 2)
      const turn = space.rotation(v, (next() - 0.5) * 6)
      const slide = space.translation(u, v)
      const target = figure.map((p) => space.apply(turn, space.apply(slide, p)))
      const at = movement(space, figure, target)
      at(0).forEach((p, j) => expect(space.distance(p, figure[j])).toBeLessThan(1e-6))
      at(1).forEach((p, j) => expect(space.distance(p, target[j])).toBeLessThan(1e-6))
      for (const t of TIMES) {
        const [a, b, c] = at(t)
        expect(space.distance(a, b)).toBeCloseTo(space.distance(figure[0], figure[1]), 6)
        expect(space.distance(b, c)).toBeCloseTo(space.distance(figure[1], figure[2]), 6)
        expect(space.distance(c, a)).toBeCloseTo(space.distance(figure[2], figure[0]), 6)
      }
    }
  })

  it('only turns when a point stays where it is', () => {
    const next = seededRandom(12)
    for (let i = 0; i < 100; i++) {
      const figure = near(space, next, 3)
      const turn = space.rotation(figure[1], 1 + next())
      const at = movement(
        space,
        figure,
        figure.map((p) => space.apply(turn, p)),
      )
      for (const t of TIMES) expect(space.distance(at(t)[1], figure[1])).toBeLessThan(1e-6)
    }
  })

  it('makes half a turn about a point that stays, and is a quarter round at the half', () => {
    const next = seededRandom(14)
    for (let i = 0; i < 100; i++) {
      const [centre, ...figure] = near(space, next, 4)
      const turn = space.rotation(centre, Math.PI)
      const from = [...figure, centre]
      const at = movement(
        space,
        from,
        from.map((p) => space.apply(turn, p)),
      )(0.5)
      figure.forEach((p, j) => {
        expect(space.distance(centre, at[j])).toBeCloseTo(space.distance(centre, p), 6)
        expect(space.angle(centre, p, at[j])).toBeCloseTo(Math.PI / 2, 5)
      })
    }
  })

  it('folds a figure turned over: at the half it lies on the fold', () => {
    const next = seededRandom(13)
    for (let i = 0; i < 100; i++) {
      const [a, b, ...figure] = near(space, next, 5)
      const mirror = space.reflection(a, b)
      const at = movement(
        space,
        figure,
        figure.map((p) => space.apply(mirror, p)),
      )
      for (const p of at(0.5)) expect(space.distance(p, space.apply(mirror, p))).toBeLessThan(1e-6)
      at(1).forEach((p, j) =>
        expect(space.distance(p, space.apply(mirror, figure[j]))).toBeLessThan(1e-6),
      )
    }
  })
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Line = [any, any]

describe.each(SPACES)('mirrors one after another: %s', (_, space) => {
  const next = seededRandom(21)
  const image = (p: unknown, ...lines: Line[]) =>
    lines.reduce((q, [a, b]) => space.apply(space.reflection(a, b), q), p)

  it('turn about the point where they cross, by twice their angle', () => {
    for (let i = 0; i < 200; i++) {
      const [o, r, p] = near(space, next, 3)
      const angle = (next() * Math.PI) / 2
      const s = space.apply(space.rotation(o, angle), r)
      const q = image(p, [o, r], [o, s])
      expect(space.distance(q, space.apply(space.rotation(o, 2 * angle), p))).toBeLessThan(1e-6)
    }
  })

  it('slide along the line they are both at right angles to, by twice their distance, and so on the way', () => {
    for (let i = 0; i < 200; i++) {
      const [h, k, p] = near(space, next, 3)
      const up = space.apply(space.rotation(h, Math.PI / 2), k)
      const across = space.apply(space.rotation(k, Math.PI / 2), h)
      const mirrors: Line[] = [
        [h, up],
        [k, across],
      ]
      const h2 = image(h, ...mirrors)
      if (space.kind === 'spherical' && space.distance(h, k) > 1.5) continue
      expect(space.distance(h2, space.along(h, k, 2))).toBeLessThan(1e-6)
      // With a point of that line first, the movement keeps to it
      const half = movement(space, [h, p], [h2, image(p, ...mirrors)])(0.5)
      expect(space.distance(half[0], k)).toBeLessThan(1e-6)
      expect(space.distance(half[1], space.apply(space.translation(h, k), p))).toBeLessThan(1e-6)
    }
  })

  it('are three at most for any movement: A to its place, then B, then C', () => {
    const half = (a: unknown, b: unknown): Line => {
      const m = space.along(a, b, 0.5)
      return [m, space.apply(space.rotation(m, Math.PI / 2), b)]
    }
    for (let i = 0; i < 200; i++) {
      const [a, b, c, a2, x, y, p] = near(space, next, 7)
      const move = (q: unknown) =>
        space.apply(
          space.reflection(x, y),
          space.apply(space.rotation(a2, 2.5), space.apply(space.translation(a, a2), q)),
        )
      const [A, B, C, P] = [a, b, c, p].map(move)
      const first = half(a, A)
      const second = half(image(b, first), B)
      const third: Line = [A, B]
      expect(space.distance(image(b, first, second), B)).toBeLessThan(1e-5)
      expect(space.distance(image(c, first, second, third), C)).toBeLessThan(1e-5)
      expect(space.distance(image(p, first, second, third), P)).toBeLessThan(1e-5)
    }
  })
})

describe('arriving in a state', () => {
  // As in I.32: the angle at A goes to C, between CA and the parallel to AB
  const scene = sceneDef.parse({
    space: 'euclidean',
    points: { A: { at: [-1, 2] }, B: { at: [-2, 0] }, C: { at: [1, 0] } },
    objects: {
      E: { along: { from: 'C', direction: ['B', 'A'] } },
      AC: { segment: ['A', 'C'] },
      BAC: { angle: ['B', 'A', 'C'] },
      ACE: { angle: ['A', 'C', 'E'] },
    },
  })
  const space = spaceOf('euclidean')
  const evaluated = evaluate(space, scene, defaultPositions(space, scene))
  if (!evaluated.ok) throw new Error(evaluated.reason)
  const { figure } = evaluated

  it('takes an angle from the place of its equal to its own, as wide on the way', () => {
    const at = arriving(space, scene, figure, { points: {}, angles: { ACE: 'BAC' } })
    const opening = (t: number) => {
      const v = at(t).get('ACE')
      if (v?.kind !== 'angle') throw new Error('ACE')
      return { vertex: v.vertex, degrees: (space.angle(v.vertex, v.from, v.to) * 180) / Math.PI }
    }
    const a = figure.get('A')
    expect(a?.kind === 'point' && space.distance(opening(0).vertex, a.at)).toBeLessThan(1e-9)
    const bac = figure.get('BAC')
    for (const t of TIMES)
      expect(opening(t).degrees).toBeCloseTo(bac?.kind === 'angle' ? bac.degrees : 0, 6)
    expect(at(1)).toBe(figure)
  })

  it('takes along what is drawn on the points that move, and leaves the rest', () => {
    const at = arriving(space, scene, figure, { points: { A: 'B' }, angles: {} })(0)
    const ac = at.get('AC')
    expect(ac?.kind === 'segment' && ac.length).toBeCloseTo(3)
    expect(at.get('C')).toBe(figure.get('C'))
  })
})
