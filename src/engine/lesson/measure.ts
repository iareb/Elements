// Checking the measurable claims of a lesson on many random figures. A passing check is
// evidence against a content mistake, not a proof: the proof is the text of the steps.

import { seededRandom } from '../random.ts'
import type { Lesson } from './load.ts'
import { defaultPositions, evaluate, spaceOf, type Figure } from './scene.ts'
import type { MeasureDef, SceneDef } from './schema.ts'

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
      const sceneName = sceneOf(m)!
      const scene = lesson.def.scenes![sceneName]!
      reports.push(checkOne(where, sceneName, scene, m, runs, seed))
    }
  }
  return reports
}

function describe(m: MeasureDef): string {
  if ('equal' in m) return m.equal.join(' = ')
  const sum = m.sum.join(' + ')
  if (m.equals !== undefined)
    return `${sum} = ${m.equals}${typeof m.equals === 'number' ? '°' : ''}`
  if (m['less-than'] !== undefined) return `${sum} < ${m['less-than']}°`
  return `${sum} > ${m['greater-than']}°`
}

function checkOne(
  where: string,
  sceneName: string,
  scene: SceneDef,
  m: MeasureDef,
  runs: number,
  seed: number,
): MeasureReport {
  const report: MeasureReport = {
    where,
    scene: sceneName,
    claim: describe(m),
    status: 'passed',
    figures: 0,
    skipped: 0,
  }
  const space = spaceOf(scene.space)

  const random = seededRandom(seed)
  const written = defaultPositions(space, scene)
  for (let run = 0; run < runs; run++) {
    // The first figure is the one written in the file; the others are random, where the
    // space spreads its points: in the plane a square of side 20, the whole sphere, the
    // disk up to radius 0.9
    const positions: Record<string, unknown> =
      run === 0
        ? written
        : Object.fromEntries(Object.keys(scene.points).map((n) => [n, space.random(random)]))
    const evaluation = evaluate(space, scene, positions)
    if (!evaluation.ok || evaluation.degenerate) {
      report.skipped++
      continue
    }
    report.figures++
    const failure = test(m, evaluation.figure)
    if (failure) {
      const where = Object.entries(positions)
        .map(
          ([n, p]) =>
            `${n}=(${space
              .toScene(p)
              .map((x) => x.toFixed(3))
              .join(', ')})`,
        )
        .join(' ')
      return { ...report, status: 'failed', counterexample: `${failure} with ${where}` }
    }
  }
  return report
}

function valueOf(figure: Figure<unknown>, name: string): number | undefined {
  const v = figure.get(name)
  if (v?.kind === 'segment') return v.length
  if (v?.kind === 'angle') return v.degrees
  return undefined
}

function close(a: number, b: number): boolean {
  return Math.abs(a - b) <= RELATIVE_TOLERANCE * Math.max(1, Math.abs(a), Math.abs(b))
}

/** Why the claim fails on this figure, or undefined when it holds. */
function test(m: MeasureDef, figure: Figure<unknown>): string | undefined {
  const read = (n: string) => {
    const v = valueOf(figure, n)
    if (v === undefined) throw new Error(`${n} has no measure in this figure`)
    return v
  }
  if ('equal' in m) {
    const values = m.equal.map(read)
    return values.every((v) => close(v, values[0]!))
      ? undefined
      : `${m.equal.map((n, i) => `${n}=${values[i]}`).join(', ')}`
  }
  const sum = m.sum.map(read).reduce((a, b) => a + b, 0)
  if (m.equals !== undefined) {
    const target = typeof m.equals === 'number' ? m.equals : read(m.equals)
    return close(sum, target) ? undefined : `sum=${sum}, expected ${target}`
  }
  if (m['less-than'] !== undefined) return sum < m['less-than'] ? undefined : `sum=${sum}`
  return sum > m['greater-than']! ? undefined : `sum=${sum}`
}
