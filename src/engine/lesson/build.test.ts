import { describe, expect, it } from 'vitest'
import { euclidean } from '../space/euclidean.ts'
import {
  closedLast,
  drawingOf,
  drawOn,
  foundLast,
  judge,
  namesDrawn,
  pointsShown,
  repeats,
  type Move,
} from './build.ts'
import { evaluate } from './scene.ts'
import { sceneDef } from './schema.ts'

const scene = sceneDef.parse({
  space: 'euclidean',
  points: { A: { at: [-1, 0], movable: true }, B: { at: [1, 0], movable: true } },
  objects: {
    AB: { segment: ['A', 'B'] },
    roundA: { circle: { center: 'A', through: 'B' } },
    roundB: { circle: { center: 'B', through: 'A' } },
    top: { intersection: ['roundA', 'roundB'], pick: { 'left-of': ['A', 'B'] } },
    low: { intersection: ['roundA', 'roundB'], pick: { 'right-of': ['A', 'B'] } },
    topA: { segment: ['A', 'top'] },
    topB: { segment: ['B', 'top'] },
    lowA: { segment: ['A', 'low'] },
    lowB: { segment: ['B', 'low'] },
  },
})
const ground = { scene, shown: ['A', 'B', 'AB'] }
const goals = [
  ['topA', 'topB'],
  ['lowA', 'lowB'],
]
const circles: Move[] = [
  ['circle', 'A', 'B'],
  ['circle', 'B', 'A'],
]
const draw = (moves: Move[]) => drawingOf(euclidean, ground, moves)!
const verdict = (moves: Move[]) => judge(euclidean, ground, draw(moves), goals)

describe('a construction the reader makes', () => {
  it('names the points where the new curve meets the others, from the top', () => {
    expect(namesDrawn(draw(circles.slice(0, 1)))).toEqual(['move1'])
    expect(foundLast(draw(circles))).toEqual(['C', 'D'])
    // Whichever circle comes first, C is above
    const figure = drawOn(
      euclidean,
      evaluate(euclidean, scene, { A: { x: -1, y: 0 }, B: { x: 1, y: 0 } }).ok
        ? new Map([
            ['A', { kind: 'point' as const, at: { x: -1, y: 0 } }],
            ['B', { kind: 'point' as const, at: { x: 1, y: 0 } }],
            [
              'AB',
              { kind: 'segment' as const, from: { x: -1, y: 0 }, to: { x: 1, y: 0 }, length: 2 },
            ],
          ])
        : new Map(),
      draw([...circles].reverse()),
    )!
    const c = figure.get('C')
    expect(c?.kind === 'point' && c.at.y).toBeCloseTo(Math.sqrt(3), 9)
  })

  it('finds a point once, and does not name again the ones that are there', () => {
    // The three lines of the finished triangle meet only at its corners
    const all: Move[] = [...circles, ['segment', 'A', 'C'], ['segment', 'B', 'C']]
    expect(namesDrawn(draw(all)).filter((n) => /^[A-Z]/.test(n))).toEqual(['C', 'D'])
  })

  it('meets a segment only between its ends', () => {
    expect(foundLast(draw([...circles, ['segment', 'C', 'D']]))).toEqual(['E'])
    // The line through A and B goes on to the far side of the circles
    expect(foundLast(draw([...circles, ['line', 'A', 'B']]))).toEqual(['E', 'F'])
  })

  it('starts from all the points shown, also those the scene has built', () => {
    expect(pointsShown(euclidean, ground)).toEqual(['A', 'B'])
    const more = { scene, shown: ['A', 'B', 'AB', 'roundA', 'top'] }
    expect(pointsShown(euclidean, more)).toEqual(['A', 'B', 'top'])
  })

  it('cannot use a point that is not there', () => {
    expect(drawingOf(euclidean, ground, [['segment', 'A', 'C']])).toBeUndefined()
    expect(drawingOf(euclidean, ground, [['segment', 'A', 'A']])).toBeUndefined()
  })

  it('knows a move that adds nothing', () => {
    const has = (move: Move, before = circles) => repeats(euclidean, ground, before, move)
    expect(has(['segment', 'B', 'A'])).toBe(true)
    expect(has(['circle', 'A', 'C'])).toBe(true)
    expect(has(['circle', 'C', 'A'])).toBe(false)
    expect(has(['line', 'A', 'B'])).toBe(false)
    expect(has(['line', 'B', 'E'], [...circles, ['line', 'A', 'B']])).toBe(true)
  })

  it('is right on either side, and says how much is there before', () => {
    expect(verdict(circles)).toMatchObject({ found: 0, done: false })
    expect(verdict([...circles, ['segment', 'C', 'A']])).toMatchObject({ found: 1, of: 2 })
    expect(verdict([...circles, ['segment', 'C', 'A'], ['segment', 'B', 'C']]).done).toBe(true)
    expect(verdict([...circles, ['segment', 'D', 'A'], ['segment', 'B', 'D']]).done).toBe(true)
    // A side of each triangle is neither of them
    expect(verdict([...circles, ['segment', 'C', 'A'], ['segment', 'B', 'D']]).done).toBe(false)
  })

  it('is not right by the look of one figure', () => {
    // Here D is written where the top of the triangle is, but it is a point of its own
    const lucky = sceneDef.parse({
      ...scene,
      points: { ...scene.points, P: { at: [0, Math.sqrt(3)], movable: true } },
    })
    const on = { scene: lucky, shown: ['A', 'B', 'AB', 'P'] }
    const drawing = drawingOf(euclidean, on, [
      ['segment', 'A', 'P'],
      ['segment', 'B', 'P'],
    ])!
    expect(judge(euclidean, on, drawing, goals).done).toBe(false)
    expect(closedLast(euclidean, on, drawing)?.equal).toEqual([])
  })

  it('says which sides of the triangle just closed are equal', () => {
    const sides: Move[] = [...circles, ['segment', 'A', 'C'], ['segment', 'B', 'C']]
    expect(closedLast(euclidean, ground, draw(sides.slice(0, 3)))).toBeUndefined()
    expect(closedLast(euclidean, ground, draw(sides))).toMatchObject({
      corners: ['A', 'B', 'C'],
      equal: ['move4', 'AB', 'move3'],
    })
    // Two equal sides: C and D on the circles, joined to A and to each other
    const thin: Move[] = [
      ...circles,
      ['segment', 'A', 'C'],
      ['segment', 'A', 'D'],
      ['segment', 'C', 'D'],
    ]
    expect(closedLast(euclidean, ground, draw(thin))?.equal).toHaveLength(2)
  })

  it('follows the given points', () => {
    const base = evaluate(euclidean, scene, { A: { x: 0, y: 0 }, B: { x: 0, y: 5 } })
    const figure = base.ok && drawOn(euclidean, base.figure, draw(circles))
    const c = figure && figure.get('C')
    expect(c && c.kind === 'point' && Math.hypot(c.at.x, c.at.y)).toBeCloseTo(5, 9)
  })
})
