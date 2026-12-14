import { describe, expect, it } from 'vitest'
import { point } from '../engine/plane.ts'
import type { Figure } from '../engine/lesson/scene.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { draw, SIZES } from './draw.ts'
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
