import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readContentFiles } from '../../../scripts/content-files.ts'
import { jsonSchemas } from '../../../scripts/schemas.ts'
import { point } from '../plane.ts'
import { euclidean as E } from '../space/euclidean.ts'
import { drawingOf, foundLast, judge as judgeConstruction } from './build.ts'
import { circleThrough } from '../space/space.ts'
import { loadContent, type Content, type ContentFiles, type Lesson } from './load.ts'
import { checkMeasures, compareThreshold, readings } from './measure.ts'
import { judgeNumber, parseReply, rightTouch } from './question.ts'
import {
  countsOf,
  defaultPositions,
  evaluate,
  sizeOf,
  spaceOf,
  withCounts,
  type Figure,
} from './scene.ts'
import { namesIn } from './names.ts'
import { lookupTopic, lessonDef } from './schema.ts'
import {
  addressOfReference,
  lookup,
  namesShown,
  resolveAddress,
  sectionSources,
  visualState,
  LOOKUP_TOPICS,
  type LookupOrder,
} from './state.ts'
import { readTextFile } from './textfile.ts'

const ROOT = join(import.meta.dirname, '../../../content')
const files = () => readContentFiles(ROOT, join(ROOT, '..'))

/** Read and checked once: the tests only look at it */
let loaded: Content | undefined
function load(): Content {
  if (loaded) return loaded
  const { content, problems } = loadContent(files())
  expect(problems).toEqual([])
  return (loaded = content!)
}

/** Changes the real content, then loads it and returns the problems. */
function problemsAfter(change: (f: ContentFiles) => void) {
  const f = files()
  change(f)
  return loadContent(f).problems
}

function edit(text: string, from: string, to: string): string {
  expect(text).toContain(from)
  return text.replace(from, to)
}

const i1 = (f: ContentFiles) => f.lessons.find((l) => l.yaml.path.includes('i1/'))!

describe('hyperbolic geometry review examples', () => {
  const H = spaceOf('poincare-disk')
  const lesson = (id: string) => load().lessons.get(id)!
  const run = (
    id: string,
    sceneName: string,
    moves: Record<string, [number, number]> = {},
    example?: string,
  ) => {
    const scene = lesson(id).def.scenes![sceneName]!
    const space = spaceOf(scene.space)
    const changed = Object.fromEntries(
      Object.entries(moves).map(([name, at]) => [name, space.fromScene(at)]),
    )
    const evaluated = evaluate(space, scene, {
      ...defaultPositions(space, scene, example),
      ...changed,
    })
    if (!evaluated.ok) throw new Error(evaluated.reason)
    return evaluated
  }
  const euclid = 'euclid-in-the-hyperbolic-plane'
  const parallels = 'hyperbolic-parallels'
  const plane = 'hyperbolic-plane'
  const triangles = 'hyperbolic-triangles'

  it('uses the named ideal rays through Q at either endpoint and beyond both endpoints', () => {
    for (const [A, B] of [
      [
        [-0.4, 0],
        [0, 0],
      ],
      [
        [0, 0],
        [0.4, 0],
      ],
      [
        [0.2, 0],
        [0.6, 0],
      ],
      [
        [-0.6, 0],
        [-0.2, 0],
      ],
    ] as const) {
      for (const [start, end] of [
        [A, B],
        [B, A],
      ] as const) {
        for (const y of [-0.3, 0.3]) {
          const moves = {
            A: [...start] as [number, number],
            B: [...end] as [number, number],
            P: [0, y] as [number, number],
          }
          for (const [id, scene] of [
            [plane, 'corner'],
            [parallels, 'kinds'],
            [euclid, 'alternate'],
          ] as const) {
            const { figure } = run(id, scene, moves)
            const right = figure.get('PQI')
            const I = figure.get('I')
            if (right?.kind !== 'angle' || I?.kind !== 'ideal')
              throw new Error('Expected the oriented right angle')
            expect(right.right).toBe(true)
            expect(right.degrees).toBeCloseTo(90, 8)
            expect(H.toScene(right.vertex)[0]).toBeCloseTo(0, 9)
            expect(Math.sign(H.toScene(right.to)[0])).toBe(Math.sign(end[0] - start[0]))
            expect(Math.sign(I.direction[0])).toBe(Math.sign(end[0] - start[0]))
          }
        }
      }
    }
    const result = run(euclid, 'alternate').figure
    expect(sizeOf(result, 'QPI')! + sizeOf(result, 'PQI')!).toBeCloseTo(122.16454, 4)
    const item = lesson(euclid)
    for (const [id, shown, hidden] of [
      ['i29', 'PQJ', 'PQI'],
      ['fifth-test', 'PQI', 'PQJ'],
    ]) {
      const state = visualState(
        item,
        item.def.sections.find((s) => s.id === id)!,
      )!
      expect(state.visible).toContain(shown)
      expect(state.visible).not.toContain(hidden)
    }
  })

  it('keeps alternate right angles when the feet change order or a foot reaches B', () => {
    for (const [M, Q] of [
      [
        [-0.3, -0.2],
        [0.93, -0.3],
      ],
      [
        [0.93, -0.3],
        [-0.3, -0.2],
      ],
      [
        [-0.93, -0.3],
        [0.3, -0.2],
      ],
      [
        [0.3, -0.2],
        [-0.93, -0.3],
      ],
    ] as [[number, number], [number, number]][]) {
      const { figure } = run(euclid, 'upright', { M, Q })
      const m = figure.get('QMM1')
      const q = figure.get('MQQ1')
      if (m?.kind !== 'angle' || q?.kind !== 'angle') throw new Error('Expected the alternate pair')
      expect(H.distance(m.from, q.vertex)).toBeCloseTo(0, 9)
      expect(H.distance(q.from, m.vertex)).toBeCloseTo(0, 9)
      expect(H.side(m.vertex, q.vertex, m.to) * H.side(m.vertex, q.vertex, q.to)).toBeLessThan(0)
      expect(m.degrees).toBeCloseTo(90, 9)
      expect(q.degrees).toBeCloseTo(90, 9)
    }
  })

  it('distinguishes a backwards ray hit from the two kinds of disjoint lines', () => {
    for (const [example, hit, shared] of [
      ['secant', true, 0],
      ['limit', false, 1],
      ['ultra', false, 0],
    ] as const) {
      const { figure } = run(parallels, 'turning', {}, example)
      expect(figure.has('X')).toBe(hit)
      const ends = (names: string[]) =>
        names.map((name) => {
          const v = figure.get(name)
          if (v?.kind !== 'ideal') throw new Error('Expected an ideal endpoint')
          return v.direction
        })
      expect(
        ends(['U', 'W']).filter(([x, y]) =>
          ends(['I', 'J']).some(([a, b]) => Math.hypot(x - a, y - b) < 1e-9),
        ),
      ).toHaveLength(shared)
      if (hit) {
        const P = figure.get('P'),
          D = figure.get('D'),
          X = figure.get('X')
        if (P?.kind !== 'point' || D?.kind !== 'point' || X?.kind !== 'point')
          throw new Error('Expected the intersection')
        expect(H.angle(P.at, D.at, X.at)).toBeCloseTo(Math.PI, 9)
      }
    }
    const offset = run(parallels, 'distance').figure
    expect(sizeOf(offset, 'PQ')).toBeCloseTo(sizeOf(offset, 'EF')!, 9)
    expect(sizeOf(offset, 'WV')).toBeLessThan(sizeOf(offset, 'PQ')!)
    const posts = run(parallels, 'posts', { H: [-0.26, -0.25] }).figure
    expect(sizeOf(posts, 'KNG')).toBeCloseTo(72.7943, 3)
    expect(sizeOf(posts, 'GNL')).toBeCloseTo(58.3938, 3)
  })

  it('checks a diameter, a point beyond B, and the independent rim construction', () => {
    for (const [name, extra] of [
      ['chord', true],
      ['diameter', false],
      ['beyond', true],
    ] as const) {
      const { figure } = run(plane, 'shortest', {}, name)
      const detour = sizeOf(figure, 'AP')! + sizeOf(figure, 'PB')! - sizeOf(figure, 's')!
      expect(detour > 1e-9).toBe(extra)
    }
    const { figure } = run(plane, 'rim')
    expect(sizeOf(figure, 'OIU')).toBe(35)
    expect(sizeOf(figure, 'OIC')).toBe(90)
    expect(sizeOf(figure, 'CJO')).toBe(90)
    expect(lookup(load(), 'geodetica disco', 'it')[0]?.address).toBe('hyperbolic-plane/rim-angle')
  })

  it('checks the cut away from its midpoint and guards coincident ideal directions', () => {
    const cut = run(triangles, 'triangle', { D: [0.35, -0.2] }).figure
    expect(sizeOf(cut, 'ADB')).toBeCloseTo(48.7522, 3)
    expect(sizeOf(cut, 'ADC')).toBeCloseTo(131.2478, 3)
    expect(sizeOf(cut, 'T1')! + sizeOf(cut, 'T2')!).toBeCloseTo(sizeOf(cut, 'T')!, 9)
    expect(run(triangles, 'largest', { B: [0, 0.3] }).degenerate).toBe('keep-last-valid')
    expect(sizeOf(run(triangles, 'largest').figure, 'T')).toBeCloseTo(Math.PI, 9)
    const first = run(triangles, 'triangle', { A: [0, 0.4], B: [-0.25, 0], C: [0.25, 0] }).figure
    const flat = run(triangles, 'triangle', { A: [0, 0.01], B: [-0.65, 0], C: [0.65, 0] }).figure
    for (const side of ['AB', 'BC', 'CA'])
      expect(sizeOf(flat, side)).toBeGreaterThan(sizeOf(first, side)!)
    expect(sizeOf(flat, 'T')).toBeLessThan(sizeOf(first, 'T')!)
  })
})

describe('spherical geometry review examples', () => {
  const lesson = (id: string) => load().lessons.get(id)!.def
  const S = spaceOf('sphere')
  const at = (latitude: number, longitude: number) => S.fromScene([latitude, longitude])
  const run = (id: string, name: string, points = {}, example?: string) => {
    const scene = lesson(id).scenes![name]!
    const result = evaluate(S, scene, { ...defaultPositions(S, scene, example), ...points })
    if (!result.ok) throw new Error(result.reason)
    return result
  }

  it('projects every integer longitude and approaches the equator from either side', () => {
    for (const [id, name, pointName] of [
      ['spherical-triangles', 'opening', 'B'],
      ['euclid-on-the-sphere', 'meridians', 'Q'],
    ] as const) {
      for (let longitude = 0; longitude <= 180; longitude++) {
        const { figure } = run(id, name, { [pointName]: at(0, longitude) })
        const p = figure.get(pointName)
        if (p?.kind !== 'point') throw new Error('Expected the projected point')
        expect(S.distance(p.at, at(0, longitude))).toBeCloseTo(0, 12)
      }
      for (const latitude of [-1e-8, 1e-8, -15, 15]) {
        const p = run(id, name, { [pointName]: at(latitude, 36) }).figure.get(pointName)
        if (p?.kind !== 'point') throw new Error('Expected the projected point')
        expect(S.distance(p.at, at(0, 36))).toBeCloseTo(0, 12)
      }
      for (const pole of [-90, 90])
        expect(run(id, name, { [pointName]: at(pole, 36) })).toMatchObject({
          degenerate: 'keep-last-valid',
          projectionUndefined: true,
        })
    }
    const tenth = run('spherical-triangles', 'opening', {}, 'tenth').figure
    expect(sizeOf(tenth, 'ANB')).toBeCloseTo(36, 10)
    expect(sizeOf(tenth, 's')! / (4 * Math.PI)).toBeCloseTo(0.1, 10)
    expect(sizeOf(run('spherical-triangles', 'opening', { B: at(0, -90) }).figure, 'ANB')).toBe(90)
  })

  it('finds two meetings, one degenerate contact, and no meetings near 120°', () => {
    for (const [example, count] of [
      ['before', 2],
      ['contact', 1],
      ['after', 0],
    ] as const) {
      const { figure } = run('euclid-on-the-sphere', 'equilateral', {}, example)
      const [cA, cB] = ['cA', 'cB'].map((name) => {
        const c = figure.get(name)
        if (c?.kind !== 'circle') throw new Error('Expected a circle')
        return c
      })
      expect(S.meet(cA!, cB!)).toHaveLength(count)
      expect(figure.has('C')).toBe(count === 2)
      expect(figure.has('D')).toBe(count === 2)
      expect(figure.has('J')).toBe(count === 1)
      if (count === 1) {
        const contact = figure.get('J')
        if (contact?.kind !== 'point') throw new Error('Expected a contact')
        expect(Math.abs(S.side(at(0, 0), at(0, 120), contact.at))).toBeCloseTo(0, 10)
        expect(S.distance(at(0, 0), contact.at)).toBeCloseTo((2 * Math.PI) / 3, 10)
      }
    }
  })

  it('distinguishes travel length, a selected route, and coincident great circles', () => {
    const antipodes = run('great-circles', 'opposite', {}, 'endpoint').figure
    expect(antipodes.has('l')).toBe(false)
    expect(sizeOf(antipodes, 'AB')).toBeCloseTo(Math.PI, 10)
    expect(sizeOf(antipodes, 'BP')).toBeCloseTo(0, 10)
    for (const example of [undefined, 'same']) {
      const { figure } = run('great-circles', 'crossings', {}, example)
      const l = figure.get('l')
      const m = figure.get('m')
      if (l?.kind !== 'line' || m?.kind !== 'line') throw new Error('Expected two lines')
      expect(S.meet(l, m)).toHaveLength(example ? 0 : 2)
    }
    for (const [latitude, parallel, short] of [
      [0, 1.74533, 1.74533],
      [55, 1.00108, 0.90983],
      [89, 0.03046, 0.02674],
    ]) {
      const { figure } = run('great-circles', 'parallel', {
        A: at(latitude!, 0),
        B: at(latitude!, 100),
      })
      expect(sizeOf(figure, 'p')).toBeCloseTo(parallel!, 5)
      expect(sizeOf(figure, 's')).toBeCloseTo(short!, 5)
    }
    expect(lookup(load(), 'antipodi', 'it')[0]?.address).toBe('great-circles/opposite')
    expect(lookup(load(), 'meridiano', 'it')[0]?.address).toBe('great-circles/lines')
  })

  it('measures true local angles and suspends dependent readings at the antipodes', () => {
    for (const [example, angle] of [
      ['baseline', 65],
      ['quarter', 90],
    ] as const) {
      const { figure } = run('euclid-on-the-sphere', 'meridians', {}, example)
      for (const name of ['NMQ', 'NQM', 'MQS']) expect(sizeOf(figure, name)).toBeCloseTo(90, 10)
      expect(sizeOf(figure, 'MNQ')).toBeCloseTo(angle, 10)
    }
    const opposite = run('euclid-on-the-sphere', 'meridians', {}, 'same')
    expect(opposite).toMatchObject({ degenerate: 'suspend-measures', oppositeEndpoints: true })
    expect(opposite.figure.has('NQM')).toBe(false)
    expect(opposite.figure.has('MQS')).toBe(false)
    const { figure } = run('spherical-triangles', 'octant', {}, 'oblique')
    expect(sizeOf(figure, 'NGI')).toBeCloseTo(90, 10)
    expect(sizeOf(figure, 'GIN')).toBeCloseTo(90, 10)
    expect(sizeOf(figure, 'GNI')).toBeCloseTo(65, 10)
    expect(sizeOf(figure, 'T')! / (4 * Math.PI)).toBeCloseTo(65 / 720, 10)
  })

  it('keeps the coverage steps complete and rejects nearby answers for the exact octant', () => {
    const { figure } = run('spherical-triangles', 'triangle')
    const sphericalTriangles = load().lessons.get('spherical-triangles')!
    const { def } = sphericalTriangles
    const proof = def.sections.find((s) => s.id === 'proof')!
    for (const step of proof.steps!)
      expect(
        visualState(sphericalTriangles, proof, step)!.visible.every((name) => figure.has(name)),
      ).toBe(true)
    const area = (name: string) => sizeOf(figure, name)!
    expect(area('opposite')).toBeCloseTo(area('T'), 10)
    expect(
      ['lA', 'lB', 'lC', 'lA1', 'lB1', 'lC1'].reduce((sum, name) => sum + area(name), 0),
    ).toBeCloseTo(4 * Math.PI + 4 * area('T'), 10)
    const statement = def.sections.find((s) => s.id === 'statement')!
    const answer = statement.questions![0]!
    if (!('number' in answer)) throw new Error('Expected an exact percentage')
    expect([12.4, 12.5, 12.6].filter((n) => judgeNumber(answer, {}, n).correct)).toEqual([12.5])
    const first = run('spherical-triangles', 'triangle', {
      A: at(30, 0),
      B: at(0, -20),
      C: at(0, 20),
    }).figure
    const second = run('spherical-triangles', 'triangle', {
      A: at(2, 0),
      B: at(0, -40),
      C: at(0, 40),
    }).figure
    for (const segment of ['AB', 'BC', 'CA'])
      expect(sizeOf(second, segment)!).toBeGreaterThan(sizeOf(first, segment)!)
    expect(sizeOf(second, 'T')!).toBeLessThan(sizeOf(first, 'T')!)
  })
})

describe('trigonometry review examples', () => {
  const sceneFor = (id: string, scene: string) => load().lessons.get(id)!.def.scenes![scene]!
  const run = (id: string, name: string, moves: Record<string, ReturnType<typeof point>> = {}) => {
    const scene = sceneFor(id, name)
    const result = evaluate(E, scene, { ...defaultPositions(E, scene), ...moves })
    if (!result.ok) throw new Error(result.reason)
    return result
  }
  const polar = (degrees: number, radius = 2) =>
    point(
      radius * Math.cos((degrees * Math.PI) / 180),
      radius * Math.sin((degrees * Math.PI) / 180),
    )

  it('keeps the sine at 0.6 across the scale activity and the unit-radius proof', () => {
    const grow = sceneFor('right-triangle', 'grow')
    for (const k of [5, 10, 20]) {
      const positions = { ...defaultPositions(E, grow), B: point(3, 2.25) }
      const scaled = evaluate(E, withCounts(grow, { k }), positions)
      expect(scaled.ok).toBe(true)
      if (!scaled.ok) continue
      expect(sizeOf(scaled.figure, 'BC')! / sizeOf(scaled.figure, 'AB')!).toBeCloseTo(0.6, 9)
      expect(sizeOf(scaled.figure, 'DE')! / sizeOf(scaled.figure, 'AD')!).toBeCloseTo(0.6, 9)
    }
    const { figure } = run('right-triangle', 'inside', { B: point(2, 1.5) })
    expect(sizeOf(figure, 'OB')).toBeCloseTo(2.5, 9)
    expect(sizeOf(figure, 'HP')).toBeCloseTo(0.6, 9)
    expect(sizeOf(figure, 'OH')).toBeCloseTo(0.8, 9)
    expect(
      sizeOf(run('right-triangle', 'inside', { B: point(0.4, 0.2) }).figure, 'OB'),
    ).toBeLessThan(1)
    const tangent = load().lessons.get('right-triangle')!.texts.it.blocks.get('entry tangent')!.body
    expect(tangent).toContain('per ogni metro in orizzontale')
    expect(tangent).toContain('2 : 5 = 0,4')
  })

  it('keeps ordinates signed and treats a zero horizontal difference as vertical distance', () => {
    for (const y of [-1, 1]) {
      const { figure } = run('cosines', 'axes', { C: point(2, y) })
      const direction = sizeOf(figure, 'direction')!
      expect(sizeOf(figure, 'AC')! * Math.sin((direction * Math.PI) / 180)).toBeCloseTo(y, 9)
      expect(sizeOf(figure, 'BC')! ** 2).toBeCloseTo(10, 9)
    }
    const vertical = run('cosines', 'axes', { C: point(5, 2) })
    expect(vertical.figure.has('CSB')).toBe(false)
    expect(sizeOf(vertical.figure, 'BC')).toBe(2)
    expect(sizeOf(run('cosines', 'axes', { C: point(6, 2) }).figure, 'SB')).toBe(1)
    expect(sizeOf(run('cosines', 'axes', { C: point(0, 3) }).figure, 'BAC')).toBe(90)
    expect(sizeOf(run('cosines', 'axes', { C: point(-2, 3) }).figure, 'BC')! ** 2).toBeCloseTo(
      58,
      9,
    )
    const { figure } = run('cosines', 'acute')
    for (const [region, area] of [
      ['BP', 10],
      ['BR', 10],
      ['CP', 15],
      ['CQ', 15],
      ['AR', 4.24],
      ['AQ', 4.24],
    ] as const)
      expect(sizeOf(figure, region)).toBeCloseTo(area, 9)
  })

  it('selects the intercepted sweep independently of the inscribed angle, including reflex and semicircle cases', () => {
    for (const [at, angle, sweep] of [
      [90, 60, 120],
      [180, 60, 120],
      [30, 60, 120],
      [270, 120, 240],
    ] as const) {
      const { figure } = run('sines', 'arc', { A: polar(at) })
      expect(sizeOf(figure, 'BAC')).toBeCloseTo(angle, 9)
      expect(sizeOf(figure, 'intercepted')).toBeCloseTo(sweep, 9)
      if (at === 30) expect(figure.has('BOF')).toBe(false)
    }
    for (const A of [point(0, 2), point(0, -2)]) {
      const { figure } = run('sines', 'arc', { A, B: point(-2, 0), C: point(2, 0) })
      expect(sizeOf(figure, 'BAC')).toBeCloseTo(90, 9)
      expect(sizeOf(figure, 'intercepted')).toBeCloseTo(180, 9)
    }
    const opposite = run('sines', 'opposite-arcs').figure
    expect(sizeOf(opposite, 'BAC')).toBeCloseTo(120, 9)
    expect(sizeOf(opposite, 'BDC')).toBeCloseTo(60, 9)
    for (const at of [220, 245, 270, 295, 320]) {
      const { figure } = run('sines', 'opposite-arcs', { A: polar(at) })
      expect(sizeOf(figure, 'BAC')! + sizeOf(figure, 'BDC')!).toBeCloseTo(180, 9)
      expect(sizeOf(figure, 'intercepted')! + sizeOf(figure, 'other')!).toBeCloseTo(360, 9)
    }
    for (const at of [350, 45, 90, 135, 200]) {
      const { figure } = run('sines', 'running', { A: polar(at) })
      expect(sizeOf(figure, 'BAC')).toBeCloseTo(60, 9)
    }
    expect(run('sines', 'opposite-arcs', { A: point(0, 2) }).blockedSide).toBe(true)
  })

  it('keeps the diameter and zero-chord readings when auxiliary angles disappear', () => {
    const B = point(-2, 0)
    const C = point(2, 0)
    const collapsed = run('sines', 'diameter', { A: point(0, 2), B, C })
    expect(collapsed.degenerate).toBeUndefined()
    expect(collapsed.figure.has('BCD')).toBe(false)
    expect(collapsed.figure.has('BDC')).toBe(false)
    expect(sizeOf(collapsed.figure, 'BD')).toBeCloseTo(4, 9)
    expect(sizeOf(collapsed.figure, 'BAC')).toBeCloseTo(90, 9)
    const sameVertex = run('sines', 'diameter', { A: C, B, C: point(0, -2) }).figure
    expect(sizeOf(sameVertex, 'BAC')).toBeCloseTo(sizeOf(sameVertex, 'BDC')!, 9)
    for (const P of [point(1, 0), point(-1, 0)]) {
      const { figure } = run('sines', 'chord', { P })
      expect(sizeOf(figure, 'PR')).toBeCloseTo(0, 9)
      expect(figure.has('PAR')).toBe(false)
      expect(figure.has('intercepted')).toBe(false)
    }
    const recovered = run('sines', 'chord', { P: polar(-120, 1) }).figure
    expect(sizeOf(recovered, 'PR')).toBeCloseTo(Math.sqrt(3), 9)
    expect(sizeOf(recovered, 'PAR')).toBeCloseTo(120, 9)
    expect(sizeOf(recovered, 'intercepted')).toBeCloseTo(240, 9)
  })

  it('checks a right triangle, aligned inputs, and the final rounded river distance', () => {
    const { figure } = run('sines', 'corners', { A: point(0, 3), B: point(0, 0), C: point(4, 0) })
    expect(figure.get('O')).toMatchObject({ kind: 'point', at: point(2, 1.5) })
    expect(sizeOf(figure, 'OA')).toBe(2.5)
    expect(
      run('sines', 'corners', { A: point(1, 0), B: point(0, 0), C: point(4, 0) }).degenerate,
    ).toBe('keep-last-valid')
    const question = load()
      .lessons.get('sines')!
      .def.sections.find((s) => s.id === 'across-the-river')!.questions![0]!
    if (!('number' in question)) throw new Error('Expected the distance question')
    expect(judgeNumber(question, {}, Math.round(100 * Math.sqrt(2))).correct).toBe(true)
    expect(judgeNumber(question, {}, 200 * 0.71).correct).toBe(false)
  })

  it('distinguishes the raw and curved sine rules on a scalene triangle in either space', () => {
    const radians = (degrees: number) => (degrees * Math.PI) / 180
    for (const name of ['sphere', 'disk']) {
      const scene = sceneFor('sines', name)
      const space = spaceOf(scene.space)
      const ratios = (example: string) => {
        const result = evaluate(space, scene, defaultPositions(space, scene, example))
        if (!result.ok || result.degenerate) throw new Error('Expected a valid triangle')
        return [
          ['BC', 'BAC'],
          ['CA', 'ABC'],
          ['AB', 'ACB'],
        ].map(([side, angle]) => {
          const length = sizeOf(result.figure, side!)!
          const sine = Math.sin(radians(sizeOf(result.figure, angle!)!))
          return {
            raw: length / sine,
            adjusted: (name === 'sphere' ? Math.sin(length) : Math.sinh(length)) / sine,
          }
        })
      }
      const scalene = ratios('scalene')
      expect(scalene[0]!.raw).not.toBeCloseTo(scalene[1]!.raw, 4)
      for (const ratio of scalene) expect(ratio.adjusted).toBeCloseTo(scalene[0]!.adjusted, 9)
      const equilateral = ratios('equilateral')
      for (const ratio of equilateral) expect(ratio.raw).toBeCloseTo(equilateral[0]!.raw, 9)
    }
  })
})

describe('the content', () => {
  it('loads with no problems, its lessons in the order of the path, not of their folders', () => {
    const content = load()
    expect([...content.lessons.keys()]).toEqual([
      'figures',
      'symmetries',
      'measuring',
      'space',
      'foundations',
      'i1',
      'i4',
      'i5',
      'i15',
      'i16',
      'i27',
      'i32',
      'i47',
      'i48',
      'iii31',
      'coordinates',
      'unit-circle',
      'waves',
      'angle-sum',
      'similarity',
      'diagonal',
      'vi2',
      'vi4',
      'pentagon',
      'right-triangle',
      'cosines',
      'sines',
      'great-circles',
      'spherical-triangles',
      'euclid-on-the-sphere',
      'hyperbolic-plane',
      'hyperbolic-triangles',
      'hyperbolic-parallels',
      'euclid-in-the-hyperbolic-plane',
      'fifth-postulate',
      'at-most-180',
      'consistency',
      'curvature',
      'hilbert',
      'perspective',
      'points-at-infinity',
      'desargues',
      'shadows',
      'cross-ratio',
      'pascal',
      'two-mirrors',
      'three-mirrors',
      'regular-solids',
      'euler-formula',
    ])
    const ids = Object.keys(content.references)
    for (const n of [1, 2, 3, 4, 5]) {
      expect(ids).toContain(`post.${n}`)
      expect(ids).toContain(`cn.${n}`)
    }
  })

  it('keeps the cube sliders and ties all three names to the pieces in Euler’s lesson', () => {
    const lesson = load().lessons.get('euler-formula')!
    for (const [id, slider] of [
      ['three-words', 'gap'],
      ['air', 'air'],
    ] as const) {
      const section = lesson.def.sections.find((s) => s.id === id)!
      const state = visualState(lesson, section)!
      const scene = lesson.def.scenes![state.scene]!
      expect(countsOf(scene, state.visible)).toEqual([slider])
      if (id === 'three-words') {
        const text = lesson.texts.it.blocks.get('section three-words')!.body
        expect(namesIn(text, scene, state).map((n) => [n.objects[0], n.part])).toEqual([
          ['V', 1],
          ['E', 2],
          ['F', 3],
        ])
      }
    }
  })

  it('opens every reference at a section that exists', () => {
    const content = load()
    for (const [id, ref] of Object.entries(content.references))
      if (ref.lesson) expect(resolveAddress(content, addressOfReference(ref)!), id).toBeDefined()
    expect(addressOfReference(content.references['post.5']!)).toBe('foundations/postulate-5')
    expect(addressOfReference(content.references['def.20']!)).toBe('figures/triangles')
  })

  it('compares I.32 in three spaces, each with its own claim and its own text', () => {
    const i32 = load().lessons.get('i32')!
    const claims = checkMeasures(i32).filter((r) => r.where.includes('other-spaces'))
    expect(claims.map((r) => [r.scene, r.claim])).toEqual([
      ['plane', 'BAC + ABC + ACB = 180°'],
      ['disk', 'BAC + ABC + ACB < 180°'],
      ['sphere', 'BAC + ABC + ACB > 180°'],
    ])
    const section = i32.def.sections.find((s) => s.id === 'other-spaces')!
    for (const scene of section.scenes!) {
      expect(i32.texts.it.blocks.get(`scene ${scene}`)?.fields.title).toBeTruthy()
      expect(visualState(i32, section, undefined, scene)?.scene).toBe(scene)
    }
  })

  it('brings the three letters side by side at C in the last step of I.32', () => {
    const i32 = load().lessons.get('i32')!
    const proof = i32.def.sections.find((s) => s.id === 'proof')!
    const state = visualState(i32, proof, proof.steps!.at(-1))!
    expect(['ACB', 'ACE', 'ECD'].map((n) => state.labels[n])).toEqual(['γ', 'α', 'β'])
    expect(state.classes.map((c) => c.mark.count)).toEqual([1, 2, 3])
  })

  it('passes every measurable claim of I.1 on 1,000 figures', () => {
    const reports = checkMeasures(load().lessons.get('i1')!)
    expect(reports.map((r) => [r.claim, r.status, r.figures])).toEqual([
      ['AB = AC', 'passed', 1000],
      ['AB = BC', 'passed', 1000],
      ['AB = AC = BC', 'passed', 1000],
    ])
  })
})

describe('M10.5 fifth postulate and consistency reviews', () => {
  function fixture(lesson: string, scene: string) {
    const def = load().lessons.get(lesson)!.def.scenes![scene]!
    const space = spaceOf(def.space)
    const at = (moves: Record<string, [number, number]> = {}, count?: number) => {
      const positions = defaultPositions(space, def)
      for (const [name, position] of Object.entries(moves))
        positions[name] = space.fromScene(position)
      const result = evaluate(
        space,
        count === undefined ? def : withCounts(def, { n: count }),
        positions,
      )
      if (!result.ok) throw new Error(result.reason)
      return result
    }
    return { at, space }
  }

  it('only measures the fourth angle of a closed quadrilateral on the selected rays', () => {
    const sphere = fixture('fifth-postulate', 'sphere')
    const disk = fixture('fifth-postulate', 'disk')
    expect(disk.at().figure.get('BCD')).toMatchObject({ degrees: expect.closeTo(43.413, 3) })
    expect(sphere.at({ B: [0, 120] }).figure.get('BCD')).toMatchObject({
      degrees: expect.closeTo(124.393, 3),
    })
    const collapsed = sphere.at({ B: [0, 130] })
    expect(collapsed.degenerate).toBe('suspend-measures')
    for (const bad of [collapsed, sphere.at({ B: [0, 140] }), disk.at({ B: [0.65, -0.3] })]) {
      expect(bad.figure.has('p')).toBe(true)
      for (const name of ['C', 'AC', 'BCD', 'ABCpart', 'ADCpart'])
        expect(bad.figure.has(name)).toBe(false)
    }
    expect(sphere.at().figure.has('AC')).toBe(true)
    expect(disk.at().figure.has('AC')).toBe(true)
  })

  it('separates a missing circle from collinearity and locates the three target positions', () => {
    const disk = fixture('fifth-postulate', 'circle-disk')
    const three = (x: number, y: number) => disk.at({ A: [-x, 0], B: [0, y], C: [x, 0] })
    expect(three(0.45, 0.01).figure.has('c')).toBe(false)
    expect(three(0.02, 0.01).figure.has('c')).toBe(true)
    expect(three(0.02, 0).degenerate).toBe('suspend-measures')

    for (const [id, side] of [
      ['inside', -1],
      ['reachable', 1],
      ['limit', 0],
    ] as const) {
      const { at, space } = fixture('fifth-postulate', id)
      const f = at().figure
      const d = f.get('D')
      const v = f.get('V')
      const boundary = f.get('s')
      const xy = f.get('XY')
      if (
        d?.kind !== 'point' ||
        v?.kind !== 'point' ||
        boundary?.kind !== 'line' ||
        xy?.kind !== 'segment'
      )
        throw new Error('incomplete angle comparison')
      const direction = space.side(boundary.a, boundary.b, v.at)
      expect(Math.abs(direction)).toBeGreaterThan(0.01)
      const relative = Math.sign(direction) * space.side(boundary.a, boundary.b, d.at)
      expect(Math.abs(relative) < 1e-8 ? 0 : Math.sign(relative)).toBe(side)
      if (id === 'reachable') expect(space.side(xy.from, xy.to, d.at)).toBeCloseTo(0, 6)
    }
  })

  it('uses a strict halving threshold and locates the angle gap in either orientation', () => {
    const { at, space } = fixture('fifth-postulate', 'halving')
    const f = at().figure
    const vertex = (name: string) => {
      const value = f.get(name)
      if (value?.kind !== 'point') throw new Error(name)
      return value.at
    }
    const p = vertex('P')
    const q = vertex('Q')
    const t = vertex('T')
    const angleAtT = (180 * space.angle(t, q, p)) / Math.PI
    const next = space.along(q, t, 1 + space.distance(p, t) / space.distance(q, t))
    expect(angleAtT).toBeCloseTo(11.25, 9)
    expect((180 * space.angle(next, q, p)) / Math.PI).toBeCloseTo(5.625, 9)
    expect((180 * space.angle(p, q, vertex('M'))) / Math.PI).toBeCloseTo(90, 9)
    expect(space.distance(q, vertex('H'))).toBeLessThan(space.distance(q, t))

    const row = fixture('at-most-180', 'plane')
    for (const height of [1.4, -1.4]) {
      const figure = row.at({ A: [0, 0], B: [0.6, height], C: [2.4, 0] }).figure
      const angle = (name: string) => {
        const value = figure.get(name)
        if (value?.kind !== 'angle') throw new Error(name)
        return value.degrees
      }
      expect(angle('BCD')).toBeGreaterThan(0)
      expect(angle('BCE')).toBeGreaterThan(angle('BAC'))
      expect(angle('ACB') + angle('BCD') + angle('DCE')).toBeCloseTo(180, 9)
      expect(angle('ABC')).toBeCloseTo(angle('BCD'), 9)
    }
  })

  it('keeps the spherical route length separate from its endpoint distance and closes the 60° ring', () => {
    const { at } = fixture('at-most-180', 'sphere')
    const lengths = (n: number, latitude: number) => {
      const f = at({ B: [latitude, 25] }, n).figure
      const length = (id: string) => {
        const o = f.get(id)!
        if (o.kind !== 'road' && o.kind !== 'segment') throw new Error(id)
        return (180 * o.length) / Math.PI
      }
      return [length('bases'), length('AB') + length('tips') + length('LZ'), length('AZ')]
    }
    for (const [n, height, bottom, top, direct] of [
      [3, 45, 165, 178.61, 165],
      [4, 45, 220, 216.72, 140],
      [4, 10, 220, 220.57, 140],
      [5, 10, 275, 274.66, 85],
    ] as const) {
      expect(lengths(n, height)).toEqual([
        expect.closeTo(bottom, 5),
        expect.closeTo(top, 2),
        expect.closeTo(direct, 5),
      ])
    }
    const open = fixture('at-most-180', 'ball').at({}, 6).figure.get('bases')
    if (open?.kind !== 'road') throw new Error('missing bases')
    expect(open.length).toBeCloseTo(2 * Math.PI, 10)
    const ring = fixture('at-most-180', 'closed-ring').at().figure
    const closing = ring.get('LB')
    if (closing?.kind !== 'segment') throw new Error('missing closing segment')
    expect(ring.get('B12')).toMatchObject({ length: expect.closeTo(closing.length, 9) })
  })

  it('rejects both exterior inputs and preserves the orthogonal circle when K is M', () => {
    const { at } = fixture('consistency', 'through-two')
    for (const moves of [{ P: [15, 0] }, { Q: [0, 15] }, { Q: [18, 3] }] as Record<
      string,
      [number, number]
    >[]) {
      expect(at(moves)).toMatchObject({ degenerate: 'keep-last-valid', outsideOpenCircle: true })
    }
    for (const moves of [{ P: [0, 0] }, { Q: [9.9, 2.4] }, { P: [9, 0], Q: [12, 0] }] as Record<
      string,
      [number, number]
    >[]) {
      expect(at(moves)).toMatchObject({ degenerate: 'keep-last-valid' })
    }
    const valid = at({ P: [9, 0], Q: [10.6, 4.8] }).figure
    expect(valid.get('KM')).toMatchObject({ length: expect.closeTo(0, 10) })
    expect(valid.has('OMK')).toBe(false)
    expect(valid.has('arc')).toBe(true)
    expect(valid.get('OVK')).toMatchObject({ degrees: expect.closeTo(90, 8) })
    expect(at().figure.has('OMK')).toBe(true)
  })

  it('marks the Euclidean centre of the disk circle and checks all eight winning triples', () => {
    const { at, space } = fixture('consistency', 'circles')
    const centre = at().figure.get('S')
    const concentric = at({ C: [0, 0] }).figure.get('S')
    if (centre?.kind !== 'point' || concentric?.kind !== 'point') throw new Error('missing centre')
    expect(space.toScene(centre.at)).toEqual([
      expect.closeTo(0.39238, 5),
      expect.closeTo(0.17439, 5),
    ])
    expect(space.toScene(concentric.at)).toEqual([0, 0])

    const board = fixture('consistency', 'board').at().figure
    const square = [...board].flatMap(([name, value]) => {
      if (!name.startsWith('n') || value.kind !== 'polygon') return []
      const [x, y] = spaceOf('euclidean').toScene(value.vertices[0])
      return [{ n: Number(name.slice(1)), x, y }]
    })
    const lines = [
      ...[0, 1, 2].map((x) => square.filter((p) => p.x === x)),
      ...[0, 1, 2].map((y) => square.filter((p) => p.y === y)),
      square.filter((p) => p.x === p.y),
      square.filter((p) => p.x + p.y === 2),
    ].map((line) =>
      line
        .map((p) => p.n)
        .sort()
        .join(''),
    )
    const triples = []
    for (let a = 1; a < 10; a++) {
      for (let b = a + 1; b < 10; b++) {
        const c = 15 - a - b
        if (b < c && c <= 9) triples.push(`${a}${b}${c}`)
      }
    }
    expect(lines.sort()).toEqual(triples)
  })
})

describe('M10.5 sample lesson checks', () => {
  function planeScene(lesson: string, scene: string, moves = {}) {
    const def = load().lessons.get(lesson)!.def.scenes![scene]!
    const result = evaluate(E, def, { ...defaultPositions(E, def), ...moves })
    if (!result.ok) throw new Error(result.reason)
    expect(result.degenerate).toBeUndefined()
    return result.figure
  }

  it('distinguishes the inclusive definitions from Euclid and asks for a unique triangle', () => {
    const content = load()
    const at = (term: string, section: string) =>
      lookup(content, term, 'it').find((entry) => entry.address === 'figures/' + section)!.text
    expect(at('isoscele', 'triangles')).toContain('almeno due')
    expect(at('isoscele', 'triangles')).toContain('Euclide')
    expect(at('rombo', 'quadrilaterals')).toContain('sia un rettangolo sia un rombo')
    const f = planeScene('figures', 'triangles')
    const length = (name: string) => sizeOf(f, name)!
    expect(length('AB')).toBeCloseTo(length('BC'))
    expect(length('AB')).toBeCloseTo(length('CA'))
    expect(length('EF')).toBeCloseTo(length('FD'))
    expect(length('DE')).toBeLessThan(length('EF'))
    expect(length('KG')).toBeLessThan(length('HK'))
    expect(length('HK')).toBeLessThan(length('GH'))
    const lesson = content.lessons.get('figures')!
    expect(lesson.texts.it.blocks.get('question isosceles-one')!.body).toContain('non equilatero')
    expect(lesson.def.sections.find((s) => s.id === 'triangles')!.questions![0]).toMatchObject({
      answer: 'DEF',
    })
  })

  it('keeps equal openings on unequal arms and a third equal side without a mark', () => {
    const arms = planeScene('figures', 'arms')
    expect(sizeOf(arms, 'OA')).toBeLessThan(sizeOf(arms, 'PC')!)
    for (const n of ['AOB', 'CPD']) expect(sizeOf(arms, n)).toBeCloseTo(42)
    const flag = planeScene('figures', 'pennant')
    for (const n of ['KM', 'LM']) expect(sizeOf(flag, n)).toBeCloseTo(sizeOf(flag, 'KL')!)
    const { lesson, section } = resolveAddress(load(), 'figures/phone')!
    expect(visualState(lesson, section)!.classes.map((c) => c.members)).toEqual([['KL', 'KM']])
  })

  it('lets two angles decrease together beyond C while the sum stays fixed', () => {
    const at = (y: number) => planeScene('i32', 'triangle', { A: point(2.6, y) })
    const high = at(1),
      low = at(0.1)
    for (const n of ['BAC', 'ABC']) expect(sizeOf(low, n)).toBeLessThan(sizeOf(high, n)!)
    for (const f of [high, low])
      expect(['BAC', 'ABC', 'ACB'].reduce((t, n) => t + sizeOf(f, n)!, 0)).toBeCloseTo(180)
    const reflected = planeScene('i32', 'proof', { A: point(-1.1, -1.8) })
    expect(sizeOf(reflected, 'ACE')).toBeCloseTo(sizeOf(reflected, 'BAC')!)
    expect(sizeOf(reflected, 'ECD')).toBeCloseTo(sizeOf(reflected, 'ABC')!)
  })

  it('checks both answers on the reversed pennant against the constructed angles', () => {
    const f = planeScene('i32', 'pennant')
    const { section } = resolveAddress(load(), 'i32/reversed')!
    expect(sizeOf(f, 'ACD')).toBeCloseTo(128)
    expect(sizeOf(f, 'ABC')).toBeCloseTo(53)
    for (const [i, n] of ['ACB', 'BAC'].entries())
      expect(section.questions![i]).toMatchObject({ number: { answer: Math.round(sizeOf(f, n)!) } })
  })

  it('projects only the exit of the ray and keeps its image on the outer circle', () => {
    for (const y of [-1, -0.5, 0, 0.5, 1]) {
      const f = planeScene('euler-formula', 'ray', { P: point(1, y) })
      expect(f.get('X')).toMatchObject({ at: point(0.5, y / 2) })
      expect(sizeOf(f, 'OP')! + sizeOf(f, 'PQ')!).toBeCloseTo(2)
      const q = f.get('Q')!
      if (q.kind !== 'point') throw new Error('missing projected point')
      expect(Math.hypot(q.at.x, q.at.y)).toBeCloseTo(2)
      expect(q.at.x).toBeGreaterThan(1)
    }
  })

  it('keeps the prediction before the counts and rejects a kit that passes Euler alone', () => {
    const at = (id: string) => resolveAddress(load(), 'euler-formula/' + id)!.section
    expect(at('try-others').questions![0]).toMatchObject({ answer: 'three', reveal: 'figure' })
    expect(at('kit').questions![0]).toMatchObject({ answer: 'missing' })
    const text = readFileSync(join(ROOT, 'lessons/euler-formula/it.md'), 'utf8')
    const kit = text.match(/(\d+) stecchini e (\d+) palline\. Per (\d+) facce/)
    if (!kit) throw new Error('Missing kit counts')
    const edges = Number(kit[1])
    const vertices = Number(kit[2])
    const faces = Number(kit[3])
    expect(vertices - edges + faces).toBe(2)
    expect(faces).toBe(2 + 5)
    expect((2 * 5 + 5 * 4) / 2 - edges).toBe(1)
    expect(2 * 5 - vertices).toBe(1)
  })
})

describe('the JSON Schemas for editors', () => {
  it('are the ones pnpm schemas would write: run it after changing schema.ts', () => {
    for (const [name, text] of Object.entries(jsonSchemas()))
      expect(readFileSync(join(ROOT, 'schema', name), 'utf8').replace(/\r\n/g, '\n')).toBe(text)
  })
})

describe('visual state', () => {
  it('gives a step its whole state, opened directly', () => {
    const { lesson, section, step } = resolveAddress(load(), 'i1/proof/radii-a')!
    const state = visualState(lesson, section, step)!
    expect(state.visible).toEqual(['A', 'B', 'AB', 'cA', 'cB', 'C', 'AC', 'BC'])
    expect(state.classes).toEqual([{ members: ['AB', 'AC'], mark: { kind: 'tick', count: 1 } }])
    expect(state.roles.AB).toBe('given')
  })

  it('highlights C only in the step where it is found', () => {
    const content = load()
    const at = (s: string) => {
      const r = resolveAddress(content, `i1/proof/${s}`)!
      return visualState(r.lesson, r.section, r.step)!.highlighted
    }
    expect(at('intersection')).toEqual(['C'])
    expect(at('sides')).toEqual([])
  })

  it('numbers the marks of each kind on its own: one, two, three ticks and arcs', () => {
    // A made-up lesson, to have classes of segments and of angles in one step
    const def = lessonDef.parse({
      id: 'marks',
      order: 1,
      entries: [
        { id: 'e', kind: 'definition', target: 'p', sources: [{ source: 's', at: { it: 'x' } }] },
      ],
      scenes: {
        s: {
          space: 'euclidean',
          points: { A: { at: [0, 0] }, B: { at: [1, 0] }, C: { at: [0, 1] } },
          objects: {
            AB: { segment: ['A', 'B'] },
            BC: { segment: ['B', 'C'] },
            CA: { segment: ['C', 'A'], role: 'auxiliary' },
            a: { angle: ['B', 'A', 'C'] },
            b: { angle: ['C', 'B', 'A'] },
            c: { angle: ['A', 'C', 'B'] },
          },
        },
      },
      sections: [
        {
          id: 'p',
          kind: 'proof',
          level: 3,
          scene: 's',
          steps: [
            {
              id: 'x',
              show: ['AB'],
              equal: [['AB'], ['a'], ['BC', 'CA'], ['b', 'c']],
              refs: ['post.1'],
            },
          ],
        },
      ],
    })
    const lesson: Lesson = { def, texts: { it: { title: '', blocks: new Map() } } }
    const section = def.sections[0]!
    const state = visualState(lesson, section, section.steps![0])!
    expect(state.classes.map((c) => [c.members, c.mark.kind, c.mark.count])).toEqual([
      [['AB'], 'tick', 1],
      [['a'], 'arc', 1],
      [['BC', 'CA'], 'tick', 2],
      [['b', 'c'], 'arc', 2],
    ])
    // A marked object is drawn even when "show" does not name it, with its points
    expect(state.visible).toEqual(['A', 'B', 'C', 'AB', 'BC', 'CA', 'a', 'b', 'c'])
    expect(state.roles.CA).toBe('auxiliary')
  })
})

describe('addresses', () => {
  it('resolve a lesson, a section and a step', () => {
    const content = load()
    expect(resolveAddress(content, 'i1/proof/circle-a')?.step?.id).toBe('circle-a')
    expect(resolveAddress(content, 'i1/statement')?.section.kind).toBe('statement')
    expect(resolveAddress(content, 'i1')?.section.id).toBe('situation')
  })

  it('give nothing for a part that does not exist', () => {
    const content = load()
    expect(resolveAddress(content, 'i1/proof/missing')).toBeUndefined()
    expect(resolveAddress(content, 'i9')).toBeUndefined()
    expect(resolveAddress(content, 'i1/proof/given/extra')).toBeUndefined()
  })
})

describe('lookup ("Consulta")', () => {
  it('finds a definition by a word of its title or a synonym, ignoring accents and case', () => {
    const content = load()
    expect(lookup(content, 'equilatero', 'it')[0]).toMatchObject({
      address: 'i1/statement',
      kind: 'entry',
    })
    expect(lookup(content, 'LATI UGUALI', 'it')[0]?.title).toBe('Triangolo equilatero')
  })

  it('finds the proposition by its number', () => {
    expect(lookup(load(), 'I.1', 'it').map((r) => r.title)).toContain('Proposizione I.1')
    expect(lookup(load(), 'noz. com. 1', 'it').map((r) => r.title)).toEqual(['Nozione comune 1'])
  })

  it('finds a definition with no lesson yet, with its text and nothing to open', () => {
    const f = files()
    f.references.text = edit(
      f.references.text,
      'label: { it: Def. 15 }\n  lesson: foundations\n  section: postulate-3',
      'label: { it: Def. 15 }',
    )
    const { content, problems } = loadContent(f)
    expect(problems).toEqual([])
    const [result] = lookup(content!, 'def. 15', 'it')
    expect(result).toMatchObject({ kind: 'reference', address: '' })
    expect(result?.text).toContain('centro')
  })

  it('opens each postulate at its own section, once', () => {
    const content = load()
    expect(lookup(content, 'quinto postulato', 'it').map((r) => r.address)).toEqual([
      'foundations/postulate-5',
    ])
    expect(lookup(content, 'postulato', 'it').map((r) => r.address)).toEqual(
      [1, 2, 3, 4, 5].map((n) => `foundations/postulate-${n}`),
    )
  })

  it('finds what has several names by any of them', () => {
    const content = load()
    const first = (q: string) => lookup(content, q, 'it')[0]?.address
    expect(first('spazio metrico')).toBe('space/statement')
    expect(first('disuguaglianza triangolare')).toBe('space/statement')
    expect(first('manhattan')).toBe('space/taxicab')
    expect(first('parallele')).toBe('foundations/parallels')
    expect(first('perpendicolare')).toBe('foundations/right-angle')
    // Euclid's common notions are called axioms too, and Hilbert's are called nothing else
    expect(first('assiomi')).toBe('hilbert/groups')
    expect(lookup(content, 'assiomi', 'it').map((r) => r.address)).toContain(
      'foundations/common-notions',
    )
    // The thing itself comes before what only mentions it
    expect(lookup(content, 'cerchio', 'it').map((r) => r.title)).toEqual([
      'Cerchio',
      'Cerchio di raggio 1',
      'Cerchio massimo',
      'Centro del cerchio (Def. 16)',
      'Semicerchio (Def. 18)',
      'Postulato 3 · Il cerchio',
      'Cerchio circoscritto',
      'Teorema dei seni',
      'Proposizione III.22 · Quattro punti su un cerchio',
      'L’angolo nel semicerchio (III.31)',
      'Angolo al centro, angolo sul cerchio',
    ])
  })
})

describe('"Consulta" with nothing typed', () => {
  const all = () => lookup(load(), '', 'it')
  const titles = (group: string) =>
    all()
      .filter((r) => r.group === group)
      .map((r) => r.title)

  it('sorts the definitions by topic, by name or as Euclid does, and loses none', () => {
    const sorted = (order?: LookupOrder) =>
      lookup(load(), '', 'it', order).filter((r) => r.group === 'definition')
    const topics = sorted().map((r) => r.topic!)
    expect(LOOKUP_TOPICS).toEqual(lookupTopic.options)
    expect(sorted()).toEqual(sorted('topic'))
    expect([...new Set(topics)]).toEqual(LOOKUP_TOPICS.filter((t) => topics.includes(t)))
    expect(topics.filter((t, i) => t !== topics[i - 1])).toEqual([...new Set(topics)])
    // Within a topic, as Euclid goes on
    expect(
      sorted()
        .filter((r) => r.topic === 'angles')
        .map((r) => r.title),
    ).toEqual([
      'Angolo piano (Def. 8)',
      'Angolo rettilineo (Def. 9)',
      'Angolo retto e perpendicolare',
      'Angolo ottuso (Def. 11)',
      'Angolo acuto (Def. 12)',
      'Seno e coseno',
      'Tangente di un angolo',
      'Angolo di parallelismo',
    ])

    const names = sorted('name').map((r) => r.title)
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, 'it')))
    const euclid = sorted('euclid').map((r) => r.title)
    expect(euclid.slice(0, 3)).toEqual([
      'Punto',
      'Linea e linea retta',
      'Estremi di una linea (Def. 3)',
    ])
    expect(euclid.indexOf('Rette parallele')).toBeLessThan(euclid.indexOf('Spazio metrico'))
    for (const list of [names, euclid])
      expect([...list].sort()).toEqual(
        sorted()
          .map((r) => r.title)
          .sort(),
      )
  })

  it('refuses a definition that does not say what it is about', () => {
    const after = (from: string, to: string) =>
      problemsAfter((f) => {
        f.references.text = edit(f.references.text, from, to)
      }).map((p) => p.message)
    expect(
      after(
        'kind: definition\n  topic: lines\n  label: { it: Def. 3 }',
        'kind: definition\n  label: { it: Def. 3 }',
      ),
    ).toEqual(['def.3 is a definition: say what it is about (topic)'])
    expect(
      after('post.1:\n  kind: postulate', 'post.1:\n  kind: postulate\n  topic: lines'),
    ).toEqual(['post.1 has a topic, but only definitions have one'])
  })

  it('lists everything, the rest by number', () => {
    const definitions = titles('definition')
    expect(definitions).toContain('Punto')
    expect(definitions).toContain('Spazio metrico')
    expect(definitions).toContain('Diametro (Def. 17)')
    // Under the entry of the equilateral triangle, but it says more
    expect(definitions).toContain('Triangolo equilatero, isoscele, scaleno (Def. 20)')
    expect(titles('postulate')).toHaveLength(5)
    expect(titles('postulate')[0]).toContain('Postulato 1')
    // A proposition with a lesson is listed by the lesson's own entry: "Lato, angolo, lato (I.4)"
    const numbers = titles('proposition').flatMap(
      (t) => t.match(/(?:Proposizione |\()([IVX]+\.\d+)/)?.[1] ?? [],
    )
    expect(numbers.slice(0, 5)).toEqual(['I.1', 'I.3', 'I.4', 'I.5', 'I.6'])
    expect(numbers.at(-1)).toBe('VI.17')
  })

  it('keeps the groups together and says nothing twice', () => {
    const groups = all().map((r) => r.group)
    expect(groups.filter((g, i) => g !== groups[i - 1])).toEqual([
      'definition',
      'postulate',
      'common-notion',
      'proposition',
    ])
    const names = all().map((r) => r.title)
    expect(new Set(names).size).toBe(names.length)
    expect(names).not.toContain('Cerchio (Def. 15)')
  })

  it('opens every entry: at its section, or at the card of the lesson to come', () => {
    const content = load()
    const closed = all().filter((r) => !r.address && !r.card && r.group !== 'definition')
    // Cited by the steps, with no lesson planned of their own
    expect(closed.map((r) => r.title)).toEqual([
      'Proposizione I.3',
      'Proposizione I.6 · Due angoli uguali, due lati uguali',
      'Proposizione I.8 · Tre lati',
      'Proposizione I.10',
      'Proposizione I.11',
      'Proposizione I.12 · La perpendicolare da un punto fuori',
      'Proposizione I.13',
      'Proposizione I.14',
      'Proposizione I.20 · Due lati insieme',
      'Proposizione I.23',
      'Proposizione I.24 · L’angolo più aperto',
      'Proposizione I.26 · Due angoli e un lato',
      'Proposizione I.31',
      'Proposizione I.38',
      'Proposizione I.39',
      'Proposizione I.41',
      'Proposizione I.46',
      'Proposizione V.7',
      'Proposizione V.9',
      'Proposizione V.11',
      'Proposizione V.18',
      'Proposizione VI.17',
    ])
    for (const r of all()) if (r.card) expect(content.catalogue.cards).toHaveProperty(r.card)
  })

  it('searches the texts only when no name has the words typed', () => {
    expect(lookup(load(), 'teorema di Pitagora', 'it')[0]?.title).toContain('I.47')
    const byText = lookup(load(), 'senza larghezza', 'it')
    expect(byText.map((r) => r.title)).toEqual(
      ['Linea e linea retta', 'Definizione 2 · Linea'].slice(0, byText.length),
    )
    expect(lookup(load(), 'xyzzy', 'it')).toEqual([])
  })
})

describe('the catalogue', () => {
  it('places every lesson and every card once, and every card starts somewhere that exists', () => {
    const { catalogue, lessons } = load()
    const items = catalogue.themes.flatMap((t) => t.items)
    expect(new Set(items).size).toBe(items.length)
    expect([...items].sort()).toEqual([...lessons.keys(), ...Object.keys(catalogue.cards)].sort())
  })

  const messages = (from: string, to: string) =>
    problemsAfter((f) => {
      f.catalogue.text = edit(f.catalogue.text, from, to)
    }).map((p) => p.message)

  it('refuses a lesson in no theme, a card for a written lesson and a start that does not exist', () => {
    expect(messages('items: [space, foundations]', 'items: [space]')).toEqual([
      'lesson "foundations" is in no theme',
    ])
    expect(
      messages('start: [foundations/in-the-disk, i32', 'start: [foundations/in-a-disk, i32'),
    ).toEqual(['no lesson or section "foundations/in-a-disk"'])
    expect(messages('items: [i47, i48, iii31]', 'items: [i47, i48, iii32]')).toEqual([
      '"iii32" is neither a lesson nor a card',
      'lesson "iii31" is in no theme',
    ])
  })

  it('refuses an area in two places, and a lesson before those it rests on', () => {
    // An area is one heading on the home page: its stages stand together
    expect(messages('id: parallels, area: euclid', 'id: parallels, area: basics')).toEqual([
      'the themes of the area "basics" are not side by side',
      'the themes of the area "euclid" are not side by side',
    ])
    // The path is read in order: I.5 rests on I.4
    expect(messages('items: [i1, i4, i5, i15, i16]', 'items: [i1, i5, i4, i15, i16]')).toEqual([
      'lesson "i5" comes before "i4" in the path, but its proofs rest on it: move it after',
    ])
  })

  it('asks for the text of every card, and how its lesson will be made', () => {
    const problems = problemsAfter((f) => {
      f.catalogueTexts.it.text = edit(
        f.catalogueTexts.it.text,
        '### how\nPiastrelle da accostare, prima nel piano e poi sul disco.',
        '',
      )
    })
    expect(problems.map((p) => p.message)).toEqual([
      '"## card tilings" says how the lesson will be made, under "### how"',
    ])
  })
})

describe('sources of a section', () => {
  it('says where in the source in the language of the reader', () => {
    const content = load()
    const { lesson, section } = resolveAddress(content, 'i1/proof')!
    const { sources, checks } = sectionSources(content, lesson, section, 'it')
    expect(sources.map((s) => s.at)).toEqual([
      'Libro I, Post. 3, p. 154',
      'commento a I.1, pp. 242–243',
      'Libro I, Post. 1, p. 154',
      'Libro I, Def. 15, p. 153',
      'Libro I, Nozione comune 1, p. 155',
      'Libro I, Def. 20, p. 154',
      'Classificazione dei triangoli per lati',
    ])
    expect(checks.map((c) => c.id)).toEqual(['F-01', 'F-02', 'F-03', 'F-05', 'F-198'])
  })
})

describe('readable problems in broken content', () => {
  it('refuses a reference that opens a section its lesson does not have', () => {
    const problems = problemsAfter((f) => {
      f.references.text = edit(f.references.text, 'section: postulate-5', 'section: postulate-6')
    })
    expect(problems.map((p) => p.message)).toEqual([
      'post.5 opens the section "postulate-6" of lesson "foundations", which has none',
    ])
  })

  it('refuses a label on something that is not shown, or that takes none', () => {
    const plane = (f: ContentFiles) => f.lessons.find((l) => l.yaml.text.includes('\nid: space'))!
    const hidden = problemsAfter((f) => {
      const l = plane(f)
      l.yaml.text = l.yaml.text.replace(
        /(id: plane[\s\S]*?show: )\[AH, HB, AB, AHB, OU\]/,
        '$1[AH, AB]',
      )
      // A part would bring it back
      l.yaml.text = l.yaml.text.replaceAll('parts: [[HB], [AH]]', 'parts: [[AH]]')
    })
    expect(hidden.map((p) => p.message)).toEqual([
      'HB has a label but is not shown: add it to show',
    ])
    const unknown = problemsAfter((f) => {
      const l = plane(f)
      l.yaml.text = edit(l.yaml.text, "HB: '|y₂", "HQ: '|y₂")
    })
    expect(unknown.map((p) => p.message)).toEqual(['HQ is not in scene "right-triangle"'])
  })

  it('refuses a part that is also equal to something, in two parts, or a point', () => {
    const after = (parts: string) =>
      problemsAfter((f) => {
        const l = f.lessons.find((x) => x.yaml.text.includes('\nid: vi2'))!
        l.yaml.text = l.yaml.text.replaceAll('parts: [[AD, AE], [DB, EC]]', `parts: ${parts}`)
      }).map((p) => p.message)
    expect(after('[[AD, AE], [], [DB, EC]]')).toEqual([])
    expect(after('[[AD, AE], [AD]]')).toContain('AD is in two parts')
    expect(after('[[BDE]]')).toContain('BDE is among the equal things: it has their colour already')
    expect(after('[[A]]')).toContain('A is a point: a part is a line, an angle or an area')
  })

  it('refuses a ratio of two kinds, or beside what is hidden or has a text already', () => {
    const after = (times: string) =>
      problemsAfter((f) => {
        const l = f.lessons.find((x) => x.yaml.text.includes('\nid: space'))!
        l.yaml.text = l.yaml.text.replace(
          /(id: plane[\s\S]*?)(\n\s+)(show: )\[AH, HB, AB, AHB, OU\]/,
          `$1$2times: ${times}$2$3[AH, HB, AB, AHB, OU]`,
        )
      }).map((p) => p.message)
    expect(after('{ AB: AH }')).toEqual([])
    expect(after('{ AB: AHB }')).toEqual([expect.stringContaining('AHB is a')])
    expect(after('{ AH: AB }')).toEqual(['AH has a label already: there is room for one text'])
  })

  it('asks for the text of every scene the reader can pick', () => {
    const problems = problemsAfter((f) => {
      const l = f.lessons.find((x) => x.yaml.text.includes('\nid: i32'))!
      l.texts.it.text = edit(
        l.texts.it.text,
        '## scene disk\ntitle: Disco',
        '## scene dish\ntitle: Disco',
      )
    })
    expect(problems.map((p) => p.message)).toEqual([
      expect.stringContaining('no it text: add "## scene disk"'),
      '"## scene dish" does not match anything in lesson.yaml',
    ])
  })

  it('refuses what cannot arrive or cannot be touched', () => {
    const after = (from: string, to: string) =>
      problemsAfter((f) => {
        const l = f.lessons.find((x) => x.yaml.text.includes('\nid: figures'))!
        l.yaml.text = edit(l.yaml.text, from, to)
      }).map((p) => p.message)
    expect(after('arrive: { DEF: ABC }', 'arrive: { DEF: AB }')).toEqual([
      'DEF is a polygon and AB a segment: they must be of one kind',
    ])
    expect(after('touch: [AB, BC, CA], answer: BC', 'touch: [AB, BC, OP], answer: BC')).toEqual([
      'OP is not in scene "parts"',
    ])
    expect(after('answer: EQF, is: widest', 'answer: EQF, is: longest')).toEqual(
      ['AOB', 'CPD', 'EQF'].map((n) => `${n} is a angle: "longest" compares segments`),
    )
    expect(after('movable: true, on: c', 'movable: true, on: O')).toContain(
      'O is not in this scene',
    )
  })

  it('refuses a construction that cannot be made', () => {
    const after = (from: string, to: string) =>
      problemsAfter((f) => {
        const l = i1(f)
        l.yaml.text = edit(l.yaml.text, from, to)
      }).map((p) => p.message)
    const goal = 'goal: [[topA, topB], [lowA, lowB]]'
    expect(after('[segment, B, C]]', '[segment, B, D]]')).toEqual([
      'these moves do not draw any of the goals',
    ])
    expect(after('[segment, B, C]]', '[segment, B, E]]')).toEqual([
      'a move uses a point that is not in the figure yet',
    ])
    expect(after('build: [segment, circle]', 'build: [segment]')).toContain(
      'the reader does not have this tool: add circle to build',
    )
    expect(after(goal, 'goal: [[AB]]')).toContain('AB is shown: the reader has it from the start')
    expect(after(goal, 'goal: [[topA, side]]')).toEqual(['side is not in scene "own"'])
  })

  it('refuses two lessons at the same place in the list', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, 'order: 101', 'order: 52')
    })
    expect(problems.map((p) => p.message)).toEqual([
      'lesson "foundations" already has the place 52 in the list',
    ])
  })

  it('asks for the language a source locator lacks', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, "at: { it: 'commento a I.1", "at: { en: 'commentary on I.1")
    })
    expect(problems.map((p) => [p.where, p.message])).toContainEqual([
      'assumptions › circles-meet › sources #1 › at › it',
      'this field is required (string)',
    ])
  })

  it('says which step cites something missing, and where', () => {
    const problems = problemsAfter((f) => {
      f.references.text = edit(f.references.text, 'post.3:', 'post.9:')
      f.referenceTexts.it.text = edit(f.referenceTexts.it.text, '## ref post.3', '## ref post.9')
    })
    // The first lesson that cites it, in the order the files are read
    expect(problems.find((p) => p.where?.includes('circle-a'))).toMatchObject({
      where: 'section proof › step circle-a › reference #1',
      message: 'post.3 is not in references.yaml: add it, with its source and its text',
    })
    expect(problems[0]?.line).toBeGreaterThan(0)
  })

  it('refuses a citation of a register entry that does not exist', () => {
    const problems = problemsAfter((f) => {
      f.register.text = edit(f.register.text, 'F-05:', 'F-999:')
    })
    // Cited by Euclid in the hyperbolic plane and on the sphere, and by the assumption of I.1, its prediction question and its critical note
    expect(problems.map((p) => [p.where, p.message])).toEqual([
      [
        'section equilateral › sources #1 › register',
        'no entry F-05 in register.yaml: check the fact and add it',
      ],
      [
        'section equilateral › sources #1 › register',
        'no entry F-05 in register.yaml: check the fact and add it',
      ],
      ['section try-it › register #2', 'no entry F-05 in register.yaml: check the fact and add it'],
      [
        'section critical-note › register #1',
        'no entry F-05 in register.yaml: check the fact and add it',
      ],
      [
        'assumptions › circles-meet › sources #1 › register',
        'no entry F-05 in register.yaml: check the fact and add it',
      ],
    ])
    expect(problems.slice(0, 3).map((p) => p.file)).toEqual([
      'content/lessons/euclid-in-the-hyperbolic-plane/lesson.yaml',
      'content/lessons/euclid-on-the-sphere/lesson.yaml',
      'content/lessons/i1/lesson.yaml',
    ])
  })

  it('refuses a register entry that says neither where nor how it was checked', () => {
    const problems = problemsAfter((f) => {
      f.register.text = edit(
        f.register.text,
        "  sources: [{ source: heath-1908-1, at: 'Book I, Prop. 1, pp. 241–242' }]\n",
        '',
      )
    })
    expect(problems.map((p) => p.message)).toEqual([
      'an entry says where it was checked (sources) or how (how)',
    ])
  })

  it('refuses a step that rests on a later step', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, 'refs: [post.1]', 'refs: [step.conclusion]')
    })
    expect(problems.map((p) => p.message)).toEqual(['no earlier step "conclusion" in this proof'])
  })

  it('refuses a name above an object the section does not show', () => {
    const problems = problemsAfter((f) => {
      const l = f.lessons.find((x) => x.yaml.path.includes('/figures/'))!
      l.texts.it.text = l.texts.it.text.replace('AOB: acuto', 'AOB: acuto\nXYZ: niente')
    })
    expect(problems.map((p) => p.message)).toEqual([
      '"### names" names XYZ, which section angles does not show',
    ])
  })

  it('makes a view a scene of its own, and refuses one of nothing', () => {
    const def = load().lessons.get('great-circles')!.def
    expect(def.scenes!.map).toMatchObject({ projection: 'flat', facing: [40, 75], earth: true })
    expect(def.scenes!.map!.points).toEqual(def.scenes!.earth!.points)
    const problems = problemsAfter((f) => {
      const l = f.lessons.find((x) => x.yaml.path.includes('/great-circles/'))!
      l.yaml.text = edit(l.yaml.text, 'map: { of: earth,', 'map: { of: moon,')
    })
    expect(problems[0]!.message).toBe('no scene "moon" in this lesson')
    expect(problems[0]!.line).toBeGreaterThan(0)
  })

  it('refuses to measure what goes on to infinity', () => {
    const problems = problemsAfter((f) => {
      const l = f.lessons.find((x) => x.yaml.path.includes('/i32/'))!
      l.yaml.text = edit(
        l.yaml.text,
        '  disk:\n    space: poincare-disk\n',
        '  disk:\n    space: poincare-disk\n    grid: none\n',
      )
      const at = l.yaml.text.indexOf('  disk:')
      const cut = l.yaml.text.indexOf('AB: { segment: [A, B] }', at)
      l.yaml.text = `${l.yaml.text.slice(0, cut)}I: { ideal: [A, B] }\n      AB: { segment: [A, I] }${l.yaml.text.slice(cut + 'AB: { segment: [A, B] }'.length)}`
      l.yaml.text = edit(
        l.yaml.text,
        '      - { scene: disk, sum:',
        '      - { scene: disk, values: [AB] }\n      - { scene: disk, sum:',
      )
    })
    expect(problems.map((p) => p.message)).toEqual(['AB goes on to infinity: it has no length'])
  })

  it('refuses a link in a text that leads nowhere', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.texts.it.text += '\n\nVedi [la sfera](#/i1/no-such-section).\n'
    })
    expect(problems.map((p) => p.message)).toEqual([
      'the link to "#/i1/no-such-section" leads nowhere: no lesson, section, step or card has that address',
    ])
  })

  it('names the kinds of object when one is misspelled', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, 'AC: { segment: [A, C] }', 'AC: { segmnt: [A, C] }')
    })
    expect(problems[0]?.message).toBe(
      'this value has none of the expected shapes (expected one of: segment, line, circle, intersection, diskCentre, along, pierce, crease, tiles, cast, ring, shadow, rays, solid, pieces, fan, corner, turn, carry, row, mirror, angle, wave, reached, polygon, antipode, lune, ideal, horocycle, equidistant; found: segmnt)',
    )
    expect(problems[0]?.where).toBe('scene construction › object AC')
  })

  it('points to the figure name that is not in the scene', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, 'show: [AB, cA]\n', 'show: [AB, cF]\n')
    })
    expect(problems).toEqual([
      expect.objectContaining({
        where: 'section proof › step circle-a › show #2',
        message: 'cF is not in scene "construction"',
      }),
    ])
  })

  it('reports a name used before it is defined in a scene', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, 'AC: { segment: [A, C] }', 'AC: { segment: [A, D] }')
    })
    expect(problems.map((p) => [p.where, p.message])).toEqual([
      ['scene construction › object AC', 'the endpoint D is not defined above'],
    ])
  })

  it('asks for the text of a step that has none', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.texts.it.text = edit(l.texts.it.text, '## step circle-b', '## step circle-c')
    })
    expect(problems.map((p) => p.message)).toEqual([
      'no it text: add "## step circle-b" to content/lessons/i1/it.md',
      '"## step circle-c" does not match anything in lesson.yaml',
    ])
  })

  it('requires every proof step to say what it rests on', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, 'refs: [post.1]', 'refs: []')
    })
    expect(problems.map((p) => p.message)).toEqual([
      'every proof step says what it rests on (refs)',
    ])
    expect(problems[0]?.where).toBe('section proof › step sides › refs')
  })

  it('gives the line of a YAML syntax error', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, 'show: [AB, cA]', 'show: [AB, cA')
    })
    expect(problems[0]?.message).toMatch(/^the file is not valid YAML/)
    expect(problems[0]?.line).toBeGreaterThan(0)
  })

  it('refuses two classes of equal objects that share a member', () => {
    const problems = problemsAfter((f) => {
      const l = i1(f)
      l.yaml.text = edit(l.yaml.text, 'equal: [[AB, AC]]', 'equal: [[AB, AC], [AC, BC]]')
    })
    expect(problems.map((p) => p.message)).toEqual(['AC is in two classes of equal objects'])
  })
})

describe('readable problems in questions', () => {
  const yamlAndText = (yaml: [string, string][], text: [string, string][] = []) =>
    problemsAfter((f) => {
      const l = i1(f)
      for (const [a, b] of yaml) l.yaml.text = edit(l.yaml.text, a, b)
      for (const [a, b] of text) l.texts.it.text = edit(l.texts.it.text, a, b)
    }).map((p) => p.message)
  const QUESTION = '      - { id: meeting-points, choose: [one, two, many], answer: two }'

  it('asks for the text of each option and for the explanation', () => {
    expect(
      yamlAndText(
        [[QUESTION, '      - { id: meeting-points, choose: [one, two, few], answer: two }']],
        [['### answer\nSi incontrano', 'Si incontrano']],
      ),
    ).toEqual([
      '"## question meeting-points" needs a "few:" line, its option',
      '"## question meeting-points": "many:" is not an option (one, two, few). If it is text, leave an empty line before it',
      '"## question meeting-points" needs its explanation, under "### answer"',
    ])
  })

  it('refuses a measure the question does not take, and a figure the section does not have', () => {
    expect(
      yamlAndText(
        [[QUESTION, '      - { id: meeting-points, number: { answer: AB } }']],
        [
          ['one: Uno solo\ntwo: Due, uno da ciascuna parte della base\nmany: Più di due\n', ''],
          ['in quanti punti si incontrano?', 'in quanti punti si incontrano? {AC}'],
        ],
      ),
    ).toEqual([
      'a question that measures needs the section to have its scene',
      '"## question meeting-points": {AC} is not a measure of this question ({AB})',
    ])
  })

  it('measures only angles, segments and areas of the scene, and asks a question once', () => {
    const problems = yamlAndText([
      [
        '    show: [AB, cA, cB, C, C2]\n',
        '    show: [AB, cA, cB, C, C2]\n    questions:\n      - { id: where, number: { given: [cA, AX], answer: AB } }\n      - { id: where, number: { answer: 3 } }\n',
      ],
    ])
    expect(problems).toContain(
      'cA is a circle: only segments, angles and polygons can be measured or marked equal',
    )
    expect(problems).toContain('AX is not in scene "construction"')
    expect(problems).toContain('two questions are called "where"')
  })

  it('reveals a figure only where the section has one', () => {
    expect(
      yamlAndText([
        [
          QUESTION,
          '      - { id: meeting-points, choose: [one, two, many], answer: two, reveal: figure }',
        ],
      ]),
    ).toEqual(['a question can reveal the figure only in a section that shows one'])
  })
})

describe('measures catch a wrong claim', () => {
  it('reports the figure where an equality fails', () => {
    const f = files()
    const l = i1(f)
    // A wrong claim: the side of the triangle equals the whole construction's span
    l.yaml.text = edit(
      l.yaml.text,
      '      - id: sides\n        show: [AB, cA, cB, AC, BC]\n        refs: [post.1]',
      '      - id: sides\n        show: [AB, cA, cB, AC, BC]\n        refs: [post.1]\n        measure:\n          - sum: [AB, AC]\n            equals: BC',
    )
    const { content, problems } = loadContent(f)
    expect(problems).toEqual([])
    const failed = checkMeasures(content!.lessons.get('i1')!).filter((r) => r.status === 'failed')
    expect(failed).toHaveLength(1)
    expect(failed[0]?.claim).toBe('AB + AC = BC')
    expect(failed[0]?.counterexample).toMatch(
      /^sum=.* with A=\(-1\.000, 0\.000\) B=\(1\.000, 0\.000\)$/,
    )
  })
})

describe('measures in the disk and on the sphere', () => {
  /** I.1's construction moved to another space, with the angles of ABC and a claim on their sum */
  function i1In(space: string, a: string, b: string, claim: string) {
    const f = files()
    const l = i1(f)
    let t = edit(
      l.yaml.text,
      'construction:\n    space: euclidean',
      `construction:\n    space: ${space}`,
    )
    t = edit(t, 'A: { at: [-1, 0], movable: true }', `A: { at: ${a}, movable: true }`)
    t = edit(t, 'B: { at: [1, 0], movable: true }', `B: { at: ${b}, movable: true }`)
    t = edit(
      t,
      '      ABC: { polygon: [A, B, C] }\n',
      '      ABC: { polygon: [A, B, C] }\n      aA: { angle: [B, A, C] }\n      aB: { angle: [C, B, A] }\n      aC: { angle: [A, C, B] }\n',
    )
    t = edit(
      t,
      '      - id: sides\n        show: [AB, cA, cB, AC, BC]\n        refs: [post.1]',
      `      - id: sides\n        show: [AB, cA, cB, AC, BC]\n        refs: [post.1]\n        measure:\n          - sum: [aA, aB, aC]\n            ${claim}`,
    )
    l.yaml.text = t
    const { content, problems } = loadContent(f)
    expect(problems).toEqual([])
    return checkMeasures(content!.lessons.get('i1')!)
  }
  const summary = (reports: ReturnType<typeof checkMeasures>) =>
    reports.map((r) => [r.claim, r.status])

  it('pass where the claims hold: the sides of I.1 everywhere, the angle sum of each space', () => {
    const plane = i1In('euclidean', '[-1, 0]', '[1, 0]', 'equals: 180')
    const disk = i1In('poincare-disk', '[-0.3, 0]', '[0.3, 0]', 'less-than: 180')
    const sphere = i1In('sphere', '[0, -30]', '[0, 30]', 'greater-than: 180')
    expect(summary(plane)).toEqual([
      ['aA + aB + aC = 180°', 'passed'],
      ['AB = AC', 'passed'],
      ['AB = BC', 'passed'],
      ['AB = AC = BC', 'passed'],
    ])
    expect(summary(disk)).toEqual(
      summary(plane).map(([c], i) => [i ? c : 'aA + aB + aC < 180°', 'passed']),
    )
    expect(summary(sphere)).toEqual(
      summary(plane).map(([c], i) => [i ? c : 'aA + aB + aC > 180°', 'passed']),
    )
    // On the sphere I.1 cannot be built when AB is more than 120°: those figures are skipped
    expect(disk.every((r) => r.figures === 1000)).toBe(true)
    expect(sphere.every((r) => r.figures + r.skipped === 1000 && r.figures > 500)).toBe(true)
  })

  it('fail where the angle sum of the plane is claimed, on the figure written in the file', () => {
    const [disk] = i1In('poincare-disk', '[-0.3, 0]', '[0.3, 0]', 'equals: 180')
    const [sphere] = i1In('sphere', '[0, -30]', '[0, 30]', 'equals: 180')
    expect(disk?.status).toBe('failed')
    expect(disk?.counterexample).toMatch(/ with A=\(-0\.300, 0\.000\) B=\(0\.300, 0\.000\)$/)
    expect(sphere?.status).toBe('failed')
    expect(sphere?.counterexample).toMatch(/ with A=\(0\.000, -30\.000\) B=\(0\.000, 30\.000\)$/)
  })
})

describe('degenerate figures in I.1', () => {
  it('keep the last valid figure when A and B coincide', () => {
    const scene = load().lessons.get('i1')!.def.scenes!.construction!
    const result = evaluate(E, scene, { A: point(1, 1), B: point(1, 1) })
    expect(result).toMatchObject({ ok: true, degenerate: 'keep-last-valid' })
  })

  it('leave out the points of two circles that do not meet', () => {
    const scene = load().lessons.get('i1')!.def.scenes!['circles-meet']!
    const apart = evaluate(E, scene, { P: point(-2, 0), Q: point(2, 0) })
    expect(apart.ok && [...apart.figure.keys()]).toEqual(['P', 'Q', 'PQ', 'c1', 'c2'])
    const close = evaluate(E, scene, { P: point(-0.5, 0), Q: point(0.5, 0) })
    expect(close.ok && close.figure.has('X') && close.figure.has('Y')).toBe(true)
  })
})

describe('text files', () => {
  it('reads fields, body and named parts of each block, ignoring comments', () => {
    const problems: never[] = []
    const file = readTextFile(
      'x.md',
      '<!-- note\nfor writers -->\n# Title\n\n## step a\ntitle: A\n\nFirst line.\n\nSecond.\n\n### explain\nWhy.\n\n### more\nDeeper.\n',
      problems,
    )
    expect(problems).toEqual([])
    expect(file.title).toBe('Title')
    expect(file.blocks).toEqual([
      {
        kind: 'step',
        id: 'a',
        line: 5,
        fields: { title: 'A' },
        body: 'First line.\n\nSecond.',
        parts: { explain: 'Why.', more: 'Deeper.' },
      },
    ])
  })
})

describe('what the reader sees of the measures', () => {
  it('shows the parts and their sum, then what the sum is compared with', () => {
    expect(readings([{ sum: ['BAC', 'ABC'], equals: 'ACD' }])).toEqual([
      ['BAC'],
      ['ABC'],
      ['BAC', 'ABC'],
      ['ACD'],
    ])
  })

  it('shows two sums compared with each other as sums only, and nothing twice', () => {
    expect(
      readings([
        { sum: ['AH', 'HB'], equals: ['AK', 'KB'] },
        { sum: ['AP', 'PQ', 'QB'], equals: ['AH', 'HB'] },
      ]),
    ).toEqual([
      ['AH', 'HB'],
      ['AK', 'KB'],
      ['AP', 'PQ', 'QB'],
    ])
  })

  it('adds the sum of values that claim nothing only when asked', () => {
    expect(readings([{ values: ['a', 'b'] }])).toEqual([['a'], ['b']])
    expect(readings([{ values: ['a', 'b'], total: true }])).toEqual([['a'], ['b'], ['a', 'b']])
  })
})

describe('saying that something is greater', () => {
  const i16 = (edited?: [string, string]) => {
    const f = files()
    if (edited) {
      const l = f.lessons.find((x) => x.yaml.text.includes('\nid: i16'))!
      l.yaml.text = edit(l.yaml.text, ...edited)
    }
    return loadContent(f).content!.lessons.get('i16')!
  }

  it('is checked against each of the others', () => {
    const claims = checkMeasures(i16(), 200)
    expect(claims.find((c) => c.claim === 'ACD > BAC, ABC')).toMatchObject({ status: 'passed' })
    const wrong = checkMeasures(i16(['greater: [BCG, MCN, ABC]', 'greater: [ABC, BCG]']), 200)
    expect(wrong.find((c) => c.claim === 'ABC > BCG')).toMatchObject({ status: 'failed' })
  })

  it('fails on the sphere: there the exterior angle can equal the one far from it', () => {
    const wrong = checkMeasures(i16(['values: [ACD, BAC, ABC]', 'greater: [ACD, BAC]']), 1)
    const claim = wrong.find((c) => c.scene === 'sphere')
    // On the figure of the lesson itself, where both are right angles
    expect(claim).toMatchObject({ status: 'failed', figures: 1 })
    expect(claim?.counterexample).toMatch(/^ACD=(90|89\.99)/)
  })
})

describe('parallels in the hyperbolic plane', () => {
  const scene = load().lessons.get('i27')!.def.scenes!.disk!
  const space = spaceOf('poincare-disk')
  const start = defaultPositions(space, scene)
  const withA = (x: number, y: number) => {
    const A = space.fromScene([x, y])
    const e = evaluate(space, scene, { ...start, A })
    if (!e.ok) throw new Error(e.reason)
    const degrees = (n: string) => {
      const v = e.figure.get(n)
      return v?.kind === 'angle' ? v.degrees : Number.NaN
    }
    return {
      meets: e.figure.has('X'),
      AEF: degrees('AEF'),
      EFD: degrees('EFD'),
      degenerate: e.degenerate,
      blockedSide: e.blockedSide,
      sideProduct: space.side(start.E, start.F, A) * space.side(start.E, start.F, start.D),
    }
  }

  it('do not need equal alternate angles, though equal ones are enough', () => {
    const [x, y] = scene.points.A!.at
    const written = withA(x, y)
    expect(written.meets).toBe(false)
    expect(written.AEF).toBeCloseTo(69.6, 0)
    expect(written.EFD).toBeCloseTo(98.8, 0)
    // Lower still, they meet
    const crossing = withA(-0.5, -0.35)
    expect(crossing.meets).toBe(true)
    expect(crossing.sideProduct).toBeLessThan(0)
    expect(written.sideProduct).toBeLessThan(0)
    // With A all along an arc round E: no meeting where the two angles are within a degree
    let close = 0
    for (let i = 0; i < 2000; i++) {
      const t = Math.PI / 2 + (Math.PI * i) / 2000
      const f = withA(0.2 * Math.cos(t), 0.3 + 0.2 * Math.sin(t))
      if (Math.abs(f.AEF - f.EFD) < 1) {
        close++
        expect(f.meets).toBe(false)
      }
    }
    expect(close).toBeGreaterThan(0)
  })

  it('rejects equal-looking same-side angles and coincidence with the transversal', () => {
    const sameSide = withA(0.5, 0.2)
    expect(sameSide.sideProduct).toBeGreaterThan(0)
    expect(sameSide).toMatchObject({ degenerate: 'keep-last-valid', blockedSide: true })
    const collinear = withA(0, 0)
    expect(collinear.sideProduct).toBe(0)
    expect(collinear).toMatchObject({ degenerate: 'keep-last-valid', blockedSide: true })
    expect(withA(-0.5, 0.2).degenerate).toBeUndefined()
  })
})

describe('the parallels review', () => {
  it('replays the conditional meeting on both sides and keeps the ray roles explicit', () => {
    const lesson = load().lessons.get('i27')!
    const scene = lesson.def.scenes!.meeting!
    const at = defaultPositions(E, scene)
    for (const G of [at.G!, point(-3.4, -0.3)]) {
      const e = evaluate(E, scene, { ...at, G })
      if (!e.ok) throw new Error(e.reason)
      const read = (name: string) => sizeOf(e.figure, name)!
      const alpha = read('AEF')
      const phi = read('EFD')
      expect(alpha).toBeGreaterThan(phi)
      expect(read('BEF') + alpha).toBeCloseTo(180, 10)
      expect(read('BEF') + phi).toBeLessThan(180)

      // To keep the ray names fixed when the meeting changes side, swap the labelled
      // ends of both drawn lines. The exterior angle is now the one at F.
      const alphaOnOtherSide = read('BEF')
      const phiOnOtherSide = read('EFC')
      const efcOnOtherSide = read('EFD')
      expect(phiOnOtherSide).toBeGreaterThan(alphaOnOtherSide)
      expect(efcOnOtherSide + phiOnOtherSide).toBeCloseTo(180, 10)
      expect(efcOnOtherSide + alphaOnOtherSide).toBeLessThan(180)
    }
    expect(evaluate(E, scene, { ...at, G: point(-0.6, 0) })).toMatchObject({
      degenerate: 'suspend-measures',
    })
  })

  it('opens the conclusions directly and keeps positional labels on an isolated assumption', () => {
    const content = load()
    for (const [section, first, last] of [
      ['proof', 'suppose', 'impossible'],
      ['fifth-postulate', 'not-equal', 'so-equal'],
    ]) {
      const ending = resolveAddress(content, `i27/${section}/${last}`)!
      const start = resolveAddress(content, `i27/${section}/${first}`)!
      expect(visualState(ending.lesson, ending.section, ending.step)?.labels).toMatchObject({
        KEF: 'α',
        EFD: 'φ',
      })
      expect(visualState(start.lesson, start.section, start.step)?.labels).toMatchObject({
        AEF: 'α',
        EFD: 'φ',
      })
    }
    const converse = resolveAddress(content, 'i27/fifth-postulate/so-equal')!
    expect(converse.step?.refs).toContain('prop.I.15')
    const reduction = resolveAddress(content, 'i27/other-signs/corresponding')!
    expect(reduction.step?.refs).toEqual(expect.arrayContaining(['cn.1', 'prop.I.27']))
  })

  it('finds the same named pairs when the set-square diagram is rotated', () => {
    const scene = load().lessons.get('i27')!.def.scenes!.parallel!
    const turn = (p: { x: number; y: number }) => point(-p.y, p.x)
    const original = defaultPositions(E, scene)
    const turned = Object.fromEntries(Object.entries(original).map(([name, p]) => [name, turn(p)]))
    for (const positions of [original, turned]) {
      const e = evaluate(E, scene, positions)
      if (!e.ok) throw new Error(e.reason)
      const phi = sizeOf(e.figure, 'EFD')!
      expect(sizeOf(e.figure, 'AEF')).toBeCloseTo(phi, 10)
      expect(sizeOf(e.figure, 'PEB')).toBeCloseTo(phi, 10)
      expect(sizeOf(e.figure, 'BEF')! + phi).toBeCloseTo(180, 10)
    }
  })

  it('puts numbered propositions ahead of topical matches and keeps the methods findable', () => {
    const query = (term: string) => lookup(load(), term, 'it')
    expect(query('I.27')[0]).toMatchObject({ address: 'i27/statement' })
    expect(query('I.28')[0]).toMatchObject({ address: 'i27/statement' })
    expect(query('I.29')[0]).toMatchObject({ address: 'i27/converse' })
    expect(query('I.29').map(({ address }) => address)).toContain(
      'euclid-in-the-hyperbolic-plane/postulates',
    )
    expect(query('I.31').map(({ title }) => title)).toEqual(['Proposizione I.31'])
    expect(query('I.31')[0]?.text).toContain('punto dato esterno')
    expect(query('III.31')[0]).toMatchObject({ address: 'iii31/statement' })
    expect(query('per assurdo')[0]).toMatchObject({ address: 'i27/proof' })
    expect(query('contraddizione').map(({ address }) => address)).toContain('consistency/argument')
    expect(query('coerenza')[0]).toMatchObject({ address: 'consistency/argument' })
  })
})

describe('the triangle review figures', () => {
  const sceneFor = (lesson: string, scene: string) =>
    load().lessons.get(lesson)!.def.scenes![scene]!
  const run = (
    lesson: string,
    name: string,
    moved: Record<string, [number, number]> = {},
    example?: string,
  ) => {
    const scene = sceneFor(lesson, name)
    const space = spaceOf(scene.space)
    const positions = defaultPositions(space, scene, example)
    for (const [id, at] of Object.entries(moved)) positions[id] = space.fromScene(at)
    const result = evaluate(space, scene, positions)
    if (!result.ok) throw new Error(result.reason)
    return { ...result, space }
  }

  it('distinguishes two crossings, one contact and separation without duplicating T', () => {
    const points = (example: string) => {
      const { figure } = run('i1', 'circles-meet', {}, example)
      return ['X', 'Y', 'T'].filter((n) => figure.has(n))
    }
    expect(points('below')).toEqual(['X', 'Y'])
    expect(points('at')).toEqual(['T'])
    expect(run('i1', 'circles-meet', {}, 'at').figure.get('T')).toMatchObject({
      at: point(1, 0),
    })
    expect(points('above')).toEqual([])
    expect(run('i1', 'circles-meet', { P: [0, 0], Q: [0, 0] }).degenerate).toBe('keep-last-valid')

    const { figure } = run('i1', 'construction', { A: [-1, 0], B: [-1, 2] })
    expect(figure.get('C')).toMatchObject({ at: { y: 1 } })
    const choice = figure.get('C')
    if (choice?.kind !== 'point') throw new Error('missing left-hand crossing')
    expect((choice.at as { x: number }).x).toBeLessThan(-1)
    const other = figure.get('C2')
    if (other?.kind !== 'point') throw new Error('missing right-hand crossing')
    expect((other.at as { x: number }).x).toBeGreaterThan(-1)

    const centreA = circleThrough(E, point(0, 0), point(3, 0))
    const centreB = circleThrough(E, point(2, 0), point(4, 0))
    expect(E.meet(centreA, centreB)).toHaveLength(2)
    expect(E.meet(circleThrough(E, point(0, 0), point(5, 0)), centreB)).toHaveLength(0)
  })

  it('checks the reflected tile, the two vertices on one ray and the equilateral bases', () => {
    const tile = run('i4', 'triangles', { A: [-3.2, -2] }).figure
    expect(sizeOf(tile, 'BC')).toBeCloseTo(2.9)
    expect(sizeOf(tile, 'EF')).toBeCloseTo(2.9)
    for (const n of ['BAC', 'EDF']) expect(sizeOf(tile, n)).toBeCloseTo(103.57, 2)
    const ray = run('i4', 'not-between').figure
    expect(sizeOf(ray, 'AC')).toBeCloseTo(2.65)
    expect(sizeOf(ray, 'AD')).toBeCloseTo(2.65)
    expect(sizeOf(ray, 'BC')).toBeCloseTo(2.924, 3)
    expect(sizeOf(ray, 'BD')).toBeCloseTo(0.676, 3)
    const eq = run('i5', 'equilateral').figure
    for (const n of ['AB', 'AC', 'BC']) expect(sizeOf(eq, n)).toBeCloseTo(1)
    for (const n of ['BAC', 'ABC', 'ACB']) expect(sizeOf(eq, n)).toBeCloseTo(60)
    for (const n of ['FBC', 'GCB']) expect(sizeOf(eq, n)).toBeCloseTo(120)
    const extended = run('i5', 'produced').figure
    expect(sizeOf(extended, 'GJ')).toBeGreaterThan(0)
    expect(sizeOf(extended, 'AG')).toBeCloseTo(sizeOf(extended, 'AF')!)
    expect(sceneFor('i5', 'triangle').objects).toMatchObject({
      front: { polygon: ['A', 'B', 'C'] },
      behind: { polygon: ['A', 'C', 'B'] },
    })
  })

  it('checks every labelled taxi length independently of the ordinary angles', () => {
    const lengths = (figure: Figure<unknown>, names: string[]) =>
      names.map((name) => {
        const segment = figure.get(name)
        if (segment?.kind !== 'segment') throw new Error(`missing ${name}`)
        const from = segment.from as { x: number; y: number }
        const to = segment.to as { x: number; y: number }
        return Math.abs(from.x - to.x) + Math.abs(from.y - to.y)
      })
    const sas = run('i4', 'taxicab').figure
    expect(lengths(sas, ['AB', 'AC', 'BC', 'DE', 'DF', 'EF'])).toEqual([2, 2, 4, 2, 2, 2])
    expect(sizeOf(sas, 'BAC')).toBeCloseTo(90)
    expect(sizeOf(sas, 'EDF')).toBeCloseTo(90)
    const base = run('i5', 'taxicab').figure
    expect(lengths(base, ['AB', 'AC', 'BC'])).toEqual([4, 4, 4])
    expect(sizeOf(base, 'ABC')).toBeCloseTo(45)
    expect(sizeOf(base, 'ACB')).toBeCloseTo(90)
  })

  it('guards antipodal sides and keeps long spherical crossings on the arms through E', () => {
    for (const lesson of ['i4', 'i5'])
      expect(run(lesson, 'sphere', { A: [0, 0], B: [0, 180] }).degenerate).toBe('keep-last-valid')
    for (const longitude of [45, 90, 120]) {
      const { figure, space } = run('i15', 'sphere', {
        E: [0, 0],
        A: [0, longitude],
        C: [36.86989765, 0],
      })
      const e = figure.get('E')
      if (e?.kind !== 'point') throw new Error('missing crossing')
      for (const [name, end] of [
        ['AE', 'to'],
        ['EB', 'from'],
        ['CE', 'to'],
        ['ED', 'from'],
      ] as const) {
        const arm = figure.get(name)
        if (arm?.kind !== 'segment') throw new Error(`missing ${name}`)
        expect(space.distance(arm[end], e.at)).toBeCloseTo(0, 10)
      }
      expect(sizeOf(figure, 'AE')).toBeCloseTo((longitude * Math.PI) / 180)
      expect(sizeOf(figure, 'EB')).toBeCloseTo((longitude * Math.PI) / 180)
      expect(sizeOf(figure, 'AEC')).toBeCloseTo(90)
      expect(sizeOf(figure, 'DEB')).toBeCloseTo(90)
    }
    expect(run('i15', 'sphere', { E: [0, 0], A: [0, 180] }).degenerate).toBe('keep-last-valid')
    const right = run('i15', 'crossing', { E: [0, 0], A: [-1, 0], C: [0, 1] }).figure
    for (const n of ['AEC', 'DEB', 'CEB', 'AED']) expect(sizeOf(right, n)).toBeCloseTo(90)
  })

  it('checks both exterior comparisons in a reversed drawing and the three equatorial cases', () => {
    const configurations: Record<string, [number, number]>[] = [
      { A: [0.7, 1] },
      { A: [1.3, -1] },
      { A: [-1.7, -1], B: [0.9, -2.4], C: [0.9, 0.7] },
    ]
    for (const moved of configurations) {
      const { figure } = run('i16', 'plane', moved)
      expect(sizeOf(figure, 'MCN')).toBeCloseTo(sizeOf(figure, 'ABC')!)
      expect(sizeOf(figure, 'BCG')).toBeCloseTo(sizeOf(figure, 'ACD')!)
      expect(sizeOf(figure, 'ACD')).toBeGreaterThan(sizeOf(figure, 'BAC')!)
      expect(sizeOf(figure, 'ACD')).toBeGreaterThan(sizeOf(figure, 'ABC')!)
    }
    for (const [example, alpha] of [
      ['sixty', 60],
      ['ninety', 90],
      ['oneTwenty', 120],
    ] as const) {
      const { figure } = run('i16', 'sphere', {}, example)
      expect(sizeOf(figure, 'BAC')).toBeCloseTo(alpha)
      expect(sizeOf(figure, 'ABC')).toBeCloseTo(90)
      expect(sizeOf(figure, 'ACD')).toBeCloseTo(90)
    }
    expect(resolveAddress(load(), 'i16/proof/the-other')?.step?.show).toContain('CN')
  })
})

describe('the foundations review figures', () => {
  const sceneFor = (lesson: string, scene: string) =>
    load().lessons.get(lesson)!.def.scenes![scene]!
  const straight = (lesson: string, name: string, moved = {}, example?: string) => {
    const scene = sceneFor(lesson, name)
    const result = evaluate(E, scene, { ...defaultPositions(E, scene, example), ...moved })
    if (!result.ok) throw new Error(result.reason)
    return result
  }

  it('distinguishes all six fifth-postulate cases and restores a valid position after a move', () => {
    const sum = (figure: Figure<unknown>) => sizeOf(figure, 'RPQ')! + sizeOf(figure, 'PQS')!
    for (const [example, expected, side] of [
      ['below', '<', 1],
      ['rounded', '<', 1],
      ['equal', '=', undefined],
      ['above', '>', -1],
    ] as const) {
      const { figure, degenerate } = straight('foundations', 'fifth-postulate', {}, example)
      expect(degenerate).toBeUndefined()
      expect(compareThreshold(sum(figure), 180)).toBe(expected)
      const x = figure.get('X')
      if (side === undefined) expect(x).toBeUndefined()
      else {
        if (x?.kind !== 'point') throw new Error(`missing intersection for ${example}`)
        expect(Math.sign(x.at.x + 1.5)).toBe(side)
      }
      if (example === 'rounded') {
        expect(sum(figure).toFixed(2)).toBe('180.00')
        if (x?.kind !== 'point') throw new Error('missing distant intersection')
        expect(x.at.x).toBeCloseTo(49998.5, 3)
      }
    }

    for (const attempted of [point(-2.5, 0), point(-1.5, 0)]) {
      const { figure, degenerate } = straight('foundations', 'fifth-postulate', { R: attempted })
      expect(degenerate).toBeUndefined()
      expect(figure.get('R')).toMatchObject({ kind: 'point', at: point(1, 0) })
      expect(figure.get('X')).toMatchObject({ kind: 'point' })
      expect(compareThreshold(sum(figure), 180)).toBe('<')
    }
    const back = straight('foundations', 'fifth-postulate', { R: point(1, 1.5) })
    expect(compareThreshold(sum(back.figure), 180)).toBe('=')
    expect(back.figure.has('X')).toBe(false)
  })

  it('keeps all lengths at alignment or coincidence and leaves the undefined corner out', () => {
    for (const [B, lengths] of [
      [point(2, -1), [4, 0, 4]],
      [point(-2, 2), [0, 3, 3]],
      [point(-2, -1), [0, 0, 0]],
    ] as const) {
      const { figure, degenerate } = straight('space', 'right-triangle', { B })
      expect(degenerate).toBe('suspend-measures')
      expect(figure.has('AHB')).toBe(false)
      expect(['AH', 'HB', 'AB'].map((name) => sizeOf(figure, name))).toEqual(lengths)
    }
  })

  it('preserves free fractional motion in the taxi figure and distinguishes the two detours', () => {
    for (const [P, distance, relation] of [
      [point(1, 0.5), 1.5, '<'],
      [point(1.5, 0.5), 2, '='],
      [point(1.5, 1), 2.5, '>'],
    ] as const) {
      const { figure } = straight('space', 'taxicab-circle', { P })
      expect(figure.get('P')).toMatchObject({ kind: 'point', at: P })
      const total = sizeOf(figure, 'OH')! + sizeOf(figure, 'HP')!
      expect(total).toBe(distance)
      expect(compareThreshold(total, 2)).toBe(relation)
    }
    const streets = straight('space', 'streets', { B: point(-4, -2) }).figure
    expect(['AP', 'PQ', 'QB'].map((name) => sizeOf(streets, name))).toEqual([1, 1, 1])
    for (const example of ['halfway', 'nearby']) {
      const { figure } = straight('space', 'detour', {}, example)
      const direct = sizeOf(figure, 'AB')!
      const via = sizeOf(figure, 'AM')! + sizeOf(figure, 'MB')!
      expect(via.toFixed(2)).toBe(direct.toFixed(2))
      expect(compareThreshold(via, direct)).toBe(example === 'halfway' ? '=' : '>')
    }
  })

  it('checks a crossing, a doubled line and a diameter in the disk', () => {
    const scene = sceneFor('foundations', 'disk')
    const space = spaceOf(scene.space)
    const start = defaultPositions(space, scene)
    const show = (C: unknown) => {
      const result = evaluate(space, scene, { ...start, C })
      if (!result.ok) throw new Error(result.reason)
      return result.figure
    }
    const initial = show(start.C)
    expect(initial.has('X')).toBe(false)
    expect(initial.has('Y')).toBe(false)
    const crossing = show(start.A).get('X')
    if (crossing?.kind !== 'point') throw new Error('missing intersection at A')
    expect(space.distance(crossing.at, start.A)).toBeCloseTo(0, 10)
    const doubled = show(start.D)
    expect(doubled.get('m')).toEqual(doubled.get('n'))
    const diameter = show(space.fromScene([0, 0.7])).get('m')
    if (diameter?.kind !== 'line') throw new Error('missing diameter')
    expect(space.side(diameter.a, diameter.b, space.fromScene([0, 0]))).toBe(0)
  })

  it('keeps the metric and starting rules available through Consulta', () => {
    const content = load()
    const result = lookup(content, 'spazio metrico', 'it')[0]
    expect(result?.text).toContain(
      'Vale zero fra un punto e se stesso ed è positiva fra punti distinti',
    )
    expect(lookup(content, 'teorema', 'it').map((match) => match.address)).toContain(
      'foundations/definitions',
    )
    expect(resolveAddress(content, 'i1/proof/intersection')).toBeDefined()
  })
})

describe('the lesson on symmetries', () => {
  const scenes = load().lessons.get('symmetries')!.def.scenes!
  /** The lines that carry a figure onto itself: through its middle, and halfway between two of its corners */
  const axes = (scene: string, corners: string[]) => {
    const at = corners.map((n) => scenes[scene]!.points[n]!.at)
    const middle = [0, 1].map((i) => at.reduce((s, p) => s + p[i]!, 0) / at.length)
    const angles = at.map((p) => Math.atan2(p[1] - middle[1]!, p[0] - middle[0]!))
    const keeps = (axis: number) =>
      at.every((p) => {
        const [x, y] = [p[0] - middle[0]!, p[1] - middle[1]!]
        const [cos, sin] = [Math.cos(2 * axis), Math.sin(2 * axis)]
        const image = [middle[0]! + x * cos + y * sin, middle[1]! + x * sin - y * cos]
        return at.some((q) => Math.hypot(q[0] - image[0]!, q[1] - image[1]!) < 1e-9)
      })
    const found = angles.flatMap((a) => angles.map((b) => (a + b) / 2)).filter(keeps)
    // The same line at half a turn
    const lines = found.map((a) =>
      [Math.cos(2 * a).toFixed(6), Math.sin(2 * a).toFixed(6)].map(Number),
    )
    return new Set(lines.map(([c, s]) => `${c! + 0} ${s! + 0}`)).size
  }
  const corners = (scene: string, polygon: string) => {
    const def = scenes[scene]!.objects[polygon]!
    return 'polygon' in def ? def.polygon : []
  }

  it('counts the axes of the figures it draws as they are', () => {
    expect(axes('square', ['A', 'B', 'C', 'D'])).toBe(4)
    expect(axes('diagonal', corners('diagonal', 'rectangle'))).toBe(2)
    expect(
      ['triangle', 'rectangle', 'rhomboid', 'rhombus'].map((n) =>
        axes('shapes', corners('shapes', n)),
      ),
    ).toEqual([1, 2, 0, 2])
  })

  it('keeps the right-angle marker at Q and rejects collapsed figures', () => {
    const space = spaceOf('euclidean')
    const at = (name: string, moved: Record<string, { x: number; y: number }>) => {
      const scene = scenes[name]!
      return evaluate(space, scene, { ...defaultPositions(space, scene), ...moved })
    }

    for (const x of [-1, 1]) {
      const fold = at('fold', { A: { x: 1.1 * x, y: 1.8 }, B: { x, y: -1.8 } })
      if (!fold.ok) throw new Error(fold.reason)
      expect(fold.degenerate).toBeUndefined()
      expect(sizeOf(fold.figure, 'THB')).toBeCloseTo(90, 12)
      const triangle = at('isosceles', { B: { x, y: -1.2 } })
      expect(triangle).toMatchObject({ ok: true })
      if (triangle.ok) expect(triangle.degenerate).toBeUndefined()
    }

    expect(at('fold', { A: { x: -2, y: 0.5 } })).toMatchObject({
      ok: true,
      degenerate: 'keep-last-valid',
    })
    expect(at('isosceles', { A: { x: 0, y: -1.2 } })).toMatchObject({
      ok: true,
      degenerate: 'keep-last-valid',
    })
  })
})

describe('the lesson on measuring', () => {
  const { scenes, sections } = load().lessons.get('measuring')!.def
  const figureOf = (name: string, moved = {}) => {
    const space = spaceOf('euclidean')
    const at = { ...defaultPositions(space, scenes![name]!), ...moved }
    const e = evaluate(space, scenes![name]!, at)
    if (!e.ok) throw new Error(e.reason)
    return e.figure
  }
  const area = (figure: Figure<unknown>, name: string) => {
    const v = figure.get(name)
    return v?.kind === 'polygon' ? v.area : undefined
  }
  const outline = (figure: Figure<unknown>, name: string) => {
    const v = figure.get(name)
    if (v?.kind !== 'polygon') return undefined
    const next = (i: number) => v.vertices[(i + 1) % v.vertices.length]!
    return v.vertices.reduce(
      (sum: number, p, i) => sum + spaceOf('euclidean').distance(p, next(i)),
      0,
    )
  }

  it('has two equal segments that look otherwise, and the rugs it counts', () => {
    const tee = figureOf('tee')
    const length = (n: string) => {
      const v = tee.get(n)
      return v?.kind === 'segment' ? v.length : undefined
    }
    expect(length('AB')).toBeCloseTo(length('CD')!, 12)
    const rugs = figureOf('rugs')
    expect([area(rugs, 'rectangle'), outline(rugs, 'rectangle')]).toEqual([12, 14])
    expect([area(rugs, 'ell'), outline(rugs, 'ell')]).toEqual([11, 16])
  })

  it('carries CD to the oblique ray from A, whether E falls before, at or beyond B', () => {
    for (const [x, y, length] of [
      [1.5, 2, 2.5],
      [3, 4, 5],
      [4.5, 6, 7.5],
    ] as const) {
      const figure = figureOf('carry', {
        A: { x: 0, y: 0 },
        B: { x: 3, y: 4 },
        C: { x: 1, y: 0 },
        D: { x: 1, y: length },
      })
      expect(figure.get('E')).toMatchObject({ kind: 'point', at: { x, y } })
      expect(sizeOf(figure, 'AE')).toBeCloseTo(sizeOf(figure, 'CD')!, 12)
    }
  })

  it('encloses most grass with a square', () => {
    const field = (x: number) => area(figureOf('fence', { B: { x, y: 0 } }), 'field')!
    expect(field(1)).toBeCloseTo(5, 12)
    expect(field(3)).toBeCloseTo(9, 12)
    expect(field(3.5)).toBeCloseTo(8.75, 12)
    for (const x of [0.5, 2, 2.9, 3.1, 4, 5.5]) expect(field(x)).toBeLessThan(9)
  })

  it('measures an outside height and compares congruent and stretched positions on the slider', () => {
    const half = figureOf('half', { C: { x: 3, y: 1 } })
    expect(half.get('H')).toMatchObject({ kind: 'point', at: { x: 3, y: -1 } })
    expect(sizeOf(half, 'CH')).toBeCloseTo(2, 12)
    expect(sizeOf(half, 'CHT')).toBeCloseTo(90, 12)
    expect(area(half, 'ABC')).toBeCloseTo(3, 12)
    expect(area(half, 'ABDC')).toBeCloseTo(6, 12)

    const at = (x: number) => figureOf('sliding', { P: { x, y: 1 } })
    const reflected = at(0)
    expect(sizeOf(reflected, 'AP')).toBeCloseTo(sizeOf(reflected, 'BC')!, 12)
    expect(sizeOf(reflected, 'BP')).toBeCloseTo(sizeOf(reflected, 'AC')!, 12)
    expect(area(at(-1), 'ABP')).toBeCloseTo(3, 12)
    const beyond = at(2)
    expect(area(beyond, 'ABP')).toBeCloseTo(3, 12)
    expect(outline(beyond, 'ABP')).toBeGreaterThan(outline(beyond, 'ABC')!)
    expect(sections.find((s) => s.id === 'sliding')?.questions?.[0]?.reveal).toBe('measures')
  })

  it('marks equal areas with the first pattern', () => {
    const lesson = load().lessons.get('measuring')!
    const cut = sections.find((s) => s.id === 'cut')!
    expect(visualState(lesson, cut)!.classes).toEqual([
      { members: ['piece', 'moved'], mark: { kind: 'pattern', count: 1 } },
    ])
  })

  it('refuses an area compared with a length, and "longest" among areas', () => {
    const after = (from: string, to: string) =>
      problemsAfter((f) => {
        const l = f.lessons.find((x) => x.yaml.path.includes('measuring/'))!
        l.yaml.text = edit(l.yaml.text, from, to)
      }).map((p) => p.message)
    expect(after('equal: [whole, rectangle]', 'equal: [whole, AB]')).toContain(
      'a measure compares polygons with segments',
    )
    expect(after('equal: [[piece, moved]]', 'equal: [[piece, AB]]')).toContain(
      'a class of equal objects mixes polygons and segments',
    )
    expect(after('is: largest', 'is: longest')).toContain(
      'ell is a polygon: "longest" compares segments',
    )
  })
})

describe('the lesson on Pythagoras', () => {
  const lesson = load().lessons.get('i47')!
  const scene = lesson.def.scenes!.frame!
  const space = spaceOf('euclidean')

  it.each([
    [3, 25, 9, 16],
    [3.5, 24.5, 12.25, 12.25],
    [4, 25, 16, 9],
  ])(
    'keeps the uncovered area when the pieces at P = %s are rearranged',
    (x, hole, small, large) => {
      const result = evaluate(E, scene, { ...defaultPositions(E, scene), P: point(x, 0) })
      if (!result.ok) throw new Error(result.reason)
      expect(sizeOf(result.figure, 'hole')).toBeCloseTo(hole)
      expect(sizeOf(result.figure, 'small')).toBeCloseTo(small)
      expect(sizeOf(result.figure, 'large')).toBeCloseTo(large)
    },
  )

  it('keeps both area correspondences on direct proof steps with equal or unequal legs', () => {
    const proof = lesson.def.sections.find((s) => s.id === 'proof')!
    const euclid = lesson.def.scenes!.euclid!
    const right = visualState(
      lesson,
      proof,
      proof.steps!.find((s) => s.id === 'right-side')!,
    )!
    expect(right.visible).toEqual(expect.arrayContaining(['CE', 'CK', 'AL', 'AH', 'onAC', 'partC']))
    expect(right.classes.map((c) => c.members)).toContainEqual(['onAC', 'partC'])
    const positions = defaultPositions(E, euclid)
    for (const [B, C] of [
      [positions.B!, positions.C!],
      [point(-1.2, -1.6), point(0.72, -0.54)],
      [point(-0.9, -1.2), point(1.2, -0.9)],
    ]) {
      const result = evaluate(E, euclid, { ...positions, B, C })
      if (!result.ok) throw new Error(result.reason)
      const area = (id: string) => sizeOf(result.figure, id)!
      expect(2 * area('ABD')).toBeCloseTo(area('partB'))
      expect(2 * area('FBC')).toBeCloseTo(area('onAB'))
      expect(2 * area('ACE')).toBeCloseTo(area('partC'))
      expect(2 * area('KCB')).toBeCloseTo(area('onAC'))
      expect(area('partB')).toBeCloseTo(area('onAB'))
      expect(area('partC')).toBeCloseTo(area('onAC'))
    }
  })

  it('slides the triangles of the frame, without turning or stretching them', () => {
    const e = evaluate(space, scene, defaultPositions(space, scene))
    if (!e.ok) throw new Error(e.reason)
    const corners = (n: string) => {
      const v = e.figure.get(n)
      if (v?.kind !== 'polygon') throw new Error(`${n} is no polygon`)
      return v.vertices as { x: number; y: number }[]
    }
    for (const n of ['2', '3', '4']) {
      const [from, to] = [corners(`t${n}`), corners(`n${n}`)]
      const steps = from.map((p, i) => [to[i]!.x - p.x, to[i]!.y - p.y])
      for (const s of steps) {
        expect(s[0]).toBeCloseTo(steps[0]![0]!, 9)
        expect(s[1]).toBeCloseTo(steps[0]![1]!, 9)
      }
    }
  })

  it('may name what is only measured, but not what is nowhere', () => {
    const after = (from: string, to: string) =>
      problemsAfter((f) => {
        const l = f.lessons.find((x) => x.yaml.path.includes('i47/'))!
        l.yaml.text = edit(l.yaml.text, from, to)
      }).map((p) => p.message)
    const two = 'small: a², large: b²'
    expect(after(two, `${two}, border: d²`)).toEqual(['border is not in scene "frame"'])
    expect(after(two, `${two}, t2: d²`)).toEqual([
      't2 has a label but is not shown: add it to show',
    ])
  })
})

describe('the converse of Pythagoras and the angle in a semicircle', () => {
  it('requires an exact answer and constructs the hinge square externally in either orientation', () => {
    const { def } = load().lessons.get('i48')!
    const hinge = def.scenes!.hinge!
    const question = def.sections.find((s) => s.id === 'open-and-close')!.questions![0]!
    if (!('number' in question)) throw new Error('Expected the exact angle question')
    expect(question.reveal).toBe('measures')
    expect([88, 90, 92].map((n) => judgeNumber(question, {}, n).correct)).toEqual([
      false,
      true,
      false,
    ])
    const positions = defaultPositions(E, hinge)
    const draw = (C: typeof positions.C) => evaluate(E, hinge, { ...positions, C: C! })
    const aligned = draw(point(3, 0))
    expect(aligned).toMatchObject({ ok: true, degenerate: 'keep-last-valid' })
    for (const orientation of [1, -1]) {
      const result = draw(point(0, 3 * orientation))
      if (!result.ok) throw new Error(result.reason)
      const { figure } = result
      const at = (id: string) => {
        const value = figure.get(id)
        if (value?.kind !== 'point') throw new Error(`Missing point ${id}`)
        return value.at
      }
      const side = (id: string) => E.side(at('B'), at('C'), at(id))
      expect(side('A') * side('D')).toBeLessThan(0)
      expect(side('A') * side('E')).toBeLessThan(0)
      expect(sizeOf(figure, 'onBC')).toBeCloseTo(25)
    }
    const almostRight = 89.999 * (Math.PI / 180)
    const rounded = draw(point(3 * Math.cos(almostRight), 3 * Math.sin(almostRight)))
    if (!rounded.ok) throw new Error(rounded.reason)
    expect(sizeOf(rounded.figure, 'onBC')).not.toBe(25)
    expect(sizeOf(rounded.figure, 'onBC')?.toFixed(2)).toBe('25.00')
  })

  it('shows DAC as the constructed right angle after a half turn of the proof', () => {
    const { def } = load().lessons.get('i48')!
    const scene = def.scenes!.proof!
    const proof = def.sections.find((s) => s.id === 'proof')!
    for (const step of proof.steps!.slice(0, -1)) {
      expect(step.show).toContain('DAC')
      expect(step.show).not.toContain('found')
    }
    const result = evaluate(E, scene, { A: point(1.1, 0), C: point(-0.9, 0), D: point(1.1, 1.5) })
    if (!result.ok) throw new Error(result.reason)
    expect(sizeOf(result.figure, 'DAC')).toBeCloseTo(90)
    expect(sizeOf(result.figure, 'BC')).toBeCloseTo(2.5)
    expect(sizeOf(result.figure, 'DC')).toBeCloseTo(2.5)
  })

  it('blocks both endpoints of each paper corner but allows coincident diameter lines', () => {
    const plate = load().lessons.get('iii31')!.def.scenes!.plate!
    const positions = defaultPositions(E, plate)
    for (const [corner, exit, angle] of [
      ['P', 'X', 'XPY'],
      ['Q', 'Z', 'ZQW'],
    ] as const) {
      const { x, y } = positions[exit]!
      for (const sign of [1, -1]) {
        const invalid = evaluate(E, plate, { ...positions, [corner]: point(sign * x, sign * y) })
        expect(invalid).toMatchObject({ ok: true, degenerate: 'keep-last-valid' })
        if (invalid.ok) expect(invalid.figure.has(angle)).toBe(false)
      }
    }
    const draw = (Z: NonNullable<typeof positions.Z>) => {
      const result = evaluate(E, plate, { ...positions, Z })
      if (!result.ok) throw new Error(result.reason)
      expect(result.degenerate).toBeUndefined()
      expect(sizeOf(result.figure, 'XPY')).toBeCloseTo(90)
      expect(sizeOf(result.figure, 'ZQW')).toBeCloseTo(90)
      return result.figure
    }
    const { x, y } = positions.X!
    expect(draw(point(x, y)).has('M')).toBe(false)
    expect(draw(point(-x, -y)).has('M')).toBe(false)
    const meeting = draw(positions.Z!).get('M')
    if (meeting?.kind !== 'point') throw new Error('Distinct diameters must meet')
    expect(E.distance(meeting.at, point(0, 0))).toBeCloseTo(0)
  })

  it('keeps the III.31 prediction movable and the lookup statement immediately available', () => {
    const content = load()
    const { def } = content.lessons.get('iii31')!
    const running = def.sections.find((s) => s.id === 'running-point')!
    expect(running.questions?.[0]?.reveal).toBe('measures')
    expect(running.show).toContain('BAC')
    expect(running.show).not.toContain('right')
    const result = lookup(content, 'III.31', 'it')[0]
    expect(result).toMatchObject({ address: 'iii31/statement' })
    expect(result?.text).toContain('distinto dai due estremi')
    const scene = def.scenes!.circle!
    const positions = defaultPositions(E, scene)
    for (const end of [positions.B!, positions.C!]) {
      expect(evaluate(E, scene, { ...positions, A: end })).toMatchObject({
        ok: true,
        degenerate: 'keep-last-valid',
      })
    }
    expect(lookup(content, 'terna pitagorica', 'it')[0]?.text).toContain('interi positivi')
  })

  it('distinguishes inside, on and outside the circle for the same diameter', () => {
    const scene = load().lessons.get('iii31')!.def.scenes!.depth!
    const result = evaluate(E, scene, { ...defaultPositions(E, scene), A: point(0, 2) })
    if (!result.ok) throw new Error(result.reason)
    expect(sizeOf(result.figure, 'BGC')).toBeCloseTo(116.565)
    expect(sizeOf(result.figure, 'BAC')).toBeCloseTo(90)
    expect(sizeOf(result.figure, 'BHC')).toBeCloseTo(63.435)
  })
})

describe('goniometry review examples', () => {
  const sceneFor = (lesson: string, scene: string) =>
    load().lessons.get(lesson)!.def.scenes![scene]!
  const onCircle = (degrees: number) => {
    const radians = (degrees * Math.PI) / 180
    return point(Math.cos(radians), Math.sin(radians))
  }
  const draw = (
    scene: ReturnType<typeof sceneFor>,
    positions: Record<string, ReturnType<typeof point>> = {},
  ) => {
    const result = evaluate(E, scene, { ...defaultPositions(E, scene), ...positions })
    if (!result.ok || result.degenerate) throw new Error('Expected a valid Euclidean figure')
    return result.figure
  }
  const at = (figure: Figure<ReturnType<typeof point>>, id: string) => {
    const value = figure.get(id)
    if (value?.kind !== 'point') throw new Error(`Missing point ${id}`)
    return value.at
  }

  it.each([
    [30, 75, Math.sqrt(2 - Math.sqrt(2)), -Math.SQRT1_2],
    [330, 30, 1, -Math.sqrt(3) / 2],
    [215, 35, 2, 0],
    [35, 35, 0, 0],
  ])(
    'keeps the chord under rotation from %s° and %s°, including collapsed triangles',
    (alpha, beta, chord, y) => {
      const figure = draw(sceneFor('angle-sum', 'chord'), { P: onCircle(alpha), Q: onCircle(beta) })
      expect(sizeOf(figure, 'PQ')).toBeCloseTo(chord, 9)
      expect(sizeOf(figure, 'ER')).toBeCloseTo(chord, 9)
      // At opposite ends the rotated point is on the horizontal axis.
      expect(at(figure, 'R').y).toBeCloseTo(y, 9)
      const lesson = load().lessons.get('angle-sum')!
      const proof = lesson.def.sections.find((s) => s.id === 'proof')!
      const again = proof.steps!.find((s) => s.id === 'again')!
      expect(visualState(lesson, proof, again)?.visible).not.toContain('EOR')
    },
  )

  it('distinguishes the negative final ordinate from the length and accepts only the rounded hundredth', () => {
    const figure = draw(sceneFor('angle-sum', 'sum'), { P: onCircle(150), Q: onCircle(45) })
    expect(at(figure, 'S').y).toBeCloseTo(-0.258819045, 9)
    expect(sizeOf(figure, 'FS')).toBeCloseTo(0.258819045, 9)
    const lesson = load().lessons.get('angle-sum')!
    const question = lesson.def.sections.find((s) => s.id === 'two-clicks')!.questions![0]!
    if (!('number' in question)) throw new Error('Expected the rounded numerical question')
    const verdicts = ['0,96', '0,97', '0.97', '0,98'].map(
      (reply) => judgeNumber(question, {}, parseReply(reply)!).correct,
    )
    expect(verdicts).toEqual([false, true, true, false])
    expect(lookup(load(), 'seno della differenza', 'it')[0]).toMatchObject({
      address: 'angle-sum/others',
      text: expect.stringContaining('sin α cos β − cos α sin β'),
    })
  })

  it('keeps both vertical mirror extrema fixed and preserves signs in the diagonal', () => {
    const mirrors = sceneFor('unit-circle', 'mirrors')
    for (const degrees of [90, 270]) {
      const figure = draw(mirrors, { P: onCircle(degrees) })
      expect(E.distance(at(figure, 'P'), at(figure, 'Q'))).toBeCloseTo(0, 9)
    }
    const reflected = draw(mirrors, { P: onCircle(220) })
    expect(sizeOf(reflected, 'EOQ')).toBeCloseTo(320, 9)
    const diagonal = draw(sceneFor('unit-circle', 'diagonal'), { P: onCircle(150) })
    expect(at(diagonal, 'Q').x).toBeCloseTo(0.5, 9)
    expect(at(diagonal, 'Q').y).toBeCloseTo(-Math.sqrt(3) / 2, 9)
    expect(sizeOf(diagonal, 'OK')).toBeCloseTo(Math.sqrt(3) / 2, 9)
    const sixty = draw(sceneFor('unit-circle', 'sixty'))
    expect(sizeOf(sixty, 'OH')).toBeCloseTo(0.5, 9)
    expect(sizeOf(sixty, 'HE')).toBeCloseTo(0.5, 9)
    expect(sizeOf(sixty, 'HP')).toBeCloseTo(Math.sqrt(3) / 2, 9)
  })

  it('reaches half steps in the first Cartesian frame and keeps integer snapping in the circle search', () => {
    const place = sceneFor('coordinates', 'place')
    const initial = defaultPositions(E, place).P!
    const step = place.points.P!.step!
    expect(at(draw(place, { P: point(initial.x + step, initial.y) }), 'P')).toEqual(point(4.5, 2))
    expect(at(draw(place, { P: point(4.42, 2.08) }), 'P')).toEqual(point(4.5, 2))
    expect(at(draw(place, { P: point(0, 0) }), 'P')).toEqual(point(0, 0))
    const rule = sceneFor('coordinates', 'rule')
    expect(at(draw(rule, { P: point(4.5, 2) }), 'P')).toEqual(point(5, 2))
    const lattice = Array.from({ length: 11 }, (_, i) => i - 5)
    const boundary = lattice.flatMap((x) =>
      lattice.filter((y) => sizeOf(draw(rule, { P: point(x, y) }), 'OP') === 5),
    )
    expect(boundary).toHaveLength(12)
  })

  it('preserves distance when reversing the Cartesian displacement and handles aligned points', () => {
    const scene = sceneFor('coordinates', 'two')
    const A = point(-2, -1)
    const B = point(2, 2)
    expect(sizeOf(draw(scene, { A, B }), 'AB')).toBe(5)
    expect(sizeOf(draw(scene, { A: B, B: A }), 'AB')).toBe(5)
    for (const [end, length] of [
      [point(-2, 2), 3],
      [point(2, -1), 4],
    ] as const) {
      const figure = draw(scene, { A, B: end })
      expect(sizeOf(figure, 'AB')).toBe(length)
      expect(figure.has('AHB')).toBe(false)
    }
    expect(evaluate(E, scene, { A, B: A })).toMatchObject({ degenerate: 'keep-last-valid' })
    expect(lookup(load(), 'distanza fra due punti', 'it')[0]?.address).toBe('space/plane')
    expect(lookup(load(), 'formula della distanza', 'it')[0]?.address).toBe('coordinates/distance')
  })

  it('preserves both ends of a full turn in the graph and keeps a zero-amplitude wave flat', () => {
    const scene = sceneFor('waves', 'drawing')
    const first = draw(withCounts(scene, { t: 0 }))
    const last = draw(withCounts(scene, { t: 360 }))
    expect(E.distance(at(first, 'P'), at(last, 'P'))).toBeCloseTo(0, 9)
    expect(at(first, 'Q').x).toBe(0)
    expect(at(last, 'Q').x).toBe(4)
    const low = draw(withCounts(scene, { t: 270 }))
    expect(at(low, 'Q').y).toBeCloseTo(-1, 9)
    expect(sizeOf(low, 'FQ')).toBeCloseTo(1, 9)
    const parts = sceneFor('waves', 'parts')
    const graph = (h: number, T: number, s: number) => {
      const changed = draw(withCounts(parts, { h, T, s })).get('changed')
      if (changed?.kind !== 'graph') throw new Error('Expected wave')
      return changed
    }
    for (const t of [0, 45, 90, 135, 180, 270, 360]) {
      expect(graph(0, 360, 0).at(t).y).toBeCloseTo(0, 9)
      expect(graph(0, 180, 90).at(t).y).toBeCloseTo(0, 9)
    }
    expect(graph(10, 360, 90).at(0).y).toBeCloseTo(-1, 9)
    expect(graph(10, 180, 90).at(0).y).toBeCloseTo(0, 9)
    expect(graph(20, 180, 0).at(45).y).toBeCloseTo(2, 9)
    expect(graph(20, 180, 0).at(135).y).toBeCloseTo(-2, 9)
    expect(lookup(load(), 'frequenza', 'it')[0]?.address).toBe('waves/sound')
  })
})

describe('similarity review examples', () => {
  const lesson = (id: string) => load().lessons.get(id)!.def
  const draw = (scene: NonNullable<ReturnType<typeof lesson>['scenes']>[string], moves = {}) => {
    const result = evaluate(E, scene, { ...defaultPositions(E, scene), ...moves })
    if (!result.ok || result.degenerate) throw new Error('Expected a valid Euclidean figure')
    return result.figure
  }
  const at = (figure: Figure<ReturnType<typeof point>>, id: string) => {
    const value = figure.get(id)
    if (value?.kind !== 'point') throw new Error(`Missing point ${id}`)
    return value.at
  }
  const ratio = (figure: Figure<unknown>, a: string, b: string) =>
    sizeOf(figure, a)! / sizeOf(figure, b)!

  it('scales lengths and areas with the original kept as the reference', () => {
    const { grow, tiles, copies } = lesson('similarity').scenes!
    for (const k of [0.5, 1, 2.5]) {
      const scene = withCounts(grow!, { k: 10 * k })
      const first = draw(scene)
      const changed = draw(scene, { C: point(0.2, -3) })
      for (const figure of [first, changed]) {
        expect(ratio(figure, 'DE', 'AB')).toBeCloseTo(k)
        expect(ratio(figure, 'EF', 'BC')).toBeCloseTo(k)
        expect(ratio(figure, 'DF', 'AC')).toBeCloseTo(k)
      }
      expect(sizeOf(first, 'BC')).not.toBeCloseTo(sizeOf(changed, 'BC')!)
      expect(ratio(first, 'AB', 'DE')).toBeCloseTo(1 / k)
      const rectangles = draw(withCounts(tiles!, { k: 10 * k }))
      expect(sizeOf(rectangles, 'large')).toBeCloseTo(2 * k ** 2)
    }
    const reflected = draw(copies!, { C: point(0.2, -3) })
    for (const copy of ['ABC', 'BDM', 'CME', 'BCM']) {
      expect(sizeOf(reflected, copy)).toBeCloseTo(1.98)
    }
    expect(sizeOf(reflected, 'ADE')).toBeCloseTo(7.92)
  })

  it('retrieves the reference quantity, ordered ratios and irrationality directly', () => {
    const address = (q: string) => lookup(load(), q, 'it')[0]?.address
    expect(address('rapporto')).toBe('similarity/sides')
    expect(address('scala')).toBe('similarity/map')
    expect(address('proporzione')).toBe('vi2/no-common-unit')
    expect(address('VI.19')).toBe('similarity/area')
    expect(lookup(load(), 'irrazionale', 'it')[0]?.text).toContain('frazione di interi')
  })

  it('covers an isosceles cut, equal slices and both placements of the paper strip', () => {
    const { cut, notebook, slices } = lesson('vi2').scenes!
    const figure = draw(cut!, { A: point(2.2, 3), D: point(1.1, 1.5) })
    for (const name of ['DB', 'AE', 'EC']) expect(ratio(figure, name, 'AD')).toBeCloseTo(1)
    for (const name of ['ADE', 'BDE', 'CDE']) expect(sizeOf(figure, name)).toBeCloseTo(1.65)
    const symmetric = draw(slices!, { A: point(1, 3) })
    const reflect = E.reflection(point(1, 0), point(1, 3))
    expect(E.distance(E.apply(reflect, at(symmetric, 'B')), at(symmetric, 'D'))).toBeCloseTo(0)
    for (const bx of [1.4, 4.6]) {
      const strip = draw(notebook!, { A: point(1.4, 4), B: point(bx, 0) })
      expect(at(strip, 'B').x).toBeCloseTo(bx)
      for (const piece of ['PQ', 'QR', 'RB']) expect(ratio(strip, piece, 'AP')).toBeCloseTo(1)
    }
    // Both ratios use the segment next to A as the first term.
    expect(2 / 1).toBe(6 / 3)
    expect(2 / 1).not.toBe(3 / 6)
  })

  it('distinguishes all three exact outcomes even when the displayed multiples round alike', () => {
    const scene = lesson('vi2').scenes!.multiples!
    for (const [d, sign] of [
      [1.4999, -1],
      [1.5, 0],
      [1.5001, 1],
    ] as const) {
      const figure = draw(scene, { D: point(d, 0) })
      const comparison = (a: string, b: string) => sizeOf(figure, a)! - sizeOf(figure, b)!
      const signOf = (n: number) => (Math.abs(n) < 1e-9 ? 0 : Math.sign(n))
      expect(signOf(comparison('CL', 'HC'))).toBe(sign)
      expect(signOf(comparison('ACL', 'AHC'))).toBe(sign)
      expect(sizeOf(figure, 'CL')?.toFixed(2)).toBe('3.00')
      expect(sizeOf(figure, 'ACL')?.toFixed(2)).toBe('3.60')
    }
  })

  it('obtains both nested placements from one length and an interior parallel', () => {
    const pair = lesson('vi4').scenes!.pair!
    const { E0, F0 } = pair.objects
    if (!E0 || !F0 || !('along' in E0) || !('along' in F0)) throw new Error('Expected model sides')
    const by = (times: number) => ({
      ...pair,
      objects: {
        ...pair.objects,
        E0: { along: { ...E0.along, times } },
        F0: { along: { ...F0.along, times } },
      },
    })
    const equilateral = { A: point(0, 0), B: point(6, 0), C: point(3, 3 * Math.sqrt(3)) }
    const inner = draw(by(2 / 3), equilateral)
    for (const [a, b] of [
      ['AB', 'DE'],
      ['AC', 'DF'],
      ['BC', 'EF'],
      ['AB', 'AG'],
      ['BC', 'BN'],
    ] as const)
      expect(ratio(inner, a, b)).toBeCloseTo(1.5)
    for (const [placed, given] of [
      ['AG', 'DE'],
      ['AH', 'DF'],
      ['BM', 'DE'],
      ['BN', 'EF'],
    ] as const)
      expect(ratio(inner, placed, given)).toBeCloseTo(1)
    expect(ratio(draw(by(1)), 'AB', 'DE')).toBeCloseTo(1)
    expect(ratio(draw(by(1.5)), 'DE', 'AB')).toBeCloseTo(1.5)
  })

  it('uses exterior squares above or below the axis and preserves both correspondence cases', () => {
    const { altitude, squares, built, shadow } = lesson('vi4').scenes!
    for (const y of [2.4, -2.4]) {
      const figure = draw(squares!, { A: point(1.8, y) })
      for (const [a, b, opposition, vertex] of [
        ['B', 'C', 'A', 'P'],
        ['A', 'B', 'C', 'R'],
        ['A', 'C', 'B', 'U'],
      ] as const) {
        const side = (name: string) => E.side(at(figure, a), at(figure, b), at(figure, name))
        expect(side(opposition) * side(vertex)).toBeLessThan(0)
      }
      expect(sizeOf(figure, 'partB')).toBeCloseTo(9)
      expect(sizeOf(figure, 'partC')).toBeCloseTo(16)
      expect(sizeOf(figure, 'onBC')).toBeCloseTo(25)
    }
    for (const A of [point(0, 0), point(5, 0)]) {
      expect(evaluate(E, squares!, { ...defaultPositions(E, squares!), A })).toMatchObject({
        degenerate: 'keep-last-valid',
      })
    }
    const isosceles = draw(altitude!, { A: point(2.5, 2.5) })
    for (const name of ['BD', 'DC', 'AD']) expect(sizeOf(isosceles, name)).toBeCloseTo(2.5)
    for (const y of [1.9, -1.9]) {
      const figure = draw(built!, { A: point(0.9, y) })
      expect(at(figure, 'G').y * at(figure, 'D').y).toBeLessThan(0)
      expect(ratio(figure, 'EG', 'DE')).toBeCloseTo(1)
    }
    expect(sizeOf(draw(shadow!, { P: point(3, 0) }), 'SW')).toBeCloseTo(0.75)
    expect(Math.hypot(5, 5)).toBeCloseTo(5 * Math.sqrt(2))
  })

  it('keeps the fixed-unit descent after rotating the square', () => {
    const scene = lesson('diagonal').scenes!.fold!
    const positions = { A: point(0, 0), B: point(-4, 0) }
    const figure = draw(scene, positions)
    expect(at(figure, 'C')).toMatchObject({ x: expect.closeTo(-4), y: expect.closeTo(-4) })
    expect(sizeOf(figure, 'CF')).toBeCloseTo(4 * (Math.sqrt(2) - 1))
    expect(sizeOf(figure, 'CF')).toBeCloseTo(sizeOf(figure, 'BE')!)
    expect(sizeOf(figure, 'CE')).toBeCloseTo(4 * (2 - Math.sqrt(2)))
    expect(sizeOf(figure, 'CH')!).toBeLessThan(sizeOf(figure, 'CF')! / 2)
    expect(evaluate(E, scene, { A: positions.A, B: positions.A })).toMatchObject({
      degenerate: 'keep-last-valid',
    })
  })

  it('checks inner regularity and the normalised compass construction after rotating and resizing', () => {
    const { circle, star } = lesson('pentagon').scenes!
    for (const A of [point(0, 2.4), point(3, 0)]) {
      const figure = draw(circle!, { A })
      expect(ratio(figure, 'ON', 'OA')).toBeCloseTo((Math.sqrt(5) - 1) / 2)
      expect(sizeOf(figure, 'NOB')).toBeCloseTo(72)
      const inner = draw(star!, { A })
      const corners = ['P', 'Q', 'R', 'S', 'T'].map((id) => at(inner, id))
      for (const [i, corner] of corners.entries()) {
        expect(E.distance(corner, corners[(i + 1) % 5]!)).toBeCloseTo(sizeOf(inner, 'PQ')!)
        const toward = (p: typeof corner) => Math.atan2(p.y - corner.y, p.x - corner.x)
        const turn = toward(corners[(i + 1) % 5]!) - toward(corners[(i + 4) % 5]!)
        expect(Math.cos(turn)).toBeCloseTo(Math.cos((108 * Math.PI) / 180))
      }
      expect(ratio(inner, 'RP', 'AP')).toBeCloseTo(1)
      expect(sizeOf(inner, 'PQ')!).toBeLessThan(sizeOf(inner, 'AB')! / 2)
    }
  })

  it('requires all six compass moves and accepts only the requested rounded pentagon length', () => {
    const def = lesson('pentagon')
    const section = def.sections.find((s) => s.id === 'build-it')!
    const task = section.questions![0]!
    if (!('build' in task)) throw new Error('Expected the pentagon construction')
    const scene = def.scenes!.given!
    const shown = [...namesShown(scene, section)].filter((name) => !section.quiet?.includes(name))
    const ground = { scene, shown }
    for (const moves of [task.way, [...task.way.slice(0, 4), task.way[5]!, task.way[4]!]]) {
      const five = drawingOf(E, ground, moves.slice(0, 5))!
      expect(judgeConstruction(E, ground, five, task.goal).done).toBe(false)
      const complete = drawingOf(E, ground, moves)!
      expect(foundLast(complete)).not.toContain('A')
      expect(judgeConstruction(E, ground, complete, task.goal).done).toBe(true)
    }
    const answer = def.sections.find((s) => s.id === 'flowerbed')!.questions![0]!
    if (!('number' in answer)) throw new Error('Expected the rounded length task')
    expect(
      [4.83, 4.84, 4.85, 4.86, 4.87].filter((n) => judgeNumber(answer, {}, n).correct),
    ).toEqual([4.85])
  })
})

describe('a question to touch', () => {
  const q = {
    id: 'q',
    touch: ['a', 'b', 'c'],
    answer: 'a',
    is: 'longest' as const,
  }
  const sides = (a: number, b: number, c: number) =>
    new Map(
      Object.entries({ a, b, c }).map(([n, length]) => [
        n,
        { kind: 'segment' as const, from: 0, to: 0, length },
      ]),
    )

  it('is judged on the figure as it is now', () => {
    expect(rightTouch(q, sides(3, 2, 1))).toBe('a')
    expect(rightTouch(q, sides(1, 2, 3))).toBe('c')
    expect(rightTouch({ ...q, is: 'shortest' }, sides(3, 2, 1))).toBe('c')
    // A tie goes to the one written
    expect(rightTouch(q, sides(2, 2, 2))).toBe('a')
    expect(rightTouch({ ...q, is: undefined }, sides(1, 2, 3))).toBe('a')
  })

  it('compares areas too', () => {
    const areas = new Map(
      Object.entries({ a: 2, b: 3, c: 1 }).map(([n, area]) => [
        n,
        { kind: 'polygon' as const, vertices: [], area },
      ]),
    )
    expect(rightTouch({ ...q, is: 'largest' }, areas)).toBe('b')
    expect(rightTouch({ ...q, is: 'smallest' }, areas)).toBe('c')
  })
})
