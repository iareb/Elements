// What the reader has done, kept on the device only: sections seen, bookmarks, answers, the
// last place. Pure, with no browser in it: progressStore.ts keeps it in localStorage. Addresses
// are kept as they are, even when the content has none like them: whoever shows them checks.

import { toolName } from './engine/lesson/schema.ts'
import type { Answer, Measured } from './engine/lesson/question.ts'

export interface Progress {
  version: 1
  /** Sections opened: "i32/proof" */
  visited: string[]
  /** Sections and steps, the latest last: "i32/proof/sum" */
  bookmarks: string[]
  /** By lesson and question: "i32/third-angle" */
  answers: Record<string, Answer>
  /** Where the reader was */
  last?: string
}

export const EMPTY: Progress = { version: 1, visited: [], bookmarks: [], answers: {} }

export const isEmpty = (p: Progress) =>
  p.visited.length === 0 && p.bookmarks.length === 0 && Object.keys(p.answers).length === 0

const ADDRESS = /^[a-z0-9-]+(\/[a-z0-9-]+){0,2}$/
const isRecord = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x)
const isAddress = (x: unknown): x is string => typeof x === 'string' && ADDRESS.test(x)

function isMeasured(x: unknown): x is Measured {
  return isRecord(x) && (x.kind === 'angle' || x.kind === 'segment') && Number.isFinite(x.value)
}

function isAnswer(x: unknown): x is Answer {
  if (!isRecord(x)) return false
  if (x.kind === 'choice') return typeof x.option === 'string'
  if (x.kind === 'touch') return typeof x.object === 'string' && typeof x.correct === 'boolean'
  if (x.kind === 'build')
    return (
      typeof x.correct === 'boolean' &&
      Array.isArray(x.moves) &&
      x.moves.every(
        (m) =>
          Array.isArray(m) &&
          m.length === 3 &&
          toolName.safeParse(m[0]).success &&
          typeof m[1] === 'string' &&
          typeof m[2] === 'string',
      )
    )
  return (
    x.kind === 'number' &&
    Number.isFinite(x.reply) &&
    Number.isFinite(x.expected) &&
    typeof x.correct === 'boolean' &&
    isRecord(x.measures) &&
    Object.values(x.measures).every(isMeasured)
  )
}

/**
 * Reads progress from a file or from the device. undefined: it is not progress of Elements.
 * Single parts that make no sense are left out, so one bad entry does not lose the rest.
 */
export function parseProgress(text: string): Progress | undefined {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return undefined
  }
  if (!isRecord(data) || data.version !== 1) return undefined
  const addresses = (x: unknown) => (Array.isArray(x) ? [...new Set(x.filter(isAddress))] : [])
  const answers = isRecord(data.answers)
    ? Object.fromEntries(
        Object.entries(data.answers).filter(
          (e): e is [string, Answer] => isAddress(e[0]) && isAnswer(e[1]),
        ),
      )
    : {}
  return {
    version: 1,
    visited: addresses(data.visited),
    bookmarks: addresses(data.bookmarks),
    answers,
    ...(isAddress(data.last) ? { last: data.last } : {}),
  }
}

export const writeProgress = (p: Progress) => JSON.stringify(p, null, 2) + '\n'

/** Adds imported progress to what is here: nothing is lost, and what is here wins */
export function mergeProgress(here: Progress, imported: Progress): Progress {
  const last = here.last ?? imported.last
  return {
    version: 1,
    visited: [...new Set([...here.visited, ...imported.visited])],
    bookmarks: [...new Set([...here.bookmarks, ...imported.bookmarks])],
    answers: { ...imported.answers, ...here.answers },
    ...(last ? { last } : {}),
  }
}

/** The reader opened a section, at one of its steps or not */
export function visit(p: Progress, section: string, address: string): Progress {
  const seen = p.visited.includes(section)
  if (seen && p.last === address) return p
  return { ...p, visited: seen ? p.visited : [...p.visited, section], last: address }
}

export function toggleBookmark(p: Progress, address: string): Progress {
  const bookmarks = p.bookmarks.includes(address)
    ? p.bookmarks.filter((b) => b !== address)
    : [...p.bookmarks, address]
  return { ...p, bookmarks }
}

export function setAnswer(p: Progress, question: string, answer: Answer | undefined): Progress {
  const answers = { ...p.answers }
  if (answer) answers[question] = answer
  else delete answers[question]
  return { ...p, answers }
}
