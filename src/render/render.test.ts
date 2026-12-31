import { describe, expect, it } from 'vitest'
import { point } from '../engine/plane.ts'
import type { Figure, Value } from '../engine/lesson/scene.ts'
import { hyperbolic, sphere } from '../engine/space/curved.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { evaluate, defaultPositions } from '../engine/lesson/scene.ts'
import { sceneDef } from '../engine/lesson/schema.ts'
import { centralChart, diskChart, EDGE, geometryOf, hemisphereChart, planeChart } from './chart.ts'
import { axes, backdrop, draw, SIZES, trace } from './draw.ts'
import {
  axisTicks,
  boundsOf,
  fit,
  FIT_MARGIN,
  FIT_SIDE_LABELS,
  FIT_TOP,
  gridLines,
  gridStep,
  including,
  nearest,
  pan,
  pinch,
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

  it('can leave more room at the top, for the buttons of the view', () => {
    const b = { minX: -2, minY: -2, maxX: 2, maxY: 2 }
    const view = fit(b, SIZE, FIT_TOP)
    expect(toScreen(view, SIZE, point(0, 2)).y).toBeCloseTo(FIT_TOP)
    expect(toScreen(view, SIZE, point(0, -2)).y).toBeCloseTo(SIZE.height - FIT_MARGIN)
  })

  it('fits only the names asked for', () => {
    const figure: Figure<ReturnType<typeof point>> = new Map([
      ['A', { kind: 'point', at: point(0, 0) }],
      ['far', { kind: 'point', at: point(100, 100) }],
    ])
    expect(boundsOf(figure, ['A'])).toEqual({ minX: 0, minY: 0, maxX: 0, maxY: 0 })
  })

  it('follows the point where two lines meet only while it is near', () => {
    const at = (x: number): Figure<ReturnType<typeof point>> =>
      new Map([
        ['r', { kind: 'line', a: point(0, 0), b: point(2, 1) }],
        ['X', { kind: 'point', at: point(x, 0) }],
      ])
    expect(boundsOf(at(4), undefined, new Set(['X']))?.maxX).toBe(4)
    expect(boundsOf(at(400), undefined, new Set(['X']))).toEqual({
      minX: 0,
      minY: 0,
      maxX: 2,
      maxY: 1,
    })
  })

  it('does not follow what is drawn as far as a meeting point far away', () => {
    const at = (x: number): Figure<ReturnType<typeof point>> =>
      new Map([
        ['r', { kind: 'line', a: point(0, 0), b: point(2, 1) }],
        ['X', { kind: 'point', at: point(x, 0) }],
        ['OX', { kind: 'segment', from: point(0, 0), to: point(x, 0), length: x }],
      ])
    // Also when the point itself is not listed
    for (const names of [undefined, ['r', 'OX']]) {
      expect(boundsOf(at(4), names, new Set(['X']))?.maxX).toBe(4)
      expect(boundsOf(at(400), names, new Set(['X']))?.maxX).toBe(2)
    }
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

  it('keeps under two fingers what was under them, while they part and move', () => {
    const view = { center: point(1, 0), scale: 50 }
    const from = [
      { x: 300, y: 300 },
      { x: 400, y: 300 },
    ] as const
    const to = [
      { x: 250, y: 200 },
      { x: 450, y: 200 },
    ] as const
    const after = pinch(view, SIZE, from, to)
    expect(after.scale).toBe(100)
    from.forEach((f, i) => {
      const now = toScreen(after, SIZE, toScene(view, SIZE, f))
      expect(now.x).toBeCloseTo(to[i]!.x)
      expect(now.y).toBeCloseTo(to[i]!.y)
    })
    // Two fingers that do not move change nothing, and two at one place do not break the view
    expect(pinch(view, SIZE, from, from)).toEqual(view)
    expect(pinch(view, SIZE, [from[0], from[0]], to).scale).toBeGreaterThan(0)
  })

  it('takes the nearest point under a finger, of two at one place the one drawn last', () => {
    const places = [
      { name: 'A', x: 10, y: 10 },
      { name: 'B', x: 20, y: 10 },
      { name: 'C', x: 20, y: 10 },
    ]
    expect(nearest(places, { x: 12, y: 10 }, 22)?.name).toBe('A')
    expect(nearest(places, { x: 19, y: 10 }, 22)?.name).toBe('C')
    expect(nearest(places, { x: 90, y: 10 }, 22)).toBeUndefined()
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

  it('keeps unit squares when asked, unless they would be too small to see', () => {
    const at = (scale: number) => gridLines({ center: point(0, 0), scale }, SIZE, 1).step
    expect([300, 100, 10].map(at)).toEqual([1, 1, 1])
    expect(at(2)).toBeGreaterThan(1)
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
    labels: {},
  }
  const shapes = draw(figure, state, fit(boundsOf(figure), SIZE), SIZE)
  const byKey = (k: string) => shapes.find((s) => s.key === k)

  it('fills only a requested disk and keeps its circumference separate', () => {
    const circles: Figure<ReturnType<typeof point>> = new Map([
      ['c', { kind: 'circle', center: point(0, 0), radius: 2, disk: true }],
      ['d', { kind: 'circle', center: point(0, 0), radius: 3 }],
    ])
    const drawn = draw(
      circles,
      { ...state, visible: ['c', 'd'], classes: [], parts: { c: 1 } },
      fit(boundsOf(circles), SIZE),
      SIZE,
    )
    expect(drawn.map((s) => s.key)).toEqual(['c-disk', 'c', 'd'])
    expect(drawn[0]).toMatchObject({ className: 'fill area part-1', width: 0 })
    expect(drawn[1]).toMatchObject({ className: 'stroke part-1' })
  })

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

  it('gives a part its own colour, on what is written on it too, and never ticks', () => {
    const told = {
      ...state,
      classes: [],
      parts: { AB: 1, a: 1, h: 2 } as const,
      labels: { AB: 'c' },
    }
    const out = draw(figure, told, fit(boundsOf(figure), SIZE), SIZE)
    const of = (k: string) => out.find((s) => s.key === k)?.className
    expect(of('AC')).toContain('ink')
    expect(of('a-arc1')).toContain('part-1')
    expect(of('a-sector')).toContain('part-1')
    // A construction line the text speaks of is no longer in the background
    expect(of('h')).toBe('stroke part-2')
    expect(of('AB-label')).toBe('label of-part-1')
    expect(out.some((s) => s.key.includes('-tick'))).toBe(false)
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

describe('writing beside the figure', () => {
  // A horizontal side, then a vertical one, as in the lesson on the Euclidean plane
  const corner = (bx: number): Figure<ReturnType<typeof point>> =>
    new Map([
      ['A', { kind: 'point', at: point(0, 0) }],
      ['B', { kind: 'point', at: point(bx, 3) }],
      ['H', { kind: 'point', at: point(bx, 0) }],
      ['AH', { kind: 'segment', from: point(0, 0), to: point(bx, 0), length: Math.abs(bx) }],
      ['HB', { kind: 'segment', from: point(bx, 0), to: point(bx, 3), length: 3 }],
      ['AB', { kind: 'segment', from: point(0, 0), to: point(bx, 3), length: 5 }],
    ])
  const written: VisualState = {
    scene: 's',
    visible: ['A', 'B', 'H', 'AH', 'HB', 'AB'],
    highlighted: [],
    classes: [],
    roles: {},
    labels: { A: '(x₁, y₁)', AH: '|x₂ − x₁|', HB: '|y₂ − y₁|' },
  }
  const labelsOf = (bx: number, size = SIZE) => {
    const figure = corner(bx)
    const view = fit(boundsOf(figure), size, FIT_TOP, FIT_SIDE_LABELS)
    const shapes = draw(figure, written, view, size)
    return new Map(shapes.flatMap((s) => (s.type === 'label' ? [[s.key, s] as const] : [])))
  }

  it('writes after the name of a point and beside a segment, outside the figure', () => {
    const labels = labelsOf(4)
    expect(labels.get('A-label')!.text).toBe('A (x₁, y₁)')
    expect(labels.get('B-label')!.text).toBe('B')
    const view = fit(boundsOf(corner(4)), SIZE, FIT_TOP, FIT_SIDE_LABELS)
    const h = toScreen(view, SIZE, point(4, 0))
    expect(labels.get('AH-label')!.y).toBeGreaterThan(h.y)
    expect(labels.get('HB-label')!.x).toBeGreaterThan(h.x)
  })

  it('keeps every text inside the screen and off the others, also when narrow or turned over', () => {
    for (const size of [SIZE, { width: 375, height: 255 }])
      for (const bx of [4, -4]) {
        const all = [...labelsOf(bx, size).values()]
        const half = (t: string) => ([...t].length * SIZES.labelCharacter) / 2
        for (const a of all) {
          expect(a.x - half(a.text)).toBeGreaterThan(0)
          expect(a.x + half(a.text)).toBeLessThan(size.width)
          for (const b of all)
            if (a !== b)
              expect(
                Math.abs(a.x - b.x) >= half(a.text) + half(b.text) || Math.abs(a.y - b.y) >= 16,
              ).toBe(true)
        }
      }
  })

  it('leaves out what has no room beside its segment, never the names of the points', () => {
    const labels = labelsOf(4, { width: 320, height: 155 })
    expect(labels.has('AH-label')).toBe(false)
    expect(['A', 'B', 'H'].every((n) => labels.has(`${n}-label`))).toBe(true)
  })

  it('writes nothing beside a segment shrunk to a point', () => {
    expect(labelsOf(0).has('AH-label')).toBe(false)
    expect(labelsOf(0).has('HB-label')).toBe(true)
  })
})

describe('marks that say what a thing is', () => {
  const [O, A, B] = [point(0, 0), point(2, 0), point(0, 2)]
  const figure: Figure<typeof O> = new Map<string, Value<typeof O>>([
    ['AOB', { kind: 'angle', vertex: O, from: A, to: B, degrees: 90, right: true }],
    ['OAB', { kind: 'polygon', vertices: [O, A, B], area: 0.5 }],
    ['OA', { kind: 'segment', from: O, to: A, length: 2 }],
  ])
  const draws = (visible: string[]) =>
    draw(
      figure,
      { scene: 's', visible, highlighted: [], classes: [], roles: {}, labels: {} },
      { center: point(1, 1), scale: 100 },
      SIZE,
    )

  it('marks a right angle with a square, not with an arc', () => {
    const mark = draws(['AOB']).find((s) => s.key === 'AOB-arc1')
    expect(mark?.type === 'path' && mark.d).not.toContain('A')
    expect(mark?.type === 'path' && mark.d.match(/L/g)).toHaveLength(2)
  })

  it('outlines a figure whose sides are not drawn one by one', () => {
    const fill = (visible: string[]) => {
      const s = draws(visible).find((x) => x.key === 'OAB')
      return s?.type === 'path' ? s.className : ''
    }
    expect(fill(['OAB'])).toContain('outlined')
    expect(fill(['OAB', 'OA'])).not.toContain('outlined')
  })

  it('writes inside a polygon, or nothing where there is no room', () => {
    const label = (scale: number) =>
      draw(
        figure,
        {
          scene: 's',
          visible: ['OAB'],
          highlighted: [],
          classes: [],
          roles: {},
          labels: { OAB: 'a²' },
        },
        { center: point(1, 1), scale },
        SIZE,
      ).find((s) => s.type === 'label')
    const at = label(100)
    if (at?.type !== 'label') throw new Error('no label')
    const p = toScene({ center: point(1, 1), scale: 100 }, SIZE, at)
    expect(p.x > 0 && p.y > 0 && p.x + p.y < 2).toBe(true)
  })

  it('tells each class of equal areas by a colour and a pattern', () => {
    const count = 2
    const shapes = draw(
      figure,
      {
        scene: 's',
        visible: ['OAB'],
        highlighted: [],
        classes: [{ members: ['OAB'], mark: { kind: 'pattern', count } }],
        roles: {},
        labels: {},
      },
      { center: point(1, 1), scale: 100 },
      SIZE,
    )
    const [tint, pattern] = shapes
    expect(tint).toMatchObject({ key: 'OAB', className: 'fill area equal-2 outlined' })
    expect(pattern).toMatchObject({ key: 'OAB-pattern', pattern: 2 })
    expect(tint?.type === 'path' && pattern?.type === 'path' && tint.d === pattern.d).toBe(true)
    // With no class, neither
    expect(draws(['OAB']).map((s) => s.key)).toEqual(['OAB'])
  })
})

describe('writing inside the angles', () => {
  // The last steps of I.32: at C, the exterior angle ACD around its two parts
  const [A, B, C, D, E] = [
    point(-0.6, 1.8),
    point(-2, 0),
    point(0.8, 0),
    point(2.9, 0),
    point(2.06, 1.62),
  ]
  const angle = (from: typeof A, vertex: typeof A, to: typeof A, degrees: number) =>
    ({ kind: 'angle', from, vertex, to, degrees }) as const
  const figure: Figure<typeof A> = new Map<string, Value<typeof A>>([
    ['A', { kind: 'point', at: A }],
    ['B', { kind: 'point', at: B }],
    ['C', { kind: 'point', at: C }],
    ['D', { kind: 'point', at: D }],
    ['CA', { kind: 'segment', from: C, to: A, length: 2.28 }],
    ['CD', { kind: 'segment', from: C, to: D, length: 2.1 }],
    ['CE', { kind: 'segment', from: C, to: E, length: 2.05 }],
    ['ACE', angle(A, C, E, 75.8)],
    ['ECD', angle(E, C, D, 52.1)],
    ['ACD', angle(A, C, D, 127.9)],
  ])
  const state: VisualState = {
    scene: 's',
    visible: [...figure.keys()],
    highlighted: [],
    classes: [
      { members: ['ACE'], mark: { kind: 'arc', count: 1 } },
      { members: ['ECD'], mark: { kind: 'arc', count: 2 } },
    ],
    roles: {},
    labels: { ACE: 'α', ECD: 'β', ACD: 'δ' },
  }
  const view = fit(boundsOf(figure), SIZE, FIT_TOP)
  const shapes = draw(figure, state, view, SIZE)
  const c = toScreen(view, SIZE, C)
  const at = (key: string) => {
    const s = shapes.find((x) => x.key === key)
    if (s?.type !== 'label') throw new Error(key)
    return s
  }
  /** Degrees counterclockwise from CD, and distance from C, on screen */
  const polar = (key: string) => {
    const s = at(key)
    return {
      degrees: (Math.atan2(c.y - s.y, s.x - c.x) * 180) / Math.PI,
      distance: Math.hypot(s.x - c.x, s.y - c.y),
    }
  }

  it('puts each letter between the sides of its own angle, past its arcs', () => {
    expect(polar('ECD-label').degrees).toBeGreaterThan(5)
    expect(polar('ECD-label').degrees).toBeLessThan(47)
    expect(polar('ACE-label').degrees).toBeGreaterThan(57)
    expect(polar('ACE-label').degrees).toBeLessThan(123)
    expect(polar('ECD-label').distance).toBeGreaterThan(SIZES.arc + SIZES.arcGap)
  })

  it('draws an angle around the marked ones at its vertex farther out', () => {
    const arc = shapes.find((s) => s.key === 'ACD-arc1')
    expect(arc?.type === 'path' && arc.d).toContain(`A${SIZES.outerArc} `)
    expect(polar('ACD-label').distance).toBeGreaterThan(SIZES.outerArc)
    // Beside its arc, even when a line of the figure runs along the middle of the angle
    expect(polar('ACD-label').distance).toBeLessThan(SIZES.outerArc + 30)
  })
})

describe('naming a point where angles are marked', () => {
  const E0 = point(0, 0)
  const [A, B, C, D] = [point(-2.4, -1), point(2.4, 1), point(-2.2, 1.2), point(2.2, -1.2)]
  const angle = (from: typeof A, to: typeof A) =>
    ({ kind: 'angle', from, vertex: E0, to, degrees: 0 }) as const
  const figure: Figure<typeof A> = new Map<string, Value<typeof A>>([
    ['E', { kind: 'point', at: E0 }],
    ['AB', { kind: 'segment', from: A, to: B, length: 5.2 }],
    ['CD', { kind: 'segment', from: C, to: D, length: 5 }],
    ['AEC', angle(A, C)],
    ['CEB', angle(C, B)],
    ['DEB', angle(D, B)],
    ['AED', angle(A, D)],
  ])
  const far = (angles: string[]) => {
    const state: VisualState = {
      scene: 's',
      visible: ['E', 'AB', 'CD', ...angles],
      highlighted: [],
      classes: [],
      roles: {},
      labels: Object.fromEntries(angles.map((n) => [n, 'α'])),
    }
    const view = { center: E0, scale: 60 }
    const e = toScreen(view, SIZE, E0)
    const shapes = draw(figure, state, view, SIZE)
    const at = (key: string) => {
      const s = shapes.find((x) => x.key === key)
      return s?.type === 'label' ? { x: s.x - e.x, y: s.y - e.y } : undefined
    }
    return { name: at('E-label')!, letters: angles.map((n) => at(`${n}-label`)) }
  }

  it('goes out of the marked angles when it can, past their arcs when it cannot', () => {
    const one = far(['CEB']).name
    // CEB is the angle above: the name is not in it, and as near as any other
    expect(one.y).toBeGreaterThan(0)
    expect(Math.hypot(one.x, one.y)).toBeLessThan(SIZES.arc)
    const all = far(['AEC', 'CEB', 'DEB', 'AED'])
    expect(Math.hypot(all.name.x, all.name.y)).toBeGreaterThan(SIZES.arc + 6)
    // And leaves room for the letter of the angle it is in
    for (const l of all.letters)
      if (l) expect(Math.hypot(l.x - all.name.x, l.y - all.name.y)).toBeGreaterThan(9)
    expect(all.letters.filter(Boolean)).toHaveLength(4)
  })
})

describe('writing in an angle with little room', () => {
  const [A, B, C] = [point(0, 1), point(-0.8, -0.6), point(0.8, -0.6)]
  const figure: Figure<typeof A> = new Map<string, Value<typeof A>>([
    ['A', { kind: 'point', at: A }],
    ['B', { kind: 'point', at: B }],
    ['C', { kind: 'point', at: C }],
    ['AB', { kind: 'segment', from: A, to: B, length: 1.8 }],
    ['AC', { kind: 'segment', from: A, to: C, length: 1.8 }],
    ['BC', { kind: 'segment', from: B, to: C, length: 1.6 }],
    ['BAC', { kind: 'angle', from: B, vertex: A, to: C, degrees: 53 }],
  ])
  const state: VisualState = {
    scene: 's',
    visible: [...figure.keys()],
    highlighted: [],
    classes: [],
    roles: {},
    labels: { BAC: 'α' },
  }
  const label = (scale: number) => {
    const view = { center: point(0, 0), scale }
    const s = draw(figure, state, view, SIZE).find((x) => x.key === 'BAC-label')
    return s?.type === 'label' && { y: s.y, base: toScreen(view, SIZE, B).y }
  }

  it('writes the letter inside the triangle, or not at all', () => {
    const large = label(80)
    expect(large && large.y < large.base).toBe(true)
    // So small that the only free places are past the opposite side
    for (const scale of [10, 15, 20, 25, 30, 40]) {
      const small = label(scale)
      if (small) expect(small.y).toBeLessThan(small.base)
    }
    expect(label(10)).toBeFalsy()
  })
})

describe('drawing a whole line', () => {
  const state = (visible: string[]): VisualState => ({
    scene: 's',
    visible,
    highlighted: [],
    classes: [],
    roles: {},
    labels: {},
  })
  const pathOf = (shapes: ReturnType<typeof draw>) => {
    const s = shapes.find((x) => x.key === 'r')
    return s?.type === 'path' ? s.d : ''
  }
  const numbers = (d: string) => d.match(/-?\d+(\.\d+)?/g)!.map(Number)

  it('crosses the whole screen in the plane, however far the view has moved', () => {
    const figure: Figure<ReturnType<typeof point>> = new Map([
      ['r', { kind: 'line', a: point(0, 0), b: point(1, 0) }],
    ])
    for (const x of [0, 5000]) {
      const view = { center: point(x, 0), scale: 50 }
      const [x1, y1, x2, y2] = numbers(pathOf(draw(figure, state(['r']), view, SIZE)))
      expect(Math.min(x1!, x2!)).toBeLessThan(0)
      expect(Math.max(x1!, x2!)).toBeGreaterThan(SIZE.width)
      expect([y1, y2]).toEqual([300, 300])
    }
  })

  it('keeps the labels of its points off the line', () => {
    const figure: Figure<ReturnType<typeof point>> = new Map([
      ['A', { kind: 'point', at: point(-2, 0) }],
      ['B', { kind: 'point', at: point(2, 0) }],
      ['r', { kind: 'line', a: point(-2, 0), b: point(2, 0) }],
    ])
    const view = { center: point(0, 0), scale: 100 }
    const labels = draw(figure, state(['A', 'B', 'r']), view, SIZE).filter(
      (s) => s.type === 'label',
    )
    expect(labels.map((s) => s.text)).toEqual(['A', 'B'])
    for (const s of labels) {
      // The line runs along y = 300; the label stays near its point, above or below it
      expect(Math.abs(s.y - 300)).toBeGreaterThan(9)
      expect(Math.abs(s.x - (s.text === 'A' ? 200 : 600))).toBeLessThan(SIZES.labelOffset)
    }
  })

  it('reaches the edge of the disk on both sides', () => {
    const geometry = geometryOf('poincare-disk')
    const figure = new Map([
      [
        'r',
        {
          kind: 'line' as const,
          a: hyperbolic.fromScene([-0.5, -0.4]),
          b: hyperbolic.fromScene([0.5, -0.4]),
        },
      ],
    ])
    const view = { center: point(0, 0), scale: 250 }
    const n = numbers(pathOf(draw(figure, state(['r']), view, SIZE, geometry)))
    const fromCentre = (x: number, y: number) => Math.hypot(x - 400, y - 300)
    expect(fromCentre(n[0]!, n[1]!)).toBeCloseTo(250, 1)
    expect(fromCentre(n.at(-2)!, n.at(-1)!)).toBeCloseTo(250, 1)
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

  it('keeps horizon rays out of the central chart', () => {
    const chart = centralChart()
    expect(chart.toChart(sphere.fromScene([0, 0]))).toMatchObject({ visible: true })
    for (const longitude of [-90, 90, 180])
      expect(chart.toChart(sphere.fromScene([0, longitude])).visible).toBe(false)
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
      labels: {},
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
    // A triangle partly out of sight is filled up to the outline, and no farther
    const filled = points(pathOf(shapes, 'ABC'))
    expect(Math.max(...filled.map((p) => Math.hypot(p.x, p.y)))).toBeLessThan(1 + 1e-4)
    // What goes behind is drawn faint: the rest of BC, and C itself
    expect(shapes.some((s) => s.key === 'BC-behind')).toBe(true)
    expect(shapes.some((s) => s.key === 'C-behind')).toBe(true)
    // Ticks only where the middle of a side is in sight: not BC's, at longitude 100°, nor CA's,
    // at −110° (from 170° to −30° the short way goes behind)
    expect(shapes.some((s) => s.key.startsWith('BC-tick'))).toBe(false)
    expect(shapes.some((s) => s.key.startsWith('CA-tick'))).toBe(false)
  })

  it('keeps an antipodal distance without drawing a chosen arc or an undefined angle', () => {
    const { figure, shapes } = triangle('sphere', [0, 0], [0, 180], [30, 0])
    expect(figure.get('AB')).toMatchObject({ kind: 'segment', length: Math.PI })
    expect(figure.has('aA')).toBe(false)
    expect(shapes.some((shape) => shape.key === 'AB' || shape.key === 'ABC')).toBe(false)
  })

  it('draws a whole triangle in front of the sphere, filled and marked', () => {
    const { shapes } = triangle('sphere', [0, -30], [0, 30], [50, 0])
    expect(shapes.some((s) => s.key === 'ABC')).toBe(true)
    expect(shapes.filter((s) => s.key.startsWith('BC-tick'))).toHaveLength(2)
  })

  it('puts the edge behind the disk, and meridians and parallels behind the sphere', () => {
    expect(backdrop(planeChart, UNIT, SIZE)).toEqual([])
    expect(backdrop(diskChart, UNIT, SIZE).map((s) => s.className)).toEqual(['model-edge'])
    const sphereBack = backdrop(hemisphereChart, UNIT, SIZE)
    // Five parallels and the seven meridians in front, from 90° west to 90° east
    expect(sphereBack.filter((s) => s.className === 'graticule')).toHaveLength(12)
    expect(sphereBack.filter((s) => s.className === 'graticule behind').length).toBeGreaterThan(5)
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

describe('names above figures', () => {
  const figure: Figure<ReturnType<typeof point>> = new Map([
    ['P', { kind: 'point', at: point(0, 0) }],
    ['T', { kind: 'polygon', vertices: [point(-1, 0), point(1, 0), point(0, 2)], area: 2 }],
  ])
  const state: VisualState = {
    scene: 's',
    visible: ['T'],
    highlighted: [],
    classes: [],
    roles: {},
    labels: {},
  }
  const view = { center: point(0, 1), scale: 100 }

  it('write a name in the middle above its figure, clear of its highest point', () => {
    const shapes = draw(figure, state, view, SIZE, undefined, { T: 'isoscele' })
    const caption = shapes.find((s) => s.key === 'T-caption')
    const top = toScreen(view, SIZE, point(0, 2))
    expect(caption).toMatchObject({ type: 'label', text: 'isoscele', className: 'caption', x: 400 })
    expect((caption as { y: number }).y).toBe(top.y - SIZES.caption)
  })

  it('write nothing when there is no name', () => {
    expect(draw(figure, state, view, SIZE).some((s) => s.key.endsWith('-caption'))).toBe(false)
  })
})

describe('names and the buttons', () => {
  it('a figure moves aside from the buttons only as much as it must', () => {
    const box = { minX: -1, minY: -1, maxX: 1, maxY: 1 }
    const rightOf = (width: number) => {
      const size = { width, height: 250 }
      const view = fit(box, size, 30, 14, 18, 86)
      const left = toScreen(view, size, point(-1, 0)).x
      return { left, right: width - toScreen(view, size, point(1, 0)).x }
    }
    // Room on both sides: it stays in the middle
    expect(rightOf(433).left).toBeCloseTo(rightOf(433).right, 9)
    expect(rightOf(330).right).toBeCloseTo(86, 9)
    expect(rightOf(330).left).toBeGreaterThan(14)
    // Hardly any: it is as small as it needs to be
    expect(rightOf(220).right).toBeCloseTo(86, 9)
    expect(rightOf(220).left).toBeCloseTo(14, 9)
  })

  it('a name keeps out of the corner where the buttons stand', () => {
    const figure: Figure<ReturnType<typeof point>> = new Map([
      ['Tokyo', { kind: 'point', at: point(0, 0) }],
      ['Roma', { kind: 'point', at: point(-2, -0.2) }],
    ])
    const state: VisualState = {
      scene: 's',
      visible: ['Tokyo', 'Roma'],
      highlighted: [],
      classes: [],
      roles: {},
      labels: {},
    }
    const view = { center: point(-1, 0), scale: 100 }
    const size = { width: 300, height: 240 }
    const x = (corner?: { left: number; bottom: number }) => {
      const shapes = draw(figure, state, view, size, undefined, {}, corner)
      return (shapes.find((s) => s.key === 'Tokyo-label') as { x: number; y: number }) ?? {}
    }
    expect(x().x).toBeGreaterThan(260)
    const moved = x({ left: 262, bottom: 140 })
    expect(moved.x < 262 || moved.y > 140).toBe(true)
  })
})

describe('axes with numbers', () => {
  const view = { center: point(0, 0), scale: 60 }
  const numbers = (degrees?: number) =>
    axes(view, SIZE, axisTicks(view, SIZE, degrees), degrees).flatMap((s) =>
      s.type === 'label' && s.className.startsWith('axis-number') ? [s.text] : [],
    )

  it('writes them with a true minus, and none where the axes cross', () => {
    const texts = numbers()
    expect(texts).toContain('−3')
    expect(texts).toContain('3')
    expect(texts).not.toContain('0')
    expect(texts.join()).not.toContain('-')
  })

  it('counts degrees from where the axis begins', () => {
    const across = numbers(90).filter((t) => t.endsWith('°'))
    expect(across).toEqual(['90°', '180°', '270°', '360°', '450°', '540°'])
  })

  it('leaves out no part of what the scene asks to see', () => {
    expect(including(undefined, point(0, 0), point(4, -1))).toEqual({
      minX: 0,
      minY: -1,
      maxX: 4,
      maxY: 0,
    })
  })
})

describe('an angle that goes past 180°', () => {
  it('is drawn the long way round, to the left', () => {
    const figure = new Map<string, Value<ReturnType<typeof point>>>([
      [
        'a',
        {
          kind: 'angle',
          vertex: point(0, 0),
          from: point(1, 0),
          to: point(0, -1),
          degrees: 270,
          whole: true,
        },
      ],
    ])
    const state = {
      scene: 's',
      visible: ['a'],
      highlighted: [],
      classes: [],
      roles: {},
      labels: {},
    } as VisualState
    const shapes = draw(figure, state, { center: point(0, 0), scale: 100 }, SIZE)
    const arc = shapes.find((s) => s.key === 'a-arc1')
    // Large, and against the clock on a screen where y goes down
    expect(arc?.type === 'path' && arc.d).toMatch(/A22 22 0 1 0 /)

    const angle = figure.get('a')!
    if (angle.kind !== 'angle') throw new Error('Expected an angle')
    figure.set('a', { ...angle, onCircle: true })
    const onCircle = draw(figure, state, { center: point(0, 0), scale: 100 }, SIZE)
    expect(onCircle).toContainEqual(
      expect.objectContaining({ key: 'a-arc', d: 'M500 300A100 100 0 1 0 400 400' }),
    )
    expect(onCircle.some((shape) => shape.key === 'a-sector')).toBe(false)
  })
})

describe('sides in proportion', () => {
  const side = (x: number, y: number, length: number): Value<ReturnType<typeof point>> => ({
    kind: 'segment',
    from: point(x, y),
    to: point(x + length, y),
    length,
  })
  const textsOf = (long: number) => {
    const figure: Figure<ReturnType<typeof point>> = new Map([
      ['AB', side(0, 0, 2)],
      ['DE', side(0, 3, long)],
    ])
    const state: VisualState = {
      scene: 's',
      visible: ['AB', 'DE'],
      highlighted: [],
      classes: [],
      roles: {},
      labels: {},
      times: { DE: 'AB' },
    }
    return draw(figure, state, fit(boundsOf(figure), SIZE), SIZE)
  }

  it('says how many times the other one is, read off the figure, with a comma', () => {
    const written = (long: number) =>
      textsOf(long).flatMap((s) => (s.type === 'label' ? [[s.key, s.text]] : []))
    expect(written(4)).toEqual([['DE-label', '× 2']])
    expect(written(3)).toEqual([['DE-label', '× 1,5']])
    expect(written(2.5001)).toEqual([['DE-label', '× 1,25']])
  })

  it('stays in ink: colour and ticks are for what is equal', () => {
    const line = textsOf(4).find((s) => s.key === 'DE')!
    expect(line.className).toContain('ink')
    expect(line.className).not.toContain('equal')
  })
})
