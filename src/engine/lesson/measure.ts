// Checking the measurable claims of a lesson on many random figures. A passing check is
// evidence against a content mistake, not a proof: the proof is the text of the steps.

import { seededRandom } from '../random.ts'
import { parseIdentity, type Formula } from './formula.ts'
import type { Lesson } from './load.ts'
import { rightTouch } from './question.ts'
import {
  amountOf,
  defaultPositions,
  evaluate,
  kindsOf,
  sizeOf,
  spaceOf,
  withCounts,
  type Figure,
} from './scene.ts'
import type { MeasureDef, SceneDef } from './schema.ts'
import { onRing } from '../space/conic.ts'
import { angleOfRegular, countOf } from '../space/polyhedron.ts'
import { add, solid } from '../space/solid.ts'
import { line, type Space } from '../space/space.ts'
import type { Vec3 } from '../space/vec3.ts'

export interface MeasureReport {
  /** "section proof › step radii-a › measure #1" */
  where: string
  scene: string
  claim: string
  status: 'passed' | 'failed'
  figures: number
  /** Random figures left out: flat, or where the construction cannot be carried out (I.1 on the sphere beyond 120°) */
  skipped: number
  /** The first figure where the claim failed, with the values read */
  counterexample?: string
}

const RELATIVE_TOLERANCE = 1e-9

/** Whether a measure claims something, and does not only show values */
export const claims = (m: MeasureDef): m is Exclude<Claim, { right: string }> =>
  !('values' in m || 'curvature' in m || 'coordinates' in m || 'read' in m || 'around' in m)

/** Points in a row and lines through one point: said in words under the figure */
export const sayings = (
  m: MeasureDef,
): m is Extract<MeasureDef, { aligned: string[] } | { concurrent: string[] }> =>
  'aligned' in m || 'concurrent' in m

/** What is counted on a solid, or summed around a corner: no names of lengths, angles or areas */
export const ofSolid = (
  m: MeasureDef,
): m is Extract<MeasureDef, { counted: string } | { around: string }> =>
  'counted' in m || 'around' in m

/**
 * The value of a formula on a figure: undefined when something it reads is missing. On the sphere a
 * length is the angle at the centre, in degrees, as the reader shows it: it has a sine of its own
 */
export function valueIn(
  formula: Formula,
  scene: SceneDef,
  figure: Figure<unknown>,
): number | undefined {
  const space = spaceOf(scene.space)
  const inDegrees = scene.space === 'sphere' && !scene.earth && scene.radius === undefined
  const value = formula.value((name, coordinate) => {
    const v = figure.get(name)
    if (coordinate)
      return v?.kind === 'point' ? space.toScene(v.at)[coordinate === 'x' ? 0 : 1] : NaN
    const size = sizeOf(figure, name)
    if (inDegrees && size !== undefined && (v?.kind === 'segment' || v?.kind === 'road'))
      return (size * 180) / Math.PI
    return size ?? amountOf(scene, name) ?? NaN
  })
  return Number.isFinite(value) ? value : undefined
}

export function checkMeasures(lesson: Lesson, runs = 1000, seed = 1): MeasureReport[] {
  const reports: MeasureReport[] = []
  for (const section of lesson.def.sections) {
    const sceneOf = (m: MeasureDef) => m.scene ?? section.scene ?? section.scenes?.[0]
    const all: { where: string; m: MeasureDef }[] = [
      ...(section.measure ?? []).map((m, i) => ({
        where: `section ${section.id} › measure #${i + 1}`,
        m,
      })),
      ...(section.steps ?? []).flatMap((st) =>
        (st.measure ?? []).map((m, i) => ({
          where: `section ${section.id} › step ${st.id} › measure #${i + 1}`,
          m,
        })),
      ),
    ]
    for (const { where, m } of all) {
      if (!claims(m)) continue // shown to the reader, with no claim to check
      const sceneName = sceneOf(m)!
      const scene = lesson.def.scenes![sceneName]!
      // Points the reader cannot move stay where they are written: with none to move, one figure is all there is
      const moves = Boolean(scene.counts) || Object.values(scene.points).some((p) => p.movable)
      reports.push(checkOne(where, sceneName, scene, m, moves ? runs : 1, seed))
    }
  }
  // What a scene claims by itself: an angle said to be right is, on every figure
  for (const [name, scene] of Object.entries(lesson.def.scenes ?? {})) {
    if (lesson.def.views?.[name]) continue // the scene it is a view of says it
    const moves = Object.values(scene.points).some((p) => p.movable)
    for (const [object, def] of Object.entries(scene.objects))
      if ('angle' in def && def.right)
        reports.push(
          checkOne(`scene ${name}`, name, scene, { right: object }, moves ? runs : 1, seed),
        )
  }
  // And a question to touch has one right answer on the figure written
  for (const section of lesson.def.sections)
    for (const q of section.questions ?? []) {
      if (!('touch' in q) || !q.is) continue
      const scene = lesson.def.scenes![section.scene!]!
      const space = spaceOf(scene.space)
      const e = evaluate(space, scene, defaultPositions(space, scene))
      const right = e.ok ? rightTouch(q, e.figure) : undefined
      reports.push({
        where: `question ${q.id}`,
        scene: section.scene!,
        claim: `${q.answer} is the ${q.is}${q.is === 'right' ? ' one' : ''}`,
        status: right === q.answer ? 'passed' : 'failed',
        figures: 1,
        skipped: 0,
        ...(right === q.answer ? {} : { counterexample: `it is ${right}` }),
      })
    }
  return reports
}

type Claim =
  | Exclude<
      MeasureDef,
      | { values: string[] }
      | { curvature: string }
      | { coordinates: string[] }
      | { read: Record<string, string> }
      | { around: string }
    >
  | { right: string }

/** `unit` follows a number the claim compares with: ° for angles */
function describe(m: Claim, unit: string): string {
  if ('right' in m) return `${m.right} = 90°`
  if ('identity' in m) return m.identity
  if ('counted' in m) return `corners − sides + faces of ${m.counted} = ${m.gives}`
  if ('aligned' in m) return `${m.aligned.join(', ')} in a row`
  if ('concurrent' in m) return `${m.concurrent.join(', ')} through one point`
  if ('equal' in m) return m.equal.join(' = ')
  if ('greater' in m) return `${m.greater[0]} > ${m.greater.slice(1).join(', ')}`
  const sum = m.sum.join(' + ')
  if (Array.isArray(m.equals)) return `${sum} = ${m.equals.join(' + ')}`
  if (m.equals !== undefined)
    return `${sum} = ${m.equals}${typeof m.equals === 'number' ? unit : ''}`
  if (m['at-least'] !== undefined) return `${sum} ≥ ${m['at-least']}`
  if (m['less-than'] !== undefined) return `${sum} < ${m['less-than']}${unit}`
  return `${sum} > ${m['greater-than']}${unit}`
}

function checkOne(
  where: string,
  sceneName: string,
  scene: SceneDef,
  m: Claim,
  runs: number,
  seed: number,
): MeasureReport {
  const kinds = kindsOf(scene)
  const angles = 'sum' in m && m.sum.some((n) => kinds.get(n) === 'angle')
  const report: MeasureReport = {
    where,
    scene: sceneName,
    claim: describe(m, angles ? '°' : ''),
    status: 'passed',
    figures: 0,
    skipped: 0,
  }
  const space = spaceOf(scene.space)
  // A claim holds everywhere, not only where the reader's points can jump
  const smooth: SceneDef = {
    ...scene,
    points: Object.fromEntries(
      Object.entries(scene.points).map(([n, p]) => [n, { ...p, step: undefined }]),
    ),
  }

  const random = seededRandom(seed)
  const written = defaultPositions(space, scene)
  const places = placesOn(scene, written)
  for (let run = 0; run < runs; run++) {
    // The first figure is the one written in the file; the others are random, where the
    // space spreads its points: in the plane a square of side 20, the whole sphere, the
    // disk up to radius 0.9
    const positions: Record<string, unknown> =
      run === 0
        ? written
        : Object.fromEntries(
            Object.entries(scene.points).map(([n, p]) => [
              n,
              p.movable ? (places.get(p.on ?? '')?.(random) ?? space.random(random)) : written[n],
            ]),
          )
    // How many triangles are in a row is the reader's to choose, like the place of a point
    const counts = Object.fromEntries(
      run === 0
        ? []
        : Object.entries(scene.counts ?? {}).map(([n, c]) => [
            n,
            c.from + Math.floor(random() * (c.to - c.from + 1)),
          ]),
    )
    const counted = withCounts(run === 0 ? scene : smooth, counts)
    const evaluation = evaluate(space, counted, positions)
    if (!evaluation.ok || evaluation.degenerate) {
      report.skipped++
      continue
    }
    report.figures++
    const failure = test(m, counted, evaluation.figure)
    if (failure) {
      const where = Object.entries(positions)
        .map(
          ([n, p]) =>
            `${n}=(${space
              .toScene(p)
              .map((x) => x.toFixed(3))
              .join(', ')})`,
        )
        .concat(Object.entries(counts).map(([n, c]) => `${n}=${c}`))
        .join(' ')
      return { ...report, status: 'failed', counterexample: `${failure} with ${where}` }
    }
  }
  return report
}

/** Every segment, angle and polygon a measure reads, once each, in the order it is written. */
export function namesIn(m: MeasureDef): string[] {
  if ('values' in m) return m.values
  if ('curvature' in m) return [m.curvature]
  if ('coordinates' in m || 'read' in m || 'identity' in m || sayings(m) || ofSolid(m)) return []
  if ('equal' in m) return m.equal
  if ('greater' in m) return m.greater
  const others = [m.equals, m['at-least']].flat().filter((n) => typeof n === 'string')
  return [...new Set([...m.sum, ...others])]
}

/**
 * What the reader sees of some measures, in order and once each: a name alone is its value, more
 * names are their sum. Two sums compared with each other are shown as sums only.
 */
export function readings(measures: readonly MeasureDef[]): string[][] {
  const all = measures.flatMap((m): string[][] => {
    const each = (names: string[]) => names.map((n) => [n])
    if ('curvature' in m) return [] // read as three numbers (bending in scene.ts)
    if ('coordinates' in m || 'read' in m || 'identity' in m || sayings(m) || ofSolid(m)) return []
    if ('values' in m) return [...each(m.values), ...(m.total ? [m.values] : [])]
    if ('equal' in m) return each(m.equal)
    if ('greater' in m) return each(m.greater)
    if (Array.isArray(m.equals)) return [m.sum, m.equals]
    return [...each(m.sum), m.sum, ...each(namesIn(m).filter((n) => !m.sum.includes(n)))]
  })
  const seen = new Set<string>()
  return all.filter((names) => {
    const key = names.join('+')
    return !seen.has(key) && seen.add(key)
  })
}

/** Compare unrounded readings, allowing for floating-point noise in a constructed equality. */
export function compareThreshold(total: number, threshold: number): '<' | '=' | '>' {
  const difference = total - threshold
  if (Math.abs(difference) <= 64 * Number.EPSILON * Math.max(1, Math.abs(threshold))) return '='
  return difference < 0 ? '<' : '>'
}

/** How far from one line points in a row may be for rounding, as a part of how far apart they are */
const ON_LINE = 1e-6

/** How flat some points are: the height of the flattest triangles, over the longest distance */
function offLine(space: Space<unknown>, ps: readonly unknown[]): number {
  let [a, b, longest] = [ps[0], ps[0], 0]
  for (const p of ps)
    for (const q of ps) {
      const d = space.distance(p, q)
      if (d > longest) [a, b, longest] = [p, q, d]
    }
  if (longest === 0) return 0
  return Math.max(...ps.map((p) => (2 * space.area(a, b, p)) / longest ** 2))
}

/** Random places on the sheets, the rings and the segments of a scene in space, for the points bound to them */
function placesOn(scene: SceneDef, written: Record<string, unknown>) {
  const places = new Map<string, (random: () => number) => unknown>()
  if (scene.space !== 'solid') return places
  const e = evaluate(solid, scene, written as Record<string, Vec3>)
  if (e.ok)
    for (const [name, v] of e.figure)
      if (v.kind === 'segment') places.set(name, (random) => solid.along(v.from, v.to, random()))
      else if (v.kind === 'conic' && v.ring) {
        const ring = v.ring
        places.set(name, (random) => onRing(ring, 2 * Math.PI * random()))
      } else if (v.kind === 'polygon')
        places.set(name, (random) => {
          // Weights of the corners: any place inside can come out
          const w = v.vertices.map(() => -Math.log(1 - random()))
          const total = w.reduce((a, b) => a + b, 0)
          return v.vertices.reduce<Vec3>((s, p, i) => add(s, p, w[i]! / total), [0, 0, 0])
        })
  return places
}

/** The corners, sides and faces of a solid of the scene */
export function countedOf(scene: SceneDef, name: string): [number, number, number] {
  const def = scene.objects[name]
  if (!def || !('solid' in def)) throw new Error(`${name} is not a solid`)
  return countOf(def.solid.is, def.solid.split)
}

/** How many polygons are around a corner of the scene, and the angle of each, in degrees */
export function aroundOf(scene: SceneDef, name: string): [number, number] {
  const def = scene.objects[name]
  if (!def || !('fan' in def)) throw new Error(`${name} is not a fan`)
  const { count, sides } = def.fan
  const n = typeof count === 'string' ? amountOf(scene, count)! : count
  return [n, angleOfRegular(sides)]
}

/** The names the scene gives to the corners, sides and faces of a solid, in this order */
export function piecesOf(scene: SceneDef, solid: string): (string | undefined)[] {
  return (['corners', 'edges', 'faces'] as const).map((are) =>
    Object.keys(scene.objects).find((n) => {
      const def = scene.objects[n]!
      return 'pieces' in def && def.pieces.of === solid && def.pieces.are === are
    }),
  )
}

function close(a: number, b: number): boolean {
  return Math.abs(a - b) <= RELATIVE_TOLERANCE * Math.max(1, Math.abs(a), Math.abs(b))
}

/** Why the claim fails on this figure, or undefined when it holds. */
function test(m: Claim, scene: SceneDef, figure: Figure<unknown>): string | undefined {
  const read = (n: string) => {
    const v = sizeOf(figure, n)
    if (v === undefined) throw new Error(`${n} has no measure in this figure`)
    return v
  }
  if ('identity' in m) {
    const [a, b] = parseIdentity(m.identity).map((f) => valueIn(f, scene, figure))
    return a !== undefined && b !== undefined && close(a, b) ? undefined : `${a} and ${b}`
  }
  if ('counted' in m) {
    const [v, e, f] = countedOf(scene, m.counted)
    return v - e + f === m.gives ? undefined : `${v} − ${e} + ${f}`
  }
  if ('aligned' in m) {
    const space = spaceOf(scene.space)
    const ps = m.aligned.map((n) => {
      const v = figure.get(n)
      if (v?.kind !== 'point') throw new Error(`${n} is not in this figure`)
      return v.at
    })
    const off = offLine(space, ps)
    return off <= ON_LINE ? undefined : `off the line by ${off} of their distance`
  }
  if ('concurrent' in m) {
    const space = spaceOf(scene.space)
    const lines = m.concurrent.map((n) => {
      const v = figure.get(n)
      if (v?.kind === 'segment') return line(v.from, v.to)
      if (v?.kind === 'line') return line(v.a, v.b)
      throw new Error(`${n} is not in this figure`)
    })
    const [first, second, ...others] = lines
    const p = space.meet(first!, second!)[0]
    if (p === undefined) return `${m.concurrent.slice(0, 2).join(' and ')} do not meet`
    const off = Math.max(
      ...others.map((l) => (l.kind === 'line' ? offLine(space, [l.a, l.b, p]) : 1)),
    )
    return off <= ON_LINE ? undefined : `off the point by ${off}`
  }
  if ('right' in m) {
    const v = read(m.right)
    return close(v, 90) ? undefined : `${m.right}=${v}`
  }
  if ('equal' in m) {
    const values = m.equal.map(read)
    return values.every((v) => close(v, values[0]!))
      ? undefined
      : `${m.equal.map((n, i) => `${n}=${values[i]}`).join(', ')}`
  }
  if ('greater' in m) {
    const [first, ...others] = m.greater.map(read)
    // Equal but for rounding is not greater
    return others.every((v) => first! > v && !close(first!, v))
      ? undefined
      : m.greater.map((n, i) => `${n}=${[first, ...others][i]}`).join(', ')
  }
  const total = (names: string[]) => names.map(read).reduce((a, b) => a + b, 0)
  const sum = total(m.sum)
  if (m.equals !== undefined) {
    const target = typeof m.equals === 'number' ? m.equals : total([m.equals].flat())
    return close(sum, target) ? undefined : `sum=${sum}, expected ${target}`
  }
  if (m['at-least'] !== undefined) {
    const least = read(m['at-least'])
    return sum > least || close(sum, least) ? undefined : `sum=${sum}, below ${least}`
  }
  if (m['less-than'] !== undefined) return sum < m['less-than'] ? undefined : `sum=${sum}`
  return sum > m['greater-than']! ? undefined : `sum=${sum}`
}
