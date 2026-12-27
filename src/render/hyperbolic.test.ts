import { describe, expect, it } from 'vitest'
import { checkScene } from '../engine/lesson/check.ts'
import { defaultPositions, evaluate } from '../engine/lesson/scene.ts'
import { sceneDef } from '../engine/lesson/schema.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { seededRandom } from '../engine/random.ts'
import { hyperbolic as H } from '../engine/space/curved.ts'
import type { Vec3 } from '../engine/space/vec3.ts'
import {
  bowlReach,
  bowlBounds,
  bowlChart,
  bowlOutline,
  chartOf,
  diskChart,
  fromCentre,
  halfPlaneChart,
  kleinChart,
  startTurn,
  type Chart,
} from './chart.ts'
import { backdrop, draw } from './draw.ts'
import { facingTurn, wheeled } from './turn.ts'

const random = seededRandom(5)
/** A point at most so far from the centre */
const near = (reach: number) => fromCentre(reach * random(), 2 * Math.PI * random())
const at = (chart: Chart<Vec3>, p: Vec3) => chart.toChart(p)
const SIZE = { width: 800, height: 600 }
const VIEW = { center: { x: 0, y: 0 }, scale: 60 }

/** The angle drawn at v between the ways to a and to b */
function drawnAngle(chart: Chart<Vec3>, v: Vec3, a: Vec3, b: Vec3): number {
  const o = at(chart, v)
  const way = (p: Vec3) => {
    const c = at(chart, H.along(v, p, 1e-5 / H.distance(v, p)))
    return Math.atan2(c.y - o.y, c.x - o.x)
  }
  const d = Math.abs(way(a) - way(b))
  return Math.min(d, 2 * Math.PI - d)
}

describe('four maps of the hyperbolic plane', () => {
  it.each([
    ['klein', kleinChart, 4],
    ['half-plane', halfPlaneChart, 4],
    ['hyperboloid from above', bowlChart(facingTurn(60, -90)), 1.85],
    ['hyperboloid from straight above', bowlChart(facingTurn(90, 20)), 1.85],
    ['hyperboloid from a side', bowlChart(facingTurn(20, 35)), 1.85],
  ] as const)('%s: takes a point back from where it is drawn', (_, chart, reach) => {
    for (let i = 0; i < 300; i++) {
      const p = near(reach)
      const c = at(chart, p)
      if (c.visible) expect(H.distance(chart.fromChart(c), p)).toBeLessThan(1e-6)
    }
  })

  it('lines are chords on the Klein disk, whose points are 2r / (1 + r²) from the centre', () => {
    for (let i = 0; i < 100; i++) {
      const [a, b] = [near(3), near(3)]
      const on = (s: number) => at(kleinChart, H.along(a, b, s))
      const [p, q, r] = [on(0), on(1), on(0.4)]
      expect((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x)).toBeCloseTo(0, 12)
      const [d, k] = [at(diskChart, a), at(kleinChart, a)].map((c) => Math.hypot(c.x, c.y))
      expect(k).toBeCloseTo((2 * d!) / (1 + d! * d!), 12)
    }
  })

  it('lines are half circles on the edge of the half-plane, or stand on it', () => {
    for (let i = 0; i < 100; i++) {
      const [a, b] = [near(2), near(2)]
      const [p, q, r] = [0, 1, 0.4].map((t) => at(halfPlaneChart, H.along(a, b, t)))
      if (Math.abs(p!.x - q!.x) < 1e-3) continue
      // The centre is on y = 0, as far from p as from q: then from r too
      const c = (q!.x ** 2 + q!.y ** 2 - p!.x ** 2 - p!.y ** 2) / (2 * (q!.x - p!.x))
      const radius = Math.hypot(p!.x - c, p!.y)
      expect(Math.hypot(r!.x - c, r!.y) / radius).toBeCloseTo(1, 8)
    }
    const up = [0, 0.5, 2].map((y) => at(halfPlaneChart, fromCentre(y, Math.PI / 2)))
    up.forEach((c) => expect(c.x).toBeCloseTo(0, 12))
    expect(up[0]).toMatchObject({ y: 1 })
  })

  it('angles are the true ones in the disk and the half-plane, not in the Klein disk', () => {
    let wrong = 0
    for (let i = 0; i < 100; i++) {
      const [v, a, b] = [near(2), near(2), near(2)]
      const angle = H.angle(v, a, b)
      expect(drawnAngle(diskChart, v, a, b)).toBeCloseTo(angle, 3)
      expect(drawnAngle(halfPlaneChart, v, a, b)).toBeCloseTo(angle, 3)
      if (Math.abs(drawnAngle(kleinChart, v, a, b) - angle) > 0.05) wrong++
    }
    expect(wrong).toBeGreaterThan(40)
  })

  it('a point is dragged no farther than in the disk', () => {
    for (const chart of [kleinChart, halfPlaneChart])
      for (const c of [
        { x: 5, y: 0 },
        { x: 0.3, y: -2 },
        { x: -40, y: 90 },
      ])
        expect(H.distance(chart.fromChart(c), fromCentre(0, 0))).toBeLessThan(6)
  })
})

describe('the bowl', () => {
  it('hides a point when the surface is met on the way to the reader, and only then', () => {
    const rim = Math.cosh(2)
    for (const height of [12, 25, 40, 50, 80]) {
      const turn = facingTurn(height, 70)
      const chart = bowlChart(turn)
      for (let i = 0; i < 60; i++) {
        const p = near(1.9)
        // Step by step toward the reader: below the sheet or above it, and where that changes
        const above = (s: number) => {
          const q = [p[0] + s * turn[0], p[1] + s * turn[1], p[2] + s * turn[2]] as const
          return { over: q[2] > Math.sqrt(1 + q[0] * q[0] + q[1] * q[1]), t: q[2] }
        }
        let hidden = false
        for (let s = 0.02; s < 12; s += 0.01)
          if (above(s).over !== above(s + 0.01).over && above(s).t < rim) hidden = true
        // Too near the outline for steps this long
        const c = at(chart, p)
        const l = p[0] * turn[0] + p[1] * turn[1] - p[2] * turn[2]
        if (Math.abs(l) > 0.1) expect(!c.visible).toBe(hidden)
        if (height > 45) expect(c.visible).toBe(true)
      }
    }
  })

  it('is as high as its figure asks', () => {
    expect(bowlReach([fromCentre(0.5, 0)])).toBe(1)
    expect(bowlReach([fromCentre(0.5, 0), fromCentre(1.5, 2)])).toBe(1.75)
    expect(bowlReach([fromCentre(5, 0)])).toBe(3.5)
    const chart = bowlChart(facingTurn(60, 0), 3)
    const p = fromCentre(2.8, 1)
    expect(H.distance(chart.fromChart(at(chart, p)), p)).toBeLessThan(1e-6)
  })

  it('fits the box of what is drawn, from any height', () => {
    for (const height of [20, 35, 48, 70, 90]) {
      const turn = facingTurn(height, 25)
      const chart = bowlChart(turn, 1.5)
      const b = bowlBounds(turn, 1.5)
      const ys: number[] = []
      const xs: number[] = []
      for (let i = 0; i < 360; i++)
        for (let k = 0; k <= 30; k++) {
          const c = at(chart, fromCentre(k / 20, (i * Math.PI) / 180))
          xs.push(c.x)
          ys.push(c.y)
        }
      expect(Math.min(...ys)).toBeCloseTo(b.minY, 2)
      expect(Math.max(...ys)).toBeCloseTo(b.maxY, 2)
      expect(Math.max(...xs)).toBeCloseTo(b.maxX, 2)
    }
  })

  it('has an outline only from a side, where the surface turns away', () => {
    expect(bowlOutline(facingTurn(50, 0))).toBeUndefined()
    const turn = facingTurn(20, 35)
    const outline = bowlOutline(turn)!
    for (const s of [-1.5, 0, 0.7]) {
      const p = outline(s)
      expect(p[0] * turn[0] + p[1] * turn[1] - p[2] * turn[2]).toBeCloseTo(0, 9)
      expect(p[0] ** 2 + p[1] ** 2 - p[2] ** 2).toBeCloseTo(-1, 9)
    }
  })

  it('turns as on a wheel, upright, and never from below', () => {
    let turn = facingTurn(50, -90)
    for (const [right, down] of [
      [30, 5],
      [-80, -200],
      [10, 400],
    ] as const) {
      turn = wheeled(turn, right, down)
      // Up stays up on the screen, or toward the reader: never to a side
      expect(turn[5]).toBeCloseTo(0, 12)
      expect(turn[8]).toBeGreaterThanOrEqual(-1e-12)
    }
    // The side toward the reader goes with the finger
    const front = fromCentre(1, -Math.PI / 2)
    const moved = bowlChart(wheeled(facingTurn(50, -90), 20, 0))
    expect(at(moved, front).x).toBeGreaterThan(0.1)
  })
})

describe('a figure on the four maps', () => {
  const scene = (projection?: string) =>
    sceneDef.parse({
      space: 'poincare-disk',
      ...(projection && { projection }),
      points: { A: { at: [0, 0.45] }, B: { at: [-0.4, -0.2] }, C: { at: [0.45, -0.1] } },
      objects: {
        AB: { segment: ['A', 'B'] },
        r: { line: ['B', 'C'] },
        T: { polygon: ['A', 'B', 'C'] },
        BAC: { angle: ['B', 'A', 'C'] },
      },
    })
  const state: VisualState = {
    scene: 's',
    visible: ['A', 'B', 'C', 'AB', 'r', 'T', 'BAC'],
    highlighted: [],
    classes: [],
    roles: {},
    labels: {},
  }
  const drawOn = (projection?: string) => {
    const s = scene(projection)
    const e = evaluate(H, s, defaultPositions(H, s))
    if (!e.ok) throw new Error(e.reason)
    const chart = chartOf(s, startTurn(s))
    return { chart, shapes: draw(e.figure, state, VIEW, SIZE, { space: H, chart }) }
  }

  it.each([[undefined], ['klein'], ['half-plane'], ['hyperboloid']])(
    'draws everything on %s',
    (projection) => {
      const { shapes, chart } = drawOn(projection)
      const keys = shapes.map((s) => s.key)
      for (const k of ['A', 'B', 'C', 'AB', 'r', 'T', 'BAC-sector', 'A-label'])
        expect(keys).toContain(k)
      expect(backdrop(chart, VIEW, SIZE).map((s) => s.key)).toContain('edge')
      expect(JSON.stringify(shapes)).not.toContain('NaN')
    },
  )

  it('cuts a line at the rim of the bowl', () => {
    const { shapes, chart } = drawOn('hyperboloid')
    const r = shapes.find((s) => s.key === 'r') as { d: string }
    const numbers = [...r.d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)]
    const [x, y] = numbers.at(-1)!.slice(1).map(Number) as [number, number]
    const rim = Array.from({ length: 720 }, (_, i) => at(chart, fromCentre(2, (i * Math.PI) / 360)))
    const far = rim.map((c) => Math.hypot(400 + c.x * 60 - x, 300 - c.y * 60 - y))
    expect(Math.min(...far)).toBeLessThan(1)
  })

  it('does not follow closely what goes far off the screen', () => {
    const s = scene('half-plane')
    const figure = new Map([
      ['r', { kind: 'line' as const, a: fromCentre(1, 0), b: fromCentre(3.5, 1.4) }],
    ])
    const only = { ...state, visible: ['r'] }
    const shapes = draw(figure, only, VIEW, SIZE, { space: H, chart: chartOf(s, startTurn(s)) })
    expect((shapes.find((x) => x.key === 'r') as { d: string }).d.length).toBeLessThan(20000)
  })

  it('has the same paper on every map when asked, and the bowl always', () => {
    const rings = (c: Chart<Vec3>, paper: boolean) =>
      backdrop(c, VIEW, SIZE, undefined, paper).filter((s) => s.className === 'graticule').length
    expect(rings(diskChart, false)).toBe(0)
    for (const c of [diskChart, kleinChart, halfPlaneChart]) expect(rings(c, true)).toBe(9)
    expect(rings(bowlChart(facingTurn(50, -90)), false)).toBe(9)
  })

  it('belongs to its space', () => {
    expect(checkScene(scene('klein'))).toEqual([])
    expect(checkScene(scene('flat')).map((p) => p.message)).toEqual([
      'flat is a map of the sphere, and this scene is in another space',
    ])
    expect(checkScene({ ...scene('half-plane'), facing: [30, 0] }).map((p) => p.message)).toEqual([
      'facing is for what turns: the sphere, the hyperboloid and space',
    ])
  })
})
