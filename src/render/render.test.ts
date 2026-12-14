import { describe, expect, it } from 'vitest'
import { point } from '../engine/plane.ts'
import type { Figure } from '../engine/lesson/scene.ts'
import { hyperbolic, sphere } from '../engine/space/curved.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { evaluate, defaultPositions } from '../engine/lesson/scene.ts'
import { sceneDef } from '../engine/lesson/schema.ts'
import { diskChart, EDGE, geometryOf, hemisphereChart } from './chart.ts'
import { backdrop, draw, SIZES, trace } from './draw.ts'
import {
  boundsOf,
  fit,
  FIT_MARGIN,
  gridLines,
  gridStep,
  pan,
  toScene,
  toScreen,
  zoom,
} from './view.ts'

const SIZE = { width: 800, height: 600 }

describe('the view', () => {
  it('turns scene points into screen pixels and back, with y pointing up in the scene', () => {
    const view = { center: point(1, 1), scale: 100 }
    expect(toScreen(view, SIZE, point(1, 1))).toEqual({ x: 400, y: 300 })
    expect(toScreen(view, SIZE, point(2, 2))).toEqual({ x: 500, y: 200 })
    expect(toScene(view, SIZE, { x: 500, y: 200 })).toEqual({ x: 2, y: 2 })
  })

  it('fits whole circles, not only their centres, leaving a margin for labels', () => {
    const figure: Figure<ReturnType<typeof point>> = new Map([
      ['A', { kind: 'point', at: point(-1, 0) }],
      ['c', { kind: 'circle', center: point(-1, 0), radius: 2 }],
    ])
    const b = boundsOf(figure)!
    expect(b).toEqual({ minX: -3, minY: -2, maxX: 1, maxY: 2 })
    const view = fit(b, SIZE)
    // 4 × 4 units in 528 px of height: the height decides
    expect(view.scale).toBeCloseTo((600 - 2 * FIT_MARGIN) / 4)
    expect(view.center).toEqual({ x: -1, y: 0 })
    // Nothing is cut: every corner of the box is on screen
    for (const p of [point(-3, -2), point(1, 2)]) {
      const s = toScreen(view, SIZE, p)
      expect(s.x).toBeGreaterThanOrEqual(0)
      expect(s.y).toBeGreaterThanOrEqual(0)
      expect(s.x).toBeLessThanOrEqual(SIZE.width)
      expect(s.y).toBeLessThanOrEqual(SIZE.height)
    }
  })

  it('fits only the names asked for', () => {
    const figure: Figure<ReturnType<typeof point>> = new Map([
      ['A', { kind: 'point', at: point(0, 0) }],
      ['far', { kind: 'point', at: point(100, 100) }],
    ])
    expect(boundsOf(figure, ['A'])).toEqual({ minX: 0, minY: 0, maxX: 0, maxY: 0 })
  })

  it('zooms about a screen point, which stays on the same scene point', () => {
    const view = { center: point(0, 0), scale: 50 }
    const at = { x: 600, y: 150 }
    const before = toScene(view, SIZE, at)
    const after = zoom(view, SIZE, 2, at)
    expect(after.scale).toBe(100)
    const moved = toScene(after, SIZE, at)
    expect(moved.x).toBeCloseTo(before.x)
    expect(moved.y).toBeCloseTo(before.y)
  })

  it('pans so that the plane follows the pointer', () => {
    const view = { center: point(0, 0), scale: 50 }
    const p = point(1, 1)
    const s = toScreen(view, SIZE, p)
    const moved = toScreen(pan(view, 30, -20), SIZE, p)
    expect(moved).toEqual({ x: s.x + 30, y: s.y - 20 })
  })

  it('spaces the grid at 1, 2 or 5 times a power of ten, and covers the whole screen', () => {
    expect(gridStep(100)).toBe(0.5)
    expect(gridStep(10)).toBe(5)
    expect(gridStep(28)).toBe(1)
    const { xs, ys, step } = gridLines({ center: point(0.3, -0.2), scale: 100 }, SIZE)
    expect(step).toBe(0.5)
    // No gap wider than one step at any edge
    expect(Math.min(...xs)).toBeLessThan(step * 100)
    expect(SIZE.width - Math.max(...xs)).toBeLessThan(step * 100)
    expect(Math.min(...ys)).toBeLessThan(step * 100)
    expect(SIZE.height - Math.max(...ys)).toBeLessThan(step * 100)
  })
})

describe('drawing a step', () => {
  // A triangle with two classes of equal segments and one of angles
  const figure: Figure<ReturnType<typeof point>> = new Map([
    ['A', { kind: 'point', at: point(0, 0) }],
    ['B', { kind: 'point', at: point(4, 0) }],
    ['C', { kind: 'point', at: point(2, 3) }],
    ['AB', { kind: 'segment', from: point(0, 0), to: point(4, 0), length: 4 }],
    ['AC', { kind: 'segment', from: point(0, 0), to: point(2, 3), length: Math.sqrt(13) }],
    ['BC', { kind: 'segment', from: point(4, 0), to: point(2, 3), length: Math.sqrt(13) }],
    ['h', { kind: 'segment', from: point(2, 3), to: point(2, 0), length: 3 }],
    [
      'a',
      { kind: 'angle', vertex: point(0, 0), from: point(4, 0), to: point(2, 3), degrees: 56.3 },
    ],
    [
      'b',
      { kind: 'angle', vertex: point(4, 0), from: point(2, 3), to: point(0, 0), degrees: 56.3 },
    ],
  ])
  const state: VisualState = {
    scene: 's',
    visible: ['A', 'B', 'C', 'AB', 'AC', 'BC', 'h', 'a', 'b'],
    highlighted: ['AB'],
    classes: [
      { members: ['AB'], mark: { kind: 'tick', count: 1 } },
      { members: ['AC', 'BC'], mark: { kind: 'tick', count: 2 } },
      { members: ['a', 'b'], mark: { kind: 'arc', count: 1 } },
    ],
    roles: { h: 'auxiliary' },
  }
  const shapes = draw(figure, state, fit(boundsOf(figure), SIZE), SIZE)
  const byKey = (k: string) => shapes.find((s) => s.key === k)

  it('marks each class with its colour and its number of ticks', () => {
    expect(byKey('AB')?.className).toContain('equal-1')
    expect(byKey('AC')?.className).toContain('equal-2')
    expect(shapes.filter((s) => s.key.startsWith('AB-tick'))).toHaveLength(1)
    expect(shapes.filter((s) => s.key.startsWith('AC-tick'))).toHaveLength(2)
    expect(shapes.filter((s) => s.key.startsWith('BC-tick'))).toHaveLength(2)
  })

  it('gives angles their arcs, in the colour of their own class', () => {
    expect(byKey('a-arc1')?.className).toContain('equal-1')
    expect(byKey('a-arc2')).toBeUndefined()
  })

  it('draws construction lines dashed and thinner', () => {
    expect(byKey('h')?.className).toContain('auxiliary')
    expect(byKey('h')).toMatchObject({ width: SIZES.auxiliary })
  })

  it('highlights without a colour of its own: wider, on a halo, drawn underneath', () => {
    expect(byKey('AB')).toMatchObject({ width: SIZES.line * 2 })
    expect(byKey('AB-halo')).toMatchObject({ width: SIZES.line * 4, className: 'halo' })
    expect(shapes.indexOf(byKey('AB-halo')!)).toBeLessThan(shapes.indexOf(byKey('AC')!))
  })

  it('draws points above lines and labels on top, each label away from the middle', () => {
    const kinds = shapes.map((s) => s.type)
    expect(kinds.lastIndexOf('path')).toBeLessThan(kinds.indexOf('point'))
    expect(kinds.lastIndexOf('point')).toBeLessThan(kinds.indexOf('label'))
    const a = byKey('A') as { cx: number; cy: number }
    const label = byKey('A-label') as { x: number; y: number }
    // A is bottom left, so its label goes further left and down
    expect(label.x).toBeLessThan(a.cx)
    expect(label.y).toBeGreaterThan(a.cy)
  })

  it('leaves out an object missing from the figure, as an optional point that does not exist', () => {
    const partial = new Map(figure)
    partial.delete('C')
    const out = draw(partial, state, fit(boundsOf(partial), SIZE), SIZE)
    expect(out.some((s) => s.key === 'C')).toBe(false)
  })
})

describe('the charts of the disk and the sphere', () => {
  it('draw the disk in its own coordinates and the hemisphere seen from the front', () => {
    const p = hyperbolic.fromScene([0.3, -0.4])
    expect(diskChart.toChart(p).x).toBeCloseTo(0.3, 14)
    expect(diskChart.toChart(p).y).toBeCloseTo(-0.4, 14)
    // Latitude 30°, longitude 0: on the vertical through the middle, half way up
    const q = hemisphereChart.toChart(sphere.fromScene([30, 0]))
    expect(q.x).toBeCloseTo(0, 14)
    expect(q.y).toBeCloseTo(0.5, 14)
    expect(hemisphereChart.toChart(sphere.fromScene([0, 120])).visible).toBe(false)
  })

  it('give back the point drawn at a place, and stop a point short of the edge', () => {
    for (const chart of [diskChart, hemisphereChart]) {
      const c = chart.toChart(chart.fromChart({ x: 0.2, y: -0.6 }))
      expect(c.x).toBeCloseTo(0.2, 12)
      expect(c.y).toBeCloseTo(-0.6, 12)
      const out = chart.toChart(chart.fromChart({ x: 3, y: 4 }))
      expect(Math.hypot(out.x, out.y)).toBeCloseTo(EDGE, 12)
      expect(out.x / out.y).toBeCloseTo(3 / 4, 12)
    }
  })
})

describe('drawing in the disk and on the sphere', () => {
  const UNIT = fit({ minX: -1, minY: -1, maxX: 1, maxY: 1 }, SIZE)
  /** Screen pixels back to drawing coordinates */
  const back = (p: { x: number; y: number }) => toScene(UNIT, SIZE, p)
  const points = (d: string) =>
    [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => back({ x: +m[1]!, y: +m[2]! }))

  const triangle = (space: string, a: number[], b: number[], c: number[]) => {
    const s = sceneDef.parse({
      space,
      points: { A: { at: a }, B: { at: b }, C: { at: c } },
      objects: {
        AB: { segment: ['A', 'B'] },
        BC: { segment: ['B', 'C'] },
        CA: { segment: ['C', 'A'] },
        aA: { angle: ['B', 'A', 'C'] },
        cA: { circle: { center: 'A', through: 'B' } },
        ABC: { polygon: ['A', 'B', 'C'] },
      },
    })
    const geometry = geometryOf(s.space)
    const e = evaluate(geometry.space, s, defaultPositions(geometry.space, s))
    if (!e.ok) throw new Error(e.reason)
    const state: VisualState = {
      scene: 's',
      visible: ['A', 'B', 'C', 'AB', 'BC', 'CA', 'aA', 'cA', 'ABC'],
      highlighted: [],
      classes: [{ members: ['BC', 'CA'], mark: { kind: 'tick', count: 2 } }],
      roles: {},
    }
    return { figure: e.figure, shapes: draw(e.figure, state, UNIT, SIZE, geometry) }
  }
  const pathOf = (shapes: ReturnType<typeof draw>, key: string) =>
    (shapes.find((s) => s.key === key) as { d: string }).d

  it('follows a hyperbolic line: an arc of the circle that meets the edge at right angles', () => {
    const { shapes } = triangle('poincare-disk', [0.5, 0], [0, 0.5], [0, 0])
    // The line through (0.5, 0) and (0, 0.5) is the circle with centre (1.25, 1.25), radius √2.125
    const on = points(pathOf(shapes, 'AB'))
    expect(on.length).toBeGreaterThan(5)
    // Within the rounding of the drawing to a hundredth of a pixel
    for (const p of on) expect(Math.hypot(p.x - 1.25, p.y - 1.25)).toBeCloseTo(Math.sqrt(2.125), 3)
  })

  it('draws a hyperbolic circle as a closed curve, and an angle with its true size on screen', () => {
    const { figure, shapes } = triangle('poincare-disk', [0.2, 0.1], [0.7, 0.2], [0.4, 0.6])
    const circle = points(pathOf(shapes, 'cA'))
    const [first, last] = [circle[0]!, circle.at(-1)!]
    expect(Math.hypot(first.x - last.x, first.y - last.y)).toBeLessThan(0.01)
    // The disk keeps angles: the arc at A spans the angle of the figure, not that of the chords
    const arc = pathOf(shapes, 'aA-arc1').match(/^M(\S+) (\S+)A.* (\S+) (\S+)$/)!
    const [sx, sy, ex, ey] = arc.slice(1).map(Number) as [number, number, number, number]
    const a = shapes.find((s) => s.key === 'A') as { cx: number; cy: number }
    const turn = Math.atan2(sy - a.cy, sx - a.cx) - Math.atan2(ey - a.cy, ex - a.cx)
    const spanned = Math.abs(turn) * (180 / Math.PI)
    const degrees = (figure.get('aA') as { degrees: number }).degrees
    expect(Math.min(spanned, 360 - spanned)).toBeCloseTo(degrees, 0)
  })

  it('hides what is behind the sphere, and cuts a curve where it goes there', () => {
    // C is at longitude 170°, on the far side
    const { shapes } = triangle('sphere', [0, -30], [0, 30], [0, 170])
    expect(shapes.some((s) => s.key === 'C')).toBe(false)
    expect(shapes.some((s) => s.key === 'C-label')).toBe(false)
    // BC runs from B to the edge: its last point is on the outline
    const bc = points(pathOf(shapes, 'BC'))
    expect(Math.hypot(bc.at(-1)!.x, bc.at(-1)!.y)).toBeCloseTo(1, 3)
    // A triangle partly out of sight is not filled
    expect(shapes.some((s) => s.key === 'ABC')).toBe(false)
    // Ticks only where the middle of a side is in sight: not BC's, at longitude 100°, nor CA's,
    // at −110° (from 170° to −30° the short way goes behind)
    expect(shapes.some((s) => s.key.startsWith('BC-tick'))).toBe(false)
    expect(shapes.some((s) => s.key.startsWith('CA-tick'))).toBe(false)
  })

  it('draws a whole triangle in front of the sphere, filled and marked', () => {
    const { shapes } = triangle('sphere', [0, -30], [0, 30], [50, 0])
    expect(shapes.some((s) => s.key === 'ABC')).toBe(true)
    expect(shapes.filter((s) => s.key.startsWith('BC-tick'))).toHaveLength(2)
  })

  it('puts the edge behind the disk, and meridians and parallels behind the sphere', () => {
    expect(backdrop('plane', UNIT, SIZE)).toEqual([])
    expect(backdrop('disk', UNIT, SIZE).map((s) => s.className)).toEqual(['model-edge'])
    const sphereBack = backdrop('hemisphere', UNIT, SIZE)
    expect(sphereBack.filter((s) => s.className === 'graticule')).toHaveLength(10)
    expect(sphereBack.at(-1)).toMatchObject({
      type: 'circle',
      r: Math.round(UNIT.scale * 100) / 100,
    })
  })

  it('traces a curve in the runs that can be seen, cut where it goes out of sight', () => {
    const place = (t: number) => ({ x: t, y: 0, visible: t < 0.25 || t > 0.75 })
    const runs = trace((t) => t, 0, 1, place)
    expect(runs).toHaveLength(2)
    expect(runs[0]!.at(-1)!.x).toBeCloseTo(0.25, 9)
    expect(runs[1]![0]!.x).toBeCloseTo(0.75, 9)
  })
})
