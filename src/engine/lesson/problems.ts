// Reading YAML files with line numbers, and turning validation failures into problems a
// writer can act on: which file, which line, which lesson part, what is wrong.

import { LineCounter, parseDocument, type Document } from 'yaml'
import type { z } from 'zod'

export interface Problem {
  file: string
  line?: number
  /** The part of the lesson, in words: "section proof › step radii-b › refs" */
  where?: string
  message: string
}

export type Path = readonly (string | number)[]

/** A parsed YAML file that can tell on which line a value sits. */
export interface YamlFile {
  path: string
  data: unknown
  lineOf(path: Path): number | undefined
  /** Describes a path with the ids it goes through: sections[4].steps[2] → "section proof › step given" */
  describe(path: Path): string
}

/** The last text of each file, already parsed: a change to one lesson does not parse the others again */
const last = new Map<string, { text: string; doc: Document; lineCounter: LineCounter }>()

function parsed(path: string, text: string) {
  const kept = last.get(path)
  if (kept?.text === text) return kept
  const lineCounter = new LineCounter()
  const doc = parseDocument(text, { lineCounter, prettyErrors: false, merge: true })
  const read = { text, doc: doc as Document, lineCounter }
  last.set(path, read)
  return read
}

export function readYaml(path: string, text: string, problems: Problem[]): YamlFile | undefined {
  const { doc, lineCounter } = parsed(path, text)
  if (doc.errors.length > 0) {
    for (const error of doc.errors) {
      problems.push({
        file: path,
        line: lineCounter.linePos(error.pos[0]).line,
        message: `the file is not valid YAML: ${error.message.split('\n')[0]}`,
      })
    }
    return undefined
  }
  // New values at every reading: only the document, which nothing changes, is kept
  const data: unknown = doc.toJS()
  return {
    path,
    data,
    lineOf: (p) => lineOf(doc, lineCounter, p),
    describe: (p) => describePath(data, p),
  }
}

function lineOf(doc: Document, lineCounter: LineCounter, path: Path): number | undefined {
  // A missing key has no node: walk up to the closest parent that exists
  for (let end = path.length; end >= 0; end--) {
    const node = doc.getIn(path.slice(0, end), true) as
      { range?: [number, number, number] } | undefined
    if (node && typeof node === 'object' && node.range)
      return lineCounter.linePos(node.range[0]).line
  }
  return undefined
}

const SINGULAR: Record<string, string> = {
  sections: 'section',
  steps: 'step',
  entries: 'entry',
  measure: 'measure',
  scenes: 'scene',
  objects: 'object',
  points: 'point',
  refs: 'reference',
  degenerate: 'degenerate case',
}

function describePath(data: unknown, path: Path): string {
  const parts: string[] = []
  let node: unknown = data
  for (let i = 0; i < path.length; i++) {
    const key = path[i] as string | number
    const next: unknown =
      node !== null && typeof node === 'object'
        ? (node as Record<string | number, unknown>)[key]
        : undefined
    const parentKey = i > 0 ? path[i - 1] : undefined
    if (typeof key === 'number') {
      const name = typeof parentKey === 'string' ? (SINGULAR[parentKey] ?? parentKey) : 'item'
      const itemId =
        next !== null && typeof next === 'object' && 'id' in next
          ? String((next as { id: unknown }).id)
          : undefined
      // Replace "sections" with "section proof", or "refs" with "reference #2"
      parts.pop()
      parts.push(itemId ? `${name} ${itemId}` : `${name} #${key + 1}`)
    } else if (parentKey === 'scenes' || parentKey === 'objects' || parentKey === 'points') {
      parts.pop()
      parts.push(`${SINGULAR[parentKey]} ${key}`)
    } else {
      parts.push(key)
    }
    node = next
  }
  return parts.join(' › ')
}

/** Validates a parsed file with a zod schema; failures become problems with lines. */
export function validate<T>(
  file: YamlFile,
  schema: z.ZodType<T>,
  problems: Problem[],
): T | undefined {
  const result = schema.safeParse(file.data)
  if (result.success) return result.data
  for (const issue of result.error.issues) {
    for (const { path, message } of explain(issue)) {
      const full = [...issue.path.filter(isKey), ...path]
      problems.push({
        file: file.path,
        line: file.lineOf(full),
        where: file.describe(full) || undefined,
        message,
      })
    }
  }
  return undefined
}

function isKey(k: PropertyKey): k is string | number {
  return typeof k === 'string' || typeof k === 'number'
}

interface Explained {
  path: (string | number)[]
  message: string
}

type Issue = z.core.$ZodIssue

/** One issue in plain words. For a value that matches none of several shapes, the shape that came closest speaks. */
function explain(issue: Issue): Explained[] {
  switch (issue.code) {
    case 'invalid_union': {
      const branches = issue.errors
      if (branches.length === 0)
        return [{ path: [], message: 'this value has none of the expected shapes' }]
      // The closest branch is the one whose problems are fewest and do not start with an unknown key
      const scored = branches.map((b) => ({
        issues: b,
        score:
          b.length +
          (b.some((i) => i.code === 'unrecognized_keys' && i.path.length === 0) ? 100 : 0),
      }))
      scored.sort((a, b) => a.score - b.score)
      const best = scored[0]!.issues
      if (scored[0]!.score >= 100) {
        return [
          {
            path: [],
            message: `this value has none of the expected shapes (${describeShapes(issue)})`,
          },
        ]
      }
      return best.flatMap((i) =>
        explain(i).map((e) => ({ path: [...i.path.filter(isKey), ...e.path], message: e.message })),
      )
    }
    case 'unrecognized_keys':
      return [
        {
          path: [],
          message: `unknown field${issue.keys.length > 1 ? 's' : ''} ${issue.keys.map((k) => `"${k}"`).join(', ')}: check the spelling`,
        },
      ]
    case 'invalid_type':
      if (issue.message.includes('received undefined'))
        return [{ path: [], message: `this field is required (${issue.expected})` }]
      return [{ path: [], message: `expected ${issue.expected} here` }]
    case 'too_small':
      if (issue.origin === 'array')
        return [
          {
            path: [],
            message: issue.message.startsWith('Too small')
              ? `needs at least ${String(issue.minimum)} item${issue.minimum === 1 ? '' : 's'}`
              : issue.message,
          },
        ]
      return [
        {
          path: [],
          message: issue.message.startsWith('Too small')
            ? `at least ${String(issue.minimum)}`
            : issue.message,
        },
      ]
    case 'too_big':
      return [
        {
          path: [],
          message:
            issue.origin === 'array'
              ? `at most ${String(issue.maximum)} items`
              : `at most ${String(issue.maximum)}`,
        },
      ]
    case 'invalid_value':
      return [
        { path: [], message: `expected one of: ${issue.values.map((v) => String(v)).join(', ')}` },
      ]
    default:
      return [{ path: [], message: issue.message }]
  }
}

function describeShapes(issue: Extract<Issue, { code: 'invalid_union' }>): string {
  const unexpected = new Set<string>()
  const expected = new Set<string>()
  for (const branch of issue.errors) {
    for (const i of branch) {
      if (i.code === 'unrecognized_keys' && i.path.length === 0)
        for (const k of i.keys) unexpected.add(k)
    }
    // The first required field a shape misses names that shape: segment, circle, angle…
    const missing = branch.find(
      (i) => i.path.length === 1 && (i.code === 'invalid_type' || i.code === 'invalid_union'),
    )
    if (missing && typeof missing.path[0] === 'string') expected.add(missing.path[0])
  }
  const parts: string[] = []
  if (expected.size > 0) parts.push(`expected one of: ${[...expected].join(', ')}`)
  if (unexpected.size > 0) parts.push(`found: ${[...unexpected].join(', ')}`)
  return parts.join('; ') || 'see the format'
}
