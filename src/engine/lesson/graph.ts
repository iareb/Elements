// What every lesson rests on and where it is used, read off the citations of its proof steps and
// never written by hand, and the map drawn from it. A step that cites a result with no lesson of
// its own (I.41) rests on the lessons that result rests on (I.37, so the one on measuring).

import { seededRandom } from '../random.ts'
import type { Content } from './load.ts'

/** The results cited that lead from a lesson to another one, by the other lesson's id */
export type Support = Map<string, string[]>

/** The lessons a lesson rests on, in the order of the path, each with the results its steps cite for it, in that of references.yaml. */
export function restsOn(content: Pick<Content, 'lessons' | 'references'>, id: string): Support {
  const found: Support = new Map()
  const cited = new Set(
    (content.lessons.get(id)?.def.sections ?? [])
      .flatMap((s) => s.steps ?? [])
      .flatMap((s) => s.refs),
  )
  for (const ref of cited) {
    const seen = new Set<string>()
    const follow = (r: string) => {
      const def = content.references[r]
      if (!def || seen.has(r)) return
      seen.add(r)
      if (def.lesson === id) return
      if (def.lesson) found.set(def.lesson, [...new Set([...(found.get(def.lesson) ?? []), ref])])
      else def.uses?.forEach(follow)
    }
    follow(ref)
  }
  const order = Object.keys(content.references)
  return new Map(
    [...content.lessons.keys()].flatMap((l) => {
      const refs = found.get(l)
      return refs ? [[l, order.filter((r) => refs.includes(r))] as const] : []
    }),
  )
}

/** The lessons whose steps rest on this one, in the order of the path. */
export function usedBy(content: Pick<Content, 'lessons' | 'references'>, id: string): string[] {
  return [...content.lessons.keys()].filter((l) => restsOn(content, l).has(id))
}

/** Lessons that rest on each other in a ring, if there are any: no order of reading would do */
export function ringOf(parents: ReadonlyMap<string, readonly string[]>): string[] | undefined {
  const done = new Set<string>()
  const way: string[] = []
  const visit = (id: string): string[] | undefined => {
    if (done.has(id)) return undefined
    const at = way.indexOf(id)
    if (at >= 0) return way.slice(at)
    way.push(id)
    for (const p of parents.get(id) ?? []) {
      const ring = visit(p)
      if (ring) return ring
    }
    way.pop()
    done.add(id)
    return undefined
  }
  for (const id of parents.keys()) {
    const ring = visit(id)
    if (ring) return ring
  }
  return undefined
}

/** Of the lessons each one rests on, those no other of them already leads to: the ones to name */
export function nearest(parents: ReadonlyMap<string, readonly string[]>): Map<string, string[]> {
  return new Map(
    [...parents].map(([id, ps]) => [
      id,
      ps.filter((p) => !ps.some((q) => q !== p && ancestors(parents, q).has(p))),
    ]),
  )
}

export interface PathItem {
  id: string
  /** Its place on the whole path, from 1, lessons to come included */
  number: number
  written: boolean
  /** The numbers of the lessons it comes after: those its proofs rest on, the nearest only */
  after: number[]
}

/** The whole path in the order of the catalogue, stage by stage (its themes), every item numbered */
export function pathOf(
  content: Pick<Content, 'lessons' | 'references' | 'catalogue'>,
): { theme: string; items: PathItem[] }[] {
  const numbers = new Map(
    content.catalogue.themes.flatMap((t) => t.items).map((id, i) => [id, i + 1] as const),
  )
  const before = nearest(parentsOf(content as Content))
  return content.catalogue.themes.map((theme) => ({
    theme: theme.id,
    items: theme.items.map((id) => ({
      id,
      number: numbers.get(id)!,
      written: content.lessons.has(id),
      after: (before.get(id) ?? []).map((p) => numbers.get(p)!).sort((a, b) => a - b),
    })),
  }))
}

/** For every lesson, those its steps rest on */
export function parentsOf(content: Pick<Content, 'lessons' | 'references'>): Map<string, string[]> {
  return new Map([...content.lessons.keys()].map((id) => [id, [...restsOn(content, id).keys()]]))
}

/** Every lesson one needs before another, near and far */
export function ancestors(
  parents: ReadonlyMap<string, readonly string[]>,
  id: string,
): Set<string> {
  const all = new Set<string>()
  const add = (l: string) =>
    parents.get(l)?.forEach((p) => {
      if (!all.has(p)) {
        all.add(p)
        add(p)
      }
    })
  add(id)
  return all
}

export interface MapNode {
  id: string
  /** From 0, the top row */
  row: number
  /** The middle of the lesson across the map, from 0 to 1 */
  x: number
  /** How wide its card can be, from 0 to 1, without covering the one beside it: never over a third */
  width: number
}

/** The part of its place a card takes, the rest being the gap to the next one */
const CARD = 0.93

export interface MapEdge {
  from: string
  to: string
  /** Where the line passes, row by row, from the first lesson to the second */
  way: { x: number; row: number }[]
}

export interface LessonMap {
  rows: number
  nodes: MapNode[]
  edges: MapEdge[]
}

/**
 * The lessons that rest on one another, in rows: each under all those it rests on. A line that
 * another way already implies is left out, and a line that skips rows has a place kept in each,
 * so that it passes beside the lessons and not behind them.
 */
export function mapOf(parents: ReadonlyMap<string, readonly string[]>): LessonMap {
  const children = new Map<string, string[]>()
  for (const [id, ps] of parents)
    for (const p of ps) children.set(p, [...(children.get(p) ?? []), id])
  const ids = [...parents.keys()].filter((id) => parents.get(id)!.length > 0 || children.has(id))

  const rowOf = new Map<string, number>()
  const row = (id: string): number => {
    const known = rowOf.get(id)
    if (known !== undefined) return known
    const r = Math.max(-1, ...(parents.get(id) ?? []).map(row)) + 1
    rowOf.set(id, r)
    return r
  }
  ids.forEach(row)
  // What rests on nothing goes just above the first lesson that needs it
  for (const id of ids)
    if (parents.get(id)!.length === 0)
      rowOf.set(id, Math.min(...children.get(id)!.map((c) => rowOf.get(c)!)) - 1)

  const kept = ids.flatMap((to) => {
    const ps = parents.get(to)!
    return ps
      .filter((p) => !ps.some((q) => q !== p && ancestors(parents, q).has(p)))
      .map((from) => ({ from, to }))
  })

  const rows: string[][] = Array.from({ length: Math.max(0, ...rowOf.values()) + 1 }, () => [])
  for (const id of ids) rows[rowOf.get(id)!]!.push(id)
  // A place in every row a line crosses
  const ways = kept.map(({ from, to }) => {
    const [a, b] = [rowOf.get(from)!, rowOf.get(to)!]
    const between = Array.from({ length: b - a - 1 }, (_, i) => `${from} ${to} ${a + 1 + i}`)
    between.forEach((place, i) => rows[a + 1 + i]!.push(place))
    return { from, to, places: [from, ...between, to] }
  })

  const x = (r: number, name: string) => (rows[r]!.indexOf(name) + 0.5) / rows[r]!.length
  /** The pieces of the lines, by the row they start from */
  const between = rows.map((): [string, string][] => [])
  for (const w of ways)
    w.places.slice(1).forEach((p, i) => between[rowOf.get(w.from)! + i]!.push([w.places[i]!, p]))
  /** Lines that cross count most, then how far aside the lines go */
  const cost = () => {
    let total = 0
    const at = rows.map((line) => new Map(line.map((p, i) => [p, (i + 0.5) / line.length])))
    for (const [r, pieces] of between.entries()) {
      const drawn = pieces.map(([a, b]) => [at[r]!.get(a)!, at[r + 1]!.get(b)!] as const)
      for (let i = 0; i < drawn.length; i++) {
        const [top, bottom] = drawn[i]!
        total += Math.abs(top - bottom)
        for (let j = i + 1; j < drawn.length; j++)
          if ((top - drawn[j]![0]) * (bottom - drawn[j]![1]) < 0) total += 100
      }
    }
    return total
  }
  /** Move a place of a row to another place of it, or swap two, while it helps */
  const improve = () => {
    let now = cost()
    for (let better = true; better;) {
      better = false
      for (const line of rows)
        for (let i = 0; i < line.length; i++)
          for (let j = 0; j < line.length; j++) {
            if (i === j) continue
            const before = [...line]
            if (j > i) [line[i], line[j]] = [line[j]!, line[i]!]
            else line.splice(j, 0, line.splice(i, 1)[0]!)
            const c = cost()
            if (c < now - 1e-9) {
              now = c
              better = true
            } else line.splice(0, line.length, ...before)
          }
    }
    return now
  }
  // From the order found, then from shuffled ones, always the same: the best order is kept
  let best = improve()
  let order = rows.map((r) => [...r])
  const random = seededRandom(1)
  for (let attempt = 0; attempt < 40 && best >= 100; attempt++) {
    for (const line of rows)
      for (let i = line.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1))
        ;[line[i], line[j]] = [line[j]!, line[i]!]
      }
    const c = improve()
    if (c < best - 1e-9) {
      best = c
      order = rows.map((r) => [...r])
    }
  }
  order.forEach((r, i) => rows[i]!.splice(0, rows[i]!.length, ...r))

  return {
    rows: rows.length,
    nodes: ids.map((id) => {
      const row = rowOf.get(id)!
      return { id, row, x: x(row, id), width: CARD / Math.max(3, rows[row]!.length) }
    }),
    edges: ways.map((w) => ({
      from: w.from,
      to: w.to,
      way: w.places.map((p, i) => {
        const r = rowOf.get(w.from)! + i
        return { x: x(r, p), row: r }
      }),
    })),
  }
}
