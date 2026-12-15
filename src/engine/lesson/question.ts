// Questions in a section: "predict, then look" with options, and numbers to work out, possibly
// on the figure the reader has in front of them ("find the missing angle"). Pure: the reader
// keeps the answers, this module only judges them.

import type { Figure } from './scene.ts'
import type { QuestionDef } from './schema.ts'

type NumberQuestion = Extract<QuestionDef, { number: unknown }>

/** The angles and segments a number question measures: the given values, then the answer. */
export function measuredNames(q: QuestionDef): string[] {
  if (!('number' in q)) return []
  const { given = [], answer } = q.number
  return [...given, ...(typeof answer === 'string' ? [answer] : [])]
}

export interface Measured {
  kind: 'angle' | 'segment'
  /** Degrees for an angle, units of the scene's space for a segment */
  value: number
}

/** What the reader answered; a number question keeps the figure's measures of that moment. */
export type Answer =
  | { kind: 'choice'; option: string }
  | {
      kind: 'number'
      reply: number
      correct: boolean
      expected: number
      measures: Record<string, Measured>
    }

/** A saved answer, if it still fits the question: the lesson may have changed since */
export function answerFor(q: QuestionDef, saved: Answer | undefined): Answer | undefined {
  if (saved?.kind === 'choice')
    return 'choose' in q && q.choose.includes(saved.option) ? saved : undefined
  if (saved?.kind === 'number')
    return 'number' in q && measuredNames(q).every((n) => n in saved.measures) ? saved : undefined
  return undefined
}

/** The measures a question needs, read off the figure; undefined when one is missing from it. */
export function measure(
  q: QuestionDef,
  figure: Figure<unknown> | undefined,
): Record<string, Measured> | undefined {
  const out: Record<string, Measured> = {}
  for (const name of measuredNames(q)) {
    const v = figure?.get(name)
    if (v?.kind === 'angle') out[name] = { kind: 'angle', value: v.degrees }
    else if (v?.kind === 'segment') out[name] = { kind: 'segment', value: v.length }
    else return undefined
  }
  return out
}

/** A number as a reader types it: 65, 65,5 or 65.5, with or without a degree sign. */
export function parseReply(text: string): number | undefined {
  const t = text.trim().replace(/°$/, '').trim().replace(',', '.')
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)) return undefined
  return Number(t)
}

/** Rounds a measure as the question shows it. */
export const rounded = (value: number, digits = 0) => {
  const f = 10 ** digits
  return Math.round(value * f) / f
}

export interface NumberVerdict {
  correct: boolean
  /** The answer expected, rounded as the question asks */
  expected: number
}

/**
 * Judges a reply. A measured answer is the true measure on this figure, so a reply worked out
 * from the given values, rounded as shown, is right within the tolerance.
 */
export function judgeNumber(
  q: NumberQuestion,
  measures: Record<string, Measured>,
  reply: number,
): NumberVerdict {
  const { answer, digits = 0 } = q.number
  const measured = typeof answer === 'string'
  const exact = measured ? measures[answer]!.value : answer
  const tolerance = q.number.tolerance ?? (measured ? 10 ** -digits : 0)
  return {
    correct: Math.abs(reply - exact) <= tolerance + 1e-9,
    expected: measured ? rounded(exact, digits) : exact,
  }
}

/** The text with each {name} replaced by its value, written by `format`. */
export function fill(text: string, format: (name: string) => string | undefined): string {
  return text.replace(/\{([^{}]*)\}/g, (whole, name: string) => format(name) ?? whole)
}
