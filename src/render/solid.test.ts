import { describe, expect, it } from 'vitest'
import { defaultPositions, evaluate, spaceOf, type Figure } from '../engine/lesson/scene.ts'
import { checkScene } from '../engine/lesson/check.ts'
import type { SceneDef } from '../engine/lesson/schema.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { minus, norm } from '../engine/space/solid.ts'
import type { Vec3 } from '../engine/space/vec3.ts'
import { geometryOf } from './chart.ts'
import { draw } from './draw.ts'
import { hiddenParts, lookAt, screensOf, solidChart, straight, within } from './solid.ts'
import { facingTurn } from './turn.ts'

/** A floor in front of an upright glass, and an eye on the other side */
const scene: SceneDef = {
  space: 'solid',
  points: {
    E: { at: [0, -4, 2] },
    G1: { at: [-3, 0, 0] },
    G2: { at: [3, 0, 0] },
    G3: { at: [3, 0, 4] },
    G4: { at: [-3, 0, 4] },
    F3: { at: [3, 12, 0] },
    F4: { at: [-3, 12, 0] },
    P: { at: [1, 5, 0], movable: true, on: 'floor' },
  },
  objects: {
    glass: { polygon: ['G1', 'G2', 'G3', 'G4'] },
    floor: { polygon: ['G1', 'G2', 'F3', 'F4'] },
    grid: { tiles: { in: 'floor', by: [3, 6] } },
    picture: { cast: { of: 'grid', from: 'E', on: 'glass' } },
    Q: { cast: { of: 'P', from: 'E', on: 'glass' } },
    left: { line: ['G1', 'F4'] },
    right: { line: ['G2', 'F3'] },
  },
  eye: { at: 'E', glass: 'glass' },
}
const space = spaceOf('solid')
const figureOf = (s: SceneDef): Figure<Vec3> => {
  const e = evaluate(space, s, defaultPositions(space, s))
  if (!e.ok) throw new Error(e.reason)
  return e.figure
}
const figure = figureOf(scene)
const at = (n: string) => {
  const v = figure.get(n)
  if (v?.kind !== 'point') throw new Error(n)
  return v.at
}

describe('a scene in space', () => {
  it('is well formed, and refuses what the plane only has', () => {
    expect(checkScene(scene)).toEqual([])
    const wrong = { ...scene, objects: { c: { circle: { center: 'E', radius: 1 } } } } as SceneDef
    expect(
      checkScene(wrong)
        .map((p) => p.message)
        .join(),
    ).toContain('has no circle')
  })

  it('from the eye shows a point and its picture at one place', () => {
    const chart = solidChart(lookAt(scene, figure, facingTurn(30, -60), 1))
    const [p, q] = [chart.toChart(at('P')), chart.toChart(at('Q'))]
    expect(p.x).toBeCloseTo(q.x, 9)
    expect(p.y).toBeCloseTo(q.y, 9)
    // The glass is not foreshortened: it is drawn as large as it is
    const [a, b] = [chart.toChart(at('G1')), chart.toChart(at('G3'))]
    expect([Math.abs(b.x - a.x), Math.abs(b.y - a.y)]).toEqual([
      expect.closeTo(6, 9),
      expect.closeTo(4, 9),
    ])
    expect(chart.toChart(at('E')).gone).toBe(true)
  })

  it('takes a place of the drawing back to its line of sight', () => {
    for (const part of [0, 0.4, 1]) {
      const chart = solidChart(lookAt(scene, figure, facingTurn(30, -60), part))
      const c = chart.toChart(at('P'))
      for (const p of chart.ray(c)) {
        const back = chart.toChart(p)
        if (back.gone) continue
        expect(back.x).toBeCloseTo(c.x, 9)
        expect(back.y).toBeCloseTo(c.y, 9)
      }
    }
  })

  it('from the eye parallel rails end at one point of the horizon', () => {
    const look = lookAt(scene, figure, facingTurn(30, -60), 1)
    const chart = solidChart(look)
    const far = [
      ['G1', 'F4'],
      ['G2', 'F3'],
    ].map(([a, b]) => {
      const { seen } = straight(look, [], at(a!), at(b!), true)
      return chart.toChart(seen.at(-1)![1])
    })
    for (const c of far) {
      expect(c.x).toBeCloseTo(0, 4)
      expect(c.y).toBeCloseTo(0, 4) // straight in front of the eye, at its height
    }
  })

  it('hides what is behind a sheet, and nothing in front', () => {
    const wall: Vec3[] = [
      [-1, 0, -1],
      [1, 0, -1],
      [1, 0, 1],
      [-1, 0, 1],
    ]
    // Seen from the side of negative y, level
    const look = { middle: [0, 0, 0] as Vec3, turn: facingTurn(0, -90), w: 0 }
    const screens = screensOf(look, [wall])
    const across = (y: number) => hiddenParts(screens, [-3, y, 0], [6, 0, 0], 0, 1)
    expect(across(2)).toEqual([[expect.closeTo(1 / 3, 6), expect.closeTo(2 / 3, 6)]])
    expect(across(-2)).toEqual([])
    // A line of the sheet itself is seen
    expect(across(0)).toEqual([])
    // From near, the shadow of the wall is larger the farther behind it
    const near = screensOf({ ...look, w: 1 / 4 }, [wall])
    const [[from, to]] = hiddenParts(near, [-3, 4, 0], [6, 0, 0], 0, 1) as [[number, number]]
    expect((to - from) * 6).toBeCloseTo(4, 6)
  })

  it('has a picture of the floor with every line on the glass', () => {
    const v = figure.get('picture')
    if (v?.kind !== 'net') throw new Error('no picture')
    expect(v.lines).toHaveLength(4 * 6 + 7 * 3)
    expect(v.tiles).toHaveLength(9)
    for (const p of v.lines.flat()) expect(Math.abs(p[1])).toBeLessThan(1e-12)
  })

  it('draws dashed what is behind, whole lines within the screen', () => {
    const state: VisualState = {
      scene: 's',
      visible: ['E', 'P', 'glass', 'floor', 'grid', 'left', 'right'],
      highlighted: [],
      classes: [],
      roles: {},
      labels: {},
    }
    const size = { width: 400, height: 400 }
    const view = { center: { x: 0, y: 3 }, scale: 20 }
    const below = {
      ...geometryOf('solid'),
      chart: solidChart({ middle: [0, 0, 0], turn: facingTurn(-20, -60), w: 0 }),
    }
    const shapes = draw(figure, state, view, size, below, {}, undefined, [], 'glass')
    // From under the floor its tiles are on it, not behind
    expect(shapes.some((s) => s.key === 'grid-behind')).toBe(false)
    const line = shapes.find((s) => s.key === 'left')
    if (line?.type !== 'path') throw new Error('no line')
    for (const n of line.d.match(/-?[\d.]+/g)!.map(Number)) expect(Math.abs(n)).toBeLessThan(700)
  })

  it('cuts a piece to a box', () => {
    const box = { minX: 0, minY: 0, maxX: 10, maxY: 10 }
    expect(
      within(
        [
          { x: -5, y: 5 },
          { x: 15, y: 5 },
        ],
        box,
      ),
    ).toEqual([
      { x: 0, y: 5 },
      { x: 10, y: 5 },
    ])
    expect(
      within(
        [
          { x: -5, y: 11 },
          { x: 15, y: 11 },
        ],
        box,
      ),
    ).toBeUndefined()
    expect(norm(minus([1, 0, 0], [1, 0, 0]))).toBe(0)
  })
})

describe('solids with flat faces', () => {
  const shapesOf = (solid: object, facing: [number, number], value?: number) => {
    const s = {
      space: 'solid',
      counts: { n: { at: value ?? 0, from: 0, to: 100, as: 'open' } },
      points: { O: { at: [0, 0, 0] } },
      objects: { S: { solid: { at: 'O', size: 2, ...solid } } },
    } as unknown as SceneDef
    expect(checkScene(s)).toEqual([])
    const f = figureOf(s)
    const state: VisualState = {
      scene: 's',
      visible: ['S'],
      highlighted: [],
      classes: [],
      roles: {},
      labels: {},
    }
    const chart = solidChart(lookAt(s, f, facingTurn(...facing), 0))
    const view = { center: { x: 0, y: 0 }, scale: 40 }
    return draw(f, state, view, { width: 400, height: 400 }, { space, chart })
  }
  const d = (shapes: ReturnType<typeof shapesOf>, key: string) => {
    const s = shapes.find((x) => x.key === key)
    return s?.type === 'path' ? s.d : ''
  }
  const pieces = (path: string) => path.split('M').length - 1
  const corners = (shapes: ReturnType<typeof shapesOf>, className: string) =>
    shapes.filter((s) => s.type === 'circle' && s.className === className).length

  it('shows three faces and seven corners of a cube, and hides one', () => {
    const shapes = shapesOf({ is: 'cube' }, [24, -65])
    expect(pieces(d(shapes, 'S-fill'))).toBe(3)
    expect([corners(shapes, 'point'), corners(shapes, 'point behind')]).toEqual([7, 1])
  })

  it('shows every face of a net seen from above', () => {
    const shapes = shapesOf({ is: 'cube', open: 'n' }, [89, -65], 100)
    expect(pieces(d(shapes, 'S-fill'))).toBe(6)
  })

  it('keeps as many corners when it is blown up, each seen or hidden', () => {
    const shapes = shapesOf({ is: 'dodecahedron', round: 'n' }, [20, -65], 100)
    expect(corners(shapes, 'point') + corners(shapes, 'point behind')).toBe(20)
    expect(d(shapes, 'S-outline')).not.toBe('')
  })

  it('draws the corners, the edges and the faces alone, each in its colour', () => {
    const s = {
      space: 'solid',
      points: { O: { at: [0, 0, 0] } },
      objects: {
        S: { solid: { is: 'cube', at: 'O', size: 2 } },
        V: { pieces: { of: 'S', are: 'corners' } },
        E: { pieces: { of: 'S', are: 'edges' } },
        F: { pieces: { of: 'S', are: 'faces' } },
      },
    } as SceneDef
    expect(checkScene(s)).toEqual([])
    const f = figureOf(s)
    const chart = solidChart(lookAt(s, f, facingTurn(24, -65), 0))
    const keys = (name: string, parts: Record<string, 1 | 2 | 3>) =>
      draw(
        f,
        {
          scene: 's',
          visible: [name],
          highlighted: [],
          classes: [],
          parts,
          roles: {},
          labels: {},
        },
        { center: { x: 0, y: 0 }, scale: 40 },
        { width: 400, height: 400 },
        { space, chart },
      ).map((x) => ('className' in x ? x.className : ''))
    expect(keys('V', { V: 1 })).toEqual(Array(8).fill('point part-1'))
    expect(keys('E', { E: 2 })).toEqual(['stroke part-2'])
    expect(keys('F', { F: 3 })).toEqual(['fill area part-3'])
  })

  it('refuses to open a solid with a hole', () => {
    const s = {
      space: 'solid',
      counts: { n: { at: 0, from: 0, to: 100, as: 'open' } },
      points: { O: { at: [0, 0, 0] } },
      objects: { S: { solid: { is: 'frame', at: 'O', size: 2, open: 'n' } } },
    } as SceneDef
    expect(checkScene(s).map((p) => p.message)).toEqual([
      'S: a solid with a hole does not open or blow up',
    ])
  })
})
