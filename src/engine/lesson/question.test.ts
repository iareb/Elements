import { describe, expect, it } from 'vitest'
import { point } from '../plane.ts'
import { euclidean as E } from '../space/euclidean.ts'
import { fill, judgeNumber, measure, measuredNames, parseReply, rounded } from './question.ts'
import { defaultPositions, evaluate } from './scene.ts'
import { questionDef, sceneDef, type QuestionDef } from './schema.ts'

const question = (q: unknown) => questionDef.parse(q)
type NumberQuestion = Extract<QuestionDef, { number: unknown }>

// A triangle with angles of about 50°, 65° and 65°: C above the middle of AB
const tan65 = Math.tan((65 * Math.PI) / 180)
const triangle = sceneDef.parse({
  space: 'euclidean',
  points: { A: { at: [0, 0] }, B: { at: [2, 0] }, C: { at: [1, tan65] } },
  objects: {
    aA: { angle: ['B', 'A', 'C'] },
    aB: { angle: ['C', 'B', 'A'] },
    aC: { angle: ['A', 'C', 'B'] },
    AB: { segment: ['A', 'B'] },
  },
})
const figureAt = (c: [number, number]) => {
  const e = evaluate(E, triangle, { ...defaultPositions(E, triangle), C: point(...c) })
  if (!e.ok) throw new Error(e.reason)
  return e.figure
}

describe('a reply typed by the reader', () => {
  it('is read with a comma or a point, with or without the degree sign', () => {
    expect(parseReply('65')).toBe(65)
    expect(parseReply(' 65,5 ')).toBe(65.5)
    expect(parseReply('65.5°')).toBe(65.5)
    expect(parseReply('-3')).toBe(-3)
  })

  it('is refused when it is not a number', () => {
    for (const t of ['', 'sessantacinque', '65 gradi', '6,5,1', '°'])
      expect(parseReply(t)).toBe(undefined)
  })
})

describe('the missing angle, on the figure in front of the reader', () => {
  const q = question({
    id: 'missing',
    number: { given: ['aA', 'aB'], answer: 'aC' },
  }) as NumberQuestion

  it('measures the given angles and the answer, in that order', () => {
    expect(measuredNames(q)).toEqual(['aA', 'aB', 'aC'])
    const m = measure(q, figureAt([1, tan65]))!
    expect(m.aA!.value).toBeCloseTo(65, 9)
    expect(m.aC!.kind).toBe('angle')
    expect(m.aC!.value).toBeCloseTo(50, 9)
  })

  it('accepts 180° minus the two angles shown, rounded as they are shown', () => {
    // C moved: the angles are no longer whole numbers
    const m = measure(q, figureAt([0.7, 1.9]))!
    const shown = rounded(m.aA!.value) + rounded(m.aB!.value)
    expect(judgeNumber(q, m, 180 - shown)).toMatchObject({ correct: true })
    expect(judgeNumber(q, m, 180 - shown + 3).correct).toBe(false)
    expect(judgeNumber(q, m, 0).expected).toBe(rounded(m.aC!.value))
  })

  it('is missing when the figure does not have the angles', () => {
    expect(measure(q, undefined)).toBe(undefined)
    expect(measure(q, new Map())).toBe(undefined)
  })
})

describe('a number that does not come from the figure', () => {
  it('must be the number itself, unless a tolerance is given', () => {
    const exact = question({ id: 'third', number: { answer: 65 } }) as NumberQuestion
    expect(judgeNumber(exact, {}, 65)).toEqual({ correct: true, expected: 65 })
    expect(judgeNumber(exact, {}, 65.4).correct).toBe(false)
    const loose = question({
      id: 'third',
      number: { answer: 65, tolerance: 0.5 },
    }) as NumberQuestion
    expect(judgeNumber(loose, {}, 65.4).correct).toBe(true)
  })
})

describe('the text of a question', () => {
  it('shows each measure where its name is between braces, and leaves the rest alone', () => {
    const values: Record<string, string> = { aA: '50°', aB: '65°' }
    expect(fill('A misura {aA}, B misura {aB}; {x} resta.', (n) => values[n])).toBe(
      'A misura 50°, B misura 65°; {x} resta.',
    )
  })
})

describe('the shape of a question', () => {
  it('has its answer among its options, each option once', () => {
    expect(questionDef.safeParse({ id: 'q', choose: ['a', 'b'], answer: 'c' }).success).toBe(false)
    expect(questionDef.safeParse({ id: 'q', choose: ['a', 'a'], answer: 'a' }).success).toBe(false)
    expect(questionDef.safeParse({ id: 'q', choose: ['a', 'b'], answer: 'b' }).success).toBe(true)
  })
})
