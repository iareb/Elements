// A construction the reader makes, with straightedge and compass: two points picked, a line or a
// circle drawn, and the new points where it meets what is there. Each move names points already in
// the figure, so the drawing follows the given points when they move, as a scene's construction does.

import { seededRandom } from '../random.ts'
import type { Curve, Space } from '../space/space.ts'
import { defaultPositions, evaluate, type Figure, type Value } from './scene.ts'
import type { SceneDef, ToolName } from './schema.ts'

/** A segment or a line through two points; a circle by its centre and a point of it */
export type Move = readonly [ToolName, string, string]

type Step =
  | { draws: string; move: Move }
  /** One of the points where two curves meet: which one, in the order the space gives them */
  | { finds: string; of: readonly [string, string]; nth: number }

/** What the moves draw, each thing with its name. The same names wherever the given points are. */
export type Drawing = readonly Step[]

/** Two points nearer than this are one, in the units of the scene */
const SAME = 1e-7
const LETTERS = 'ABCDEFGHIJKLMNPQRSTUVWXYZ'

const isCurve = <P>(v: Value<P> | undefined) =>
  v?.kind === 'segment' || v?.kind === 'line' || v?.kind === 'circle'

function curveOf<P>(v: Value<P> | undefined): Curve<P> | undefined {
  if (v?.kind === 'circle') return { kind: 'circle', center: v.center, radius: v.radius }
  if (v?.kind === 'segment') return { kind: 'line', a: v.from, b: v.to }
  if (v?.kind === 'line') return { kind: 'line', a: v.a, b: v.b }
  return undefined
}

/** Where two curves of the figure meet; what is past the end of a segment is left empty, in its place */
function meets<P>(space: Space<P>, a: Value<P>, b: Value<P>): (P | undefined)[] {
  const [c, d] = [curveOf(a), curveOf(b)]
  if (!c || !d) return []
  const within = (v: Value<P>, p: P) =>
    v.kind !== 'segment' ||
    space.distance(v.from, p) + space.distance(p, v.to) <= v.length + SAME * Math.max(1, v.length)
  return space.meet(c, d).map((p) => (within(a, p) && within(b, p) ? p : undefined))
}

/** What a move draws; undefined when its points are missing or are one point */
function drawn<P>(space: Space<P>, figure: Figure<P>, [tool, n, m]: Move): Value<P> | undefined {
  const [a, b] = [figure.get(n), figure.get(m)]
  if (a?.kind !== 'point' || b?.kind !== 'point') return undefined
  const length = space.distance(a.at, b.at)
  if (length < SAME) return undefined
  if (tool === 'circle') return { kind: 'circle', center: a.at, radius: length }
  if (tool === 'line') return { kind: 'line', a: a.at, b: b.at }
  return { kind: 'segment', from: a.at, to: b.at, length }
}

function same<P>(space: Space<P>, a: Value<P>, b: Value<P>): boolean {
  const near = (p: P, q: P) => space.distance(p, q) < SAME
  if (a.kind === 'point' && b.kind === 'point') return near(a.at, b.at)
  if (a.kind === 'circle' && b.kind === 'circle')
    return near(a.center, b.center) && Math.abs(a.radius - b.radius) < SAME
  if (a.kind === 'segment' && b.kind === 'segment')
    return (near(a.from, b.from) && near(a.to, b.to)) || (near(a.from, b.to) && near(a.to, b.from))
  if (a.kind === 'line' && b.kind === 'line') {
    const on = (p: P) =>
      near(p, a.a) ||
      near(p, a.b) ||
      space.area(a.a, a.b, p) <
        SAME * Math.max(space.distance(a.a, a.b), space.distance(a.a, p)) ** 2
    return on(b.a) && on(b.b)
  }
  return false
}

export interface Ground {
  scene: SceneDef
  /** What the reader starts from: the points to pick, and what their lines meet */
  shown: readonly string[]
}

const written = <P>(space: Space<P>, scene: SceneDef): Figure<P> | undefined => {
  const e = evaluate(space, scene, defaultPositions(space, scene))
  return e.ok && !e.degenerate ? e.figure : undefined
}

/** The points the reader starts from: given ones, and ones the scene has built, like a middle */
export function pointsShown<P>(space: Space<P>, { scene, shown }: Ground): string[] {
  const base = written(space, scene)
  return shown.filter((n) => base?.get(n)?.kind === 'point')
}

/**
 * The drawing the moves make, worked out where the scene is written, so that names do not depend on
 * where the reader has moved things. undefined: a move picks a point that is not there.
 */
export function drawingOf<P>(
  space: Space<P>,
  { scene, shown }: Ground,
  moves: readonly Move[],
): Drawing | undefined {
  const base = written(space, scene)
  if (!base) return undefined
  const figure: Figure<P> = new Map(shown.flatMap((n) => (base.has(n) ? [[n, base.get(n)!]] : [])))
  const taken = new Set([...Object.keys(scene.points), ...Object.keys(scene.objects)])
  const free = [...LETTERS, ...[...LETTERS].map((l) => `${l}1`)].filter((l) => !taken.has(l))
  // A point the scene has, under a capital letter and not shown, keeps its name when it is found
  const waiting = [...base].flatMap(([n, v]) =>
    /^[A-Z]$/.test(n) && v.kind === 'point' && !figure.has(n) ? [{ name: n, at: v.at }] : [],
  )
  const steps: Step[] = []
  for (const [i, move] of moves.entries()) {
    const value = drawn(space, figure, move)
    if (!value) return undefined
    const name = `move${i + 1}`
    const found: { of: readonly [string, string]; nth: number; at: P }[] = []
    for (const [other, v] of figure) {
      if (!isCurve(v)) continue
      meets(space, v, value).forEach((at, nth) => {
        if (at === undefined) return
        const known = [...figure.values()].some(
          (p) => p.kind === 'point' && space.distance(p.at, at) < SAME,
        )
        if (!known && !found.some((f) => space.distance(f.at, at) < SAME))
          found.push({ of: [other, name], nth, at })
      })
    }
    steps.push({ draws: name, move })
    figure.set(name, value)
    // Named as they are read: from the top, then from the left
    const place = (p: P) => space.project(p)
    found.sort((a, b) => {
      const [ax = 0, ay = 0] = place(a.at)
      const [bx = 0, by = 0] = place(b.at)
      return Math.abs(ay - by) > SAME ? by - ay : ax - bx
    })
    for (const { of, nth, at } of found) {
      const own = waiting.find((w) => space.distance(w.at, at) < SAME)?.name
      const letter = own ?? free.shift()
      if (!letter) break
      steps.push({ finds: letter, of, nth })
      figure.set(letter, { kind: 'point', at })
    }
  }
  return steps
}

/**
 * The figure with the drawing on it. A point that is not there in this position is left out;
 * undefined when a move needs one, so the drawing cannot be made here.
 */
export function drawOn<P>(
  space: Space<P>,
  base: Figure<P>,
  drawing: Drawing,
): Figure<P> | undefined {
  const figure: Figure<P> = new Map(base)
  for (const s of drawing)
    if ('draws' in s) {
      const value = drawn(space, figure, s.move)
      if (!value) return undefined
      figure.set(s.draws, value)
    } else {
      const at = meets(space, figure.get(s.of[0])!, figure.get(s.of[1])!)[s.nth]
      if (at !== undefined) figure.set(s.finds, { kind: 'point', at })
    }
  return figure
}

export const namesDrawn = (drawing: Drawing) =>
  drawing.map((s) => ('draws' in s ? s.draws : s.finds))

/** The points the last move found */
export function foundLast(drawing: Drawing): string[] {
  const last = drawing.findLastIndex((s) => 'draws' in s)
  return drawing.slice(last + 1).flatMap((s) => ('finds' in s ? [s.finds] : []))
}

/** Whether a move would draw what is already in the figure */
export function repeats<P>(space: Space<P>, ground: Ground, moves: readonly Move[], move: Move) {
  const before = drawingOf(space, ground, moves)
  const base = written(space, ground.scene)
  const figure = before && base && drawOn(space, base, before)
  const value = figure && drawn(space, figure, move)
  if (!value) return false
  return [...ground.shown, ...namesDrawn(before)].some((n) => {
    const v = figure.get(n)
    return v !== undefined && same(space, v, value)
  })
}

/** How many random places of the given points a construction is tried in, beside the one written */
const TRIALS = 4

/** The scene and the figure with its drawing, where it is written and where the given points are anywhere else */
function everywhere<P>(
  space: Space<P>,
  { scene }: Ground,
  drawing: Drawing,
): { base: Figure<P>; figure: Figure<P> }[] {
  const random = seededRandom(1)
  const start = defaultPositions(space, scene)
  const free = Object.entries(scene.points).filter(([, p]) => p.movable)
  return Array.from({ length: TRIALS + 1 }, (_, i) =>
    i === 0
      ? start
      : { ...start, ...Object.fromEntries(free.map(([n]) => [n, space.random(random)])) },
  ).flatMap((at) => {
    const e = evaluate(space, scene, at)
    const figure = e.ok && !e.degenerate ? drawOn(space, e.figure, drawing) : undefined
    return e.ok && figure ? [{ base: e.figure, figure }] : []
  })
}

export interface Verdict {
  /** How much of what was asked is there, in the way that is furthest along */
  found: number
  of: number
  done: boolean
  /** What answers it */
  names: string[]
}

/**
 * Whether the drawing has what was asked: all the objects of one of the goals. Judged wherever the
 * given points go, so what is right only by the look of one figure is not right.
 */
export function judge<P>(
  space: Space<P>,
  ground: Ground,
  drawing: Drawing,
  goals: readonly (readonly string[])[],
): Verdict {
  const figures = everywhere(space, ground, drawing)
  const mine = namesDrawn(drawing)
  const answers = (goal: string) =>
    mine.find(
      (n) =>
        figures.length > 0 &&
        figures.every(({ base, figure }) => {
          const [a, b] = [figure.get(n), base.get(goal)]
          return a !== undefined && b !== undefined && same(space, a, b)
        }),
    )
  return goals
    .map((goal) => {
      const names = goal.flatMap((g) => answers(g) ?? [])
      return { found: names.length, of: goal.length, done: names.length === goal.length, names }
    })
    .reduce((best, v) => (v.found / v.of > best.found / best.of ? v : best))
}

export interface Closed {
  corners: [string, string, string]
  /** The sides that are equal wherever the given points go: none, two or three */
  equal: string[]
}

/** The triangle the last move closes, if it closes one, and which of its sides are equal */
export function closedLast<P>(
  space: Space<P>,
  ground: Ground,
  drawing: Drawing,
): Closed | undefined {
  const last = drawing.findLast((s) => 'draws' in s)
  if (!last || !('draws' in last) || last.move[0] !== 'segment') return undefined
  const [, a, b] = last.move
  const sides = new Map<string, readonly [string, string]>()
  for (const n of ground.shown) {
    const def = ground.scene.objects[n]
    if (def && 'segment' in def && def.segment.length === 2)
      sides.set(n, def.segment as [string, string])
  }
  for (const s of drawing)
    if ('draws' in s && s.move[0] === 'segment') sides.set(s.draws, [s.move[1], s.move[2]])
  const between = (p: string, q: string) =>
    [...sides].find(([, e]) => e.includes(p) && e.includes(q))?.[0]
  const figures = everywhere(space, ground, drawing).map((e) => e.figure)
  const long = (f: Figure<P>, n: string) => {
    const v = f.get(n)
    return v?.kind === 'segment' ? v.length : Number.NaN
  }
  for (const c of new Set([...sides.values()].flat())) {
    if (c === a || c === b) continue
    const [ac, bc] = [between(a, c), between(b, c)]
    if (!ac || !bc) continue
    // Three points on one line close nothing
    const flat = figures.some((f) => {
      const [p, q, r] = [a, b, c].map((n) => f.get(n))
      return (
        p?.kind === 'point' &&
        q?.kind === 'point' &&
        r?.kind === 'point' &&
        space.area(p.at, q.at, r.at) < SAME
      )
    })
    if (flat) continue
    const all = [last.draws, ac, bc]
    const alike = (m: string, n: string) =>
      figures.length > 0 &&
      figures.every((f) => Math.abs(long(f, m) - long(f, n)) < SAME * Math.max(1, long(f, m)))
    const equal = all.filter((m) => all.some((n) => n !== m && alike(m, n)))
    return { corners: [a, b, c].sort() as Closed['corners'], equal }
  }
  return undefined
}
