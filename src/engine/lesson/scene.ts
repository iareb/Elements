// Computing a scene's figure from the positions of its free points, in any space.
// The scene says what depends on what ("C is where cA meets cB, to the left of AB"); the
// space computes it. Objects are computed in the order they are written, so each one
// may use only the names above it (check.ts reports any other use).

import { hyperbolic, nearestOnGreatCircle, sphere } from '../space/curved.ts'
import { euclidean } from '../space/euclidean.ts'
import { line, type Curve, type Space } from '../space/space.ts'
import {
  betweenIdeals,
  equidistant,
  FAR,
  horocycle,
  idealEnd,
  nearestOnCycle,
  sectionOf,
  sideBetween,
  standIn,
  toIdeal,
  type Cycle,
} from '../space/ideal.ts'
import { litBy, nearestOnRing, raysOf, ringIn, type Ring } from '../space/conic.ts'
import { bodyOf, fanOf } from '../space/polyhedron.ts'
import { crease, isFlat, minus, nearestIn, pierce, planeOf, solid } from '../space/solid.ts'
import { dot, type Vec3 } from '../space/vec3.ts'
import type { SceneDef, SpaceName } from './schema.ts'

export type Value<P> =
  | { kind: 'point'; at: P }
  /** A segment to a point at infinity has no end: its length is Infinity, and `to` only far enough to draw it */
  | { kind: 'segment'; from: P; to: P; length: number; way?: Way }
  /** The whole line through two points */
  | { kind: 'line'; a: P; b: P }
  | { kind: 'circle'; center: P; radius: number; disk?: true }
  /** A point at infinity of the hyperbolic plane: its direction, and an ordinary point to draw it by */
  | { kind: 'ideal'; direction: Vec3; at: P }
  /** A horocycle or an equidistant of the hyperbolic plane */
  | { kind: 'cycle'; cycle: Cycle }
  /** The angle from-vertex-to, in degrees, in [0, 180]; or, when whole, how far the first side turns to the left, in [0, 360) */
  | {
      kind: 'angle'
      vertex: P
      from: P
      to: P
      degrees: number
      right?: true
      whole?: true
      onCircle?: true
    }
  /**
   * A wave: its point at so many degrees, how many are drawn, and two corners of the room it
   * takes at its longest and highest, so that the view keeps still while it grows
   */
  | { kind: 'graph'; at: (degrees: number) => P; to: number; frame: [P, P] }
  /** Triangles side by side, each by its corners */
  | { kind: 'row'; triangles: P[][] }
  /** Equal segments one after the other: the bases of a row, or from tip to tip */
  | { kind: 'road'; stops: P[]; length: number }
  /** A floor of tiles, or its picture: its lines, and every other tile */
  | { kind: 'net'; lines: [P, P][]; tiles: P[][] }
  /**
   * A circle in space, or its shadow on a sheet: one curve, or the pieces the edges of the sheet
   * leave of it, each point by point; `lit` is what is inside, on the sheet
   */
  | { kind: 'conic'; arcs: P[][]; lit: P[][]; ring?: Ring }
  /**
   * A solid with flat faces, or some faces around a corner. `round`: blown up, its edges point by
   * point, each with the way out on its two sides, and points all over it
   */
  | {
      kind: 'solid'
      corners: P[]
      faces: P[][]
      edges: [P, P][]
      middle: P
      reach: number
      closed: boolean
      dark: number[]
      apart?: true
      /** Only its corners, its sides or its faces */
      are?: 'corners' | 'edges' | 'faces'
      round?: { edges: { at: P; out: [Vec3, Vec3] }[][]; skin: P[] }
    }
  /** `sides`: the way along each one, when a corner is at infinity */
  | { kind: 'polygon'; vertices: P[]; area: number; sides?: ((t: number) => P)[] }

type Lit<P> = { arcs: P[][]; lit: P[][] }

/** How a segment of the sphere goes: the long way round, or straight on a flat map */
export type Way = 'long' | 'flat'

/** Pieces a segment straight on a flat map is measured by */
const FLAT_PIECES = 512

/**
 * The point a fraction t of the way along a segment, from its first end: along the shorter arc,
 * the longer one, or straight on a flat map, latitude and longitude changing evenly.
 */
export function segmentAt<P>(space: Space<P>, s: { from: P; to: P; way?: Way }): (t: number) => P {
  const { from, to, way } = s
  if (way === 'flat') {
    const [la, lo] = space.toScene(from)
    const [lb, lob] = space.toScene(to)
    // The shorter way in longitude, east or west
    const d = lob - lo - 360 * Math.round((lob - lo) / 360)
    return (t) => space.fromScene([la + t * (lb - la), lo + t * d])
  }
  if (way === 'long') {
    const d = space.distance(from, to)
    // Backwards from the first end, the rest of the great circle
    const k = (2 * Math.PI - d) / d
    return (t) => space.along(from, to, -t * k)
  }
  return (t) => space.along(from, to, t)
}

export function segmentLength<P>(space: Space<P>, s: { from: P; to: P; way?: Way }): number {
  const d = space.distance(s.from, s.to)
  if (s.way === 'long') return 2 * Math.PI - d
  if (s.way !== 'flat') return d
  const at = segmentAt(space, s)
  let total = 0
  let previous = at(0)
  for (let i = 1; i <= FLAT_PIECES; i++) {
    const next = at(i / FLAT_PIECES)
    total += space.distance(previous, next)
    previous = next
  }
  return total
}

/** The figure for one position of the free points. An absent optional object, and whatever depends on it, is missing. */
export type Figure<P> = Map<string, Value<P>>

export type Degenerate = 'keep-last-valid' | 'suspend-measures'

export type Evaluation<P> =
  /**
   * With keep-last-valid the figure holds the free points only: the reader keeps drawing
   * the last valid figure and says why. With suspend-measures the figure is complete,
   * but angles and areas are not to be read off it.
   */
  | {
      ok: true
      figure: Figure<P>
      degenerate?: Degenerate
      blockedSide?: true
      outsideOpenCircle?: true
      oppositeEndpoints?: true
      projectionUndefined?: true
    }
  /** The construction cannot be carried out here, for the reason given */
  | { ok: false; reason: string }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SPACES: Record<SpaceName, Space<any>> = {
  euclidean,
  'poincare-disk': hyperbolic,
  sphere,
  solid,
}

/** The space a scene is computed in: the plane, the hyperbolic plane drawn in the Poincaré disk, the sphere, or space. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function spaceOf(name: SpaceName): Space<any> {
  return SPACES[name]
}

/**
 * The kind of value each name stands for, known without computing anything. A name
 * defined twice keeps its first kind, so the second definition is the only error reported.
 */
export function kindsOf(scene: SceneDef): Map<string, Value<unknown>['kind']> {
  const kinds = new Map<string, Value<unknown>['kind']>()
  for (const name of Object.keys(scene.points)) kinds.set(name, 'point')
  for (const [name, def] of Object.entries(scene.objects)) {
    if (kinds.has(name)) continue
    if ('segment' in def) kinds.set(name, 'segment')
    else if ('line' in def || 'crease' in def) kinds.set(name, 'line')
    else if ('circle' in def) kinds.set(name, 'circle')
    else if ('ideal' in def) kinds.set(name, 'ideal')
    else if ('horocycle' in def || 'equidistant' in def) kinds.set(name, 'cycle')
    else if (
      'intersection' in def ||
      'diskCentre' in def ||
      'along' in def ||
      'pierce' in def ||
      'corner' in def ||
      'turn' in def ||
      'mirror' in def ||
      'carry' in def ||
      'antipode' in def ||
      'reached' in def
    )
      kinds.set(name, 'point')
    else if ('angle' in def) kinds.set(name, 'angle')
    else if ('row' in def) kinds.set(name, def.row.of === 'triangles' ? 'row' : 'road')
    else if ('lune' in def) kinds.set(name, 'polygon')
    else if ('ring' in def || 'shadow' in def) kinds.set(name, 'conic')
    else if ('tiles' in def || 'rays' in def) kinds.set(name, 'net')
    else if ('cast' in def) kinds.set(name, kinds.get(def.cast.of) === 'net' ? 'net' : 'point')
    else if ('solid' in def || 'fan' in def || 'pieces' in def) kinds.set(name, 'solid')
    else if ('wave' in def) kinds.set(name, 'graph')
    else kinds.set(name, 'polygon')
  }
  return kinds
}

/**
 * Points closer than this, in the units of the scene, coincide; three points are on one
 * line when their triangle's area is under this many times the square of its longest side.
 */
export const DEGENERATE_EPSILON = 1e-9

/** The scene with its counts where the reader has set them, each within its limits */
export function withCounts(scene: SceneDef, set: Readonly<Record<string, number>>): SceneDef {
  if (!scene.counts || !Object.keys(scene.counts).some((n) => n in set)) return scene
  return {
    ...scene,
    counts: Object.fromEntries(
      Object.entries(scene.counts).map(([n, c]) => [
        n,
        { ...c, at: Math.min(c.to, Math.max(c.from, set[n] ?? c.at)) },
      ]),
    ),
  }
}

/** A count of the scene as its slider means it: heights and factors are in tenths */
export function amountOf(scene: SceneDef, name: string): number | undefined {
  const count = scene.counts?.[name]
  if (!count) return undefined
  return count.as === 'height' || count.as === 'factor' ? count.at / 10 : count.at
}

/** The scene with every factor at its least, and at its most: undefined when it has none */
export function factorEnds(scene: SceneDef): [SceneDef, SceneDef] | undefined {
  const factors = Object.entries(scene.counts ?? {}).filter(([, c]) => c.as === 'factor')
  if (factors.length === 0) return undefined
  const all = (end: 'from' | 'to') =>
    withCounts(scene, Object.fromEntries(factors.map(([n, c]) => [n, c[end]])))
  return [all('from'), all('to')]
}

/** The length of a segment, the degrees of an angle, the area of a polygon */
export function sizeOf(figure: Figure<unknown>, name: string): number | undefined {
  const v = figure.get(name)
  if (v?.kind === 'segment' || v?.kind === 'road') return v.length
  if (v?.kind === 'angle') return v.degrees
  if (v?.kind === 'polygon') return v.area
  return undefined
}

/** How many times another a segment or a polygon is: undefined when the other has no size */
export function timesOf(figure: Figure<unknown>, name: string, other: string): number | undefined {
  const [a, b] = [sizeOf(figure, name), sizeOf(figure, other)]
  if (a === undefined || b === undefined || b < DEGENERATE_EPSILON) return undefined
  return Number.isFinite(a / b) ? a / b : undefined
}

/** The counts some objects of a scene depend on */
export function countsOf(scene: SceneDef, names: readonly string[]): string[] {
  const whole = [scene.radius, scene.roll?.by].filter((n) => n !== undefined)
  const used = names.flatMap((n) => {
    const object = scene.objects[n]
    const def = object && 'pieces' in object ? scene.objects[object.pieces.of] : object
    if (!def) return []
    const read =
      'row' in def
        ? [def.row.count]
        : 'along' in def
          ? [def.along.times]
          : 'turn' in def
            ? [def.turn.by]
            : 'wave' in def
              ? [def.wave.to, def.wave.height, def.wave.period, def.wave.shift]
              : 'reached' in def
                ? [def.reached.at]
                : 'solid' in def
                  ? [def.solid.open, def.solid.round, def.solid.apart]
                  : 'fan' in def
                    ? [def.fan.count, def.fan.fold]
                    : []
    return read.filter((c) => typeof c === 'string' && c in (scene.counts ?? {})) as string[]
  })
  return [...new Set([...whole, ...used])]
}

/** The radius of the sphere a scene is on: 1 unless the reader changes it */
export const radiusOf = (scene: SceneDef): number =>
  (scene.radius !== undefined && scene.counts?.[scene.radius]?.at) || 1

/**
 * The area of a triangle and how far its angle sum is from 180°, in degrees. The area is in the
 * units of the scene's lengths; the angles are measured one by one, at each corner.
 */
export function bending(
  scene: SceneDef,
  triangle: Extract<Value<unknown>, { kind: 'polygon' }>,
): { area: number; excess: number } {
  const space = spaceOf(scene.space)
  const v = triangle.vertices
  const sum = v.reduce<number>(
    (s, p, i) => s + space.angle(p, v[(i + 1) % v.length], v[(i + v.length - 1) % v.length]),
    0,
  )
  return {
    area: triangle.area * radiusOf(scene) ** 2,
    excess: ((sum - (v.length - 2) * Math.PI) * 180) / Math.PI,
  }
}

export function evaluate<P>(
  space: Space<P>,
  scene: SceneDef,
  positions: Readonly<Record<string, P>>,
): Evaluation<P> {
  const figure: Figure<P> = new Map()
  const pointOf = (name: string): P | undefined => {
    const v = figure.get(name)
    return v?.kind === 'point' ? v.at : undefined
  }

  /** A point at infinity: its direction (check.ts keeps them in the hyperbolic plane, where a point is a Vec3) */
  const idealOf = (name: string): Vec3 | undefined => {
    const v = figure.get(name)
    return v?.kind === 'ideal' ? v.direction : undefined
  }
  /** A point, or one on the way to a point at infinity: as good, to say which way a line goes */
  const wayOf = (name: string, from: P): P | undefined => {
    const n = idealOf(name)
    return n ? (toIdeal(from as Vec3, n, 1) as P) : pointOf(name)
  }

  for (const name of Object.keys(scene.points)) {
    const at = positions[name]
    if (at === undefined) return { ok: false, reason: `no position for point ${name}` }
    // A point bound to a curve waits for it
    if (scene.points[name]!.on === undefined)
      figure.set(name, { kind: 'point', at: onStep(space, at, scene.points[name]!.step) })
  }

  /** A number, or a count of the scene */
  const amount = (n: number | string | undefined, otherwise: number): number =>
    (typeof n === 'string' ? amountOf(scene, n) : n) ?? otherwise

  // Judge a configuration as soon as the points of a rule are available.
  const verdict: Pick<
    Extract<Evaluation<P>, { ok: true }>,
    'degenerate' | 'blockedSide' | 'oppositeEndpoints' | 'projectionUndefined' | 'outsideOpenCircle'
  > = {}
  const halted = () => verdict.degenerate === 'keep-last-valid'
  const judged = new Set<number>()
  const judge = () =>
    scene.degenerate?.forEach((rule, i) => {
      const names = Object.values(rule.when)[0]! // Each rule has exactly one condition.
      if (judged.has(i)) return
      if ('outside-open-circle' in rule.when) {
        const [name, circleName] = rule.when['outside-open-circle']
        const p = pointOf(name)
        const circle = figure.get(circleName)
        if (p === undefined || circle?.kind !== 'circle') return
        judged.add(i)
        if (space.distance(p, circle.center) >= circle.radius - DEGENERATE_EPSILON && !halted()) {
          verdict.degenerate = rule.response
          verdict.outsideOpenCircle = true
        }
        return
      }
      if ('coincident' in rule.when) {
        const ends = names.map(idealOf)
        if (ends.every((p): p is Vec3 => p !== undefined)) {
          judged.add(i)
          const equal = ends.some(([x, y], i) =>
            ends.some(([u, v], j) => j > i && Math.hypot(x - u, y - v) < DEGENERATE_EPSILON),
          )
          if (equal && !halted()) verdict.degenerate = rule.response
          return
        }
      }
      const pts = names.map(pointOf)
      if (pts.some((p) => p === undefined)) return
      judged.add(i)
      const ps = pts as P[]
      const [a, b, p, q] = ps as [P, P, P, P]
      const wrongSide =
        'not-opposite' in rule.when &&
        (collinear(space, a, b, p) ||
          collinear(space, a, b, q) ||
          space.side(a, b, p) * space.side(a, b, q) >= 0)
      const oppositeEndpoints =
        'antipodal' in rule.when &&
        ps.some((p, i) =>
          ps.some((q, j) => j > i && Math.PI - space.distance(p, q) < DEGENERATE_EPSILON),
        )
      const hit =
        'coincident' in rule.when
          ? ps.some((p, i) => ps.some((q, j) => j > i && space.distance(p, q) < DEGENERATE_EPSILON))
          : 'collinear' in rule.when
            ? collinear(space, a, b, p)
            : wrongSide || oppositeEndpoints
      if (hit && !halted()) {
        verdict.degenerate = rule.response
        if (wrongSide) verdict.blockedSide = true
        if (oppositeEndpoints) verdict.oppositeEndpoints = true
      }
    })
  judge()
  if (halted()) return { ok: true, figure, ...verdict }

  /** A length written as a number, or as the name of a segment already there */
  const lengthOf = (length: number | string): number | undefined => {
    // The engine's sphere has radius 1: on a larger one the same length is a smaller arc
    if (typeof length === 'number') return length / radiusOf(scene)
    const v = figure.get(length)
    return v?.kind === 'segment' ? v.length : undefined
  }

  /** A circle, a line, or the whole line through a segment */
  const curveOf = (name: string): Curve<P> | undefined => {
    const v = figure.get(name)
    if (v?.kind === 'circle') return { kind: 'circle', center: v.center, radius: v.radius }
    if (v?.kind === 'segment') return line(v.from, v.to)
    if (v?.kind === 'line') return line(v.a, v.b)
    if (v?.kind === 'cycle') return sectionOf(v.cycle) as Curve<P>
    return undefined
  }

  /** The points bound to a curve, once it is there */
  const settle = (track: string) => {
    for (const [name, p] of Object.entries(scene.points)) {
      const v = figure.get(track)
      if (p.on !== track || !v) continue
      const at = nearest(space, v, positions[name]!)
      if (at === undefined || !space.project(at).every(Number.isFinite)) {
        verdict.degenerate = 'keep-last-valid'
        verdict.projectionUndefined = true
        return
      }
      figure.set(name, { kind: 'point', at: p.step ? onStepOf(space, v, at, p.step) : at })
    }
    judge()
  }

  let done: string | undefined
  for (const [name, def] of Object.entries(scene.objects)) {
    if (done !== undefined) settle(done)
    if (halted()) return { ok: true, figure, ...verdict }
    done = name
    if ('ideal' in def) {
      const [a, b] = def.ideal.map(pointOf)
      if (a === undefined || b === undefined) continue
      if (space.distance(a, b) < DEGENERATE_EPSILON)
        return {
          ok: false,
          reason: `${name}: ${def.ideal.join(' and ')} coincide, so no direction`,
        }
      const direction = idealEnd(a as Vec3, b as Vec3)
      figure.set(name, { kind: 'ideal', direction, at: standIn(direction) as P })
      judge()
    } else if ('horocycle' in def) {
      const [n, p] = [idealOf(def.horocycle.center), pointOf(def.horocycle.through)]
      if (n === undefined || p === undefined) continue
      figure.set(name, { kind: 'cycle', cycle: horocycle(n, p as Vec3) })
    } else if ('equidistant' in def) {
      const [l, p] = [curveOf(def.equidistant.of), pointOf(def.equidistant.through)]
      if (l?.kind !== 'line' || p === undefined) continue
      figure.set(name, { kind: 'cycle', cycle: equidistant(l.a as Vec3, l.b as Vec3, p as Vec3) })
    } else if ('segment' in def && def.segment.some(idealOf)) {
      const [i, j] = def.segment.some((n, k) => k === 0 && idealOf(n)) ? [1, 0] : [0, 1]
      const [from, n] = [pointOf(def.segment[i]!), idealOf(def.segment[j]!)]
      if (from === undefined || n === undefined) continue
      const to = toIdeal(from as Vec3, n, FAR) as P
      figure.set(name, { kind: 'segment', from, to, length: Infinity })
    } else if ('segment' in def) {
      const [a, b] = def.segment.map(pointOf)
      if (a === undefined || b === undefined) continue
      const s = { from: a, to: b, ...(def.way && { way: def.way }) }
      figure.set(name, { kind: 'segment', ...s, length: segmentLength(space, s) })
    } else if ('line' in def && def.line.some(idealOf)) {
      const [m, n] = def.line.map(idealOf)
      const p = def.line.map(pointOf).find((x) => x !== undefined)
      if (m && n) {
        if (Math.hypot(m[0] - n[0], m[1] - n[1]) < DEGENERATE_EPSILON)
          return {
            ok: false,
            reason: `${name}: ${def.line.join(' and ')} are one point at infinity`,
          }
        const [a, b] = betweenIdeals(m, n) as [P, P]
        figure.set(name, { kind: 'line', a, b })
      } else if (p !== undefined)
        figure.set(name, { kind: 'line', a: p, b: toIdeal(p as Vec3, (m ?? n)!, 1) as P })
    } else if ('line' in def) {
      const [a, b] = def.line.map(pointOf)
      if (a === undefined || b === undefined) continue
      const d = space.distance(a, b)
      if (
        d < DEGENERATE_EPSILON ||
        (space.kind === 'spherical' && Math.PI - d < DEGENERATE_EPSILON)
      ) {
        if (def.optional) continue
        return { ok: false, reason: `${name}: ${def.line.join(' and ')} do not determine one line` }
      }
      figure.set(name, { kind: 'line', a, b })
    } else if ('pierce' in def) {
      // Only in space (check.ts), where a point is a Vec3
      const [l, sheet] = [curveOf(def.pierce.line), figure.get(def.pierce.sheet)]
      if (l?.kind !== 'line' || sheet?.kind !== 'polygon') continue
      const s = planeOf(sheet.vertices as Vec3[])
      const at = s && pierce(l.a as Vec3, l.b as Vec3, s)
      if (!at)
        return { ok: false, reason: `${name}: ${def.pierce.line} runs along ${def.pierce.sheet}` }
      figure.set(name, { kind: 'point', at: at as P })
    } else if ('tiles' in def) {
      const sheet = figure.get(def.tiles.in)
      if (sheet?.kind !== 'polygon') continue
      const net = tilesOf(space, sheet.vertices, def.tiles.by)
      figure.set(name, def.tiles.bare ? { ...net, tiles: [] } : net)
    } else if ('cast' in def) {
      const [of, sheet] = [figure.get(def.cast.of), figure.get(def.cast.on)]
      const eye = pointOf(def.cast.from) as Vec3 | undefined
      if (!of || !eye || sheet?.kind !== 'polygon') continue
      const s = planeOf(sheet.vertices as Vec3[])
      if (of.kind === 'point') {
        const at = s && pierce(eye, of.at as Vec3, s)
        if (!at)
          return { ok: false, reason: `${name}: seen from there it is level with ${def.cast.on}` }
        figure.set(name, { kind: 'point', at: at as P })
      } else if (of.kind === 'net') {
        // What is not in front of the eye has no picture
        const seen = (ps: readonly P[]) => {
          const out = ps.map((p) => s && pierce(eye, p as Vec3, s))
          return out.every((q, i) => q && dot(minus(q, eye), minus(ps[i] as Vec3, eye)) > 0)
            ? (out as P[])
            : undefined
        }
        figure.set(name, {
          kind: 'net',
          lines: of.lines.flatMap((l) => [seen(l) ?? []].filter((x) => x.length > 0)) as [P, P][],
          tiles: of.tiles.flatMap((t) => [seen(t) ?? []].filter((x) => x.length > 0)),
        })
      }
    } else if ('ring' in def) {
      const [c, p] = [pointOf(def.ring.center), pointOf(def.ring.through)] as (Vec3 | undefined)[]
      const sheet = figure.get(def.ring.in)
      if (!c || !p || sheet?.kind !== 'polygon') continue
      const s = planeOf(sheet.vertices as Vec3[])
      const ring = s && ringIn(s, c, p)
      if (!ring) return { ok: false, reason: `${name}: its centre and its point coincide` }
      figure.set(name, { kind: 'conic', arcs: [ring.points as P[]], lit: [], ring })
    } else if ('shadow' in def || 'rays' in def) {
      const { of, from, on, both } = 'shadow' in def ? def.shadow : def.rays
      const [v, eye, sheet] = [figure.get(of), pointOf(from) as Vec3 | undefined, figure.get(on)]
      if (v?.kind !== 'conic' || !v.ring || !eye || sheet?.kind !== 'polygon') continue
      const corners = sheet.vertices as Vec3[]
      if ('rays' in def) {
        const lines = raysOf(v.ring, eye, corners, def.rays.by, both) as [P, P][]
        figure.set(name, { kind: 'net', lines, tiles: [] })
      } else figure.set(name, { kind: 'conic', ...(litBy(v.ring, eye, corners, both) as Lit<P>) })
    } else if ('solid' in def) {
      const { is, at, size, open, round, apart, split } = def.solid
      const middle = pointOf(at) as Vec3 | undefined
      if (!middle) continue
      const part = (count?: string) => amount(count, 0) / 100
      const shown = { open: part(open), round: part(round), apart: part(apart), split }
      figure.set(name, {
        kind: 'solid',
        ...bodyOf(is, middle, size, shown),
      } as Value<unknown> as Value<P>)
    } else if ('pieces' in def) {
      const whole = figure.get(def.pieces.of)
      if (whole?.kind === 'solid') figure.set(name, { ...whole, are: def.pieces.are })
    } else if ('fan' in def) {
      const { sides, count, at, size, fold } = def.fan
      const tip = pointOf(at) as Vec3 | undefined
      if (!tip) continue
      const body = fanOf(sides, amount(count, 3), tip, size, amount(fold, 0) / 100)
      figure.set(name, { kind: 'solid', ...body } as Value<unknown> as Value<P>)
    } else if ('crease' in def) {
      const sheets = def.crease.map((n) => {
        const v = figure.get(n)
        return v?.kind === 'polygon' ? (v.vertices as Vec3[]) : undefined
      })
      if (!sheets[0] || !sheets[1]) continue
      const [s, t] = sheets.map((v) => planeOf(v!))
      const shared = s && t && crease(s, t, sheets[0][0]!)
      if (!shared)
        return { ok: false, reason: `${name}: ${def.crease.join(' and ')} are parallel sheets` }
      figure.set(name, { kind: 'line', a: shared[0] as P, b: shared[1] as P })
    } else if ('corner' in def) {
      const [level, above] = def.corner.map(pointOf)
      if (level === undefined || above === undefined) continue
      const at = space.fromScene([space.toScene(above)[0], space.toScene(level)[1]])
      figure.set(name, { kind: 'point', at })
    } else if ('circle' in def) {
      const c = pointOf(def.circle.center)
      if (c === undefined) continue
      let radius: number | undefined
      if ('through' in def.circle) {
        const through = pointOf(def.circle.through)
        if (through === undefined) continue
        radius = space.distance(c, through) // Postulate 3: the circle with centre c through a point
      } else radius = lengthOf(def.circle.radius)
      if (radius === undefined) continue
      figure.set(name, { kind: 'circle', center: c, radius, disk: def.disk })
      judge()
    } else if ('diskCentre' in def) {
      const circle = figure.get(def.diskCentre)
      if (circle?.kind !== 'circle') continue
      const [x, y, t] = circle.center as Vec3
      // Substituting disk coordinates in the hyperboloid circle equation and completing
      // the squares gives the centre on the sheet, including a circle centred at the origin.
      const scale = t + Math.cosh(circle.radius)
      const at = space.fromScene([x / scale, y / scale])
      figure.set(name, { kind: 'point', at })
    } else if ('intersection' in def) {
      const [n1, n2] = def.intersection
      const [c1, c2] = [curveOf(n1), curveOf(n2)]
      if (c1 === undefined || c2 === undefined) continue
      for (const [n, c] of [
        [n1, c1],
        [n2, c2],
      ] as const)
        if (c.kind === 'line' && space.distance(c.a, c.b) < DEGENERATE_EPSILON)
          return { ok: false, reason: `${name}: ${n} has no length, so it has no line` }
      const regions = (def.within ?? []).map((region) => region.map(pointOf))
      const meetings = space.meet(c1, c2).filter((x) =>
        regions.every(([a, b, reference]) => {
          if (a === undefined || b === undefined || reference === undefined) return false
          const direction = space.side(a, b, reference)
          return (
            Math.abs(direction) > DEGENERATE_EPSILON &&
            Math.sign(direction) * space.side(a, b, x) > DEGENERATE_EPSILON
          )
        }),
      )
      let found: P | undefined
      let where = ''
      if (def.pick && 'only' in def.pick) {
        if (meetings.length === 1) found = meetings[0]
        where = ' at exactly one point'
      } else if (def.pick) {
        const [side, by] =
          'left-of' in def.pick
            ? (['left', def.pick['left-of']] as const)
            : (['right', def.pick['right-of']] as const)
        const [p, q] = by.map(pointOf)
        if (p === undefined || q === undefined) continue
        const sign = side === 'left' ? 1 : -1
        const tolerance =
          space.kind === 'spherical' && meetings.length === 1 ? DEGENERATE_EPSILON : 0
        found = meetings.find((x) => sign * space.side(p, q, x) > tolerance)
        where = ` to the ${side} of ${by.join('')}`
      } else found = meetings[0]
      if (found === undefined) {
        if (def.optional) continue
        return { ok: false, reason: `${name}: ${n1} and ${n2} do not meet${where}` }
      }
      figure.set(name, { kind: 'point', at: found })
    } else if ('along' in def) {
      const from = pointOf(def.along.from)
      const [d1, d2] = def.along.direction.map(pointOf)
      if (from === undefined || d1 === undefined || d2 === undefined) continue
      const length = space.distance(d1, d2)
      if (length < DEGENERATE_EPSILON && def.along.times !== undefined) {
        // So many times nothing: the starting point itself
        figure.set(name, { kind: 'point', at: from })
        continue
      }
      if (length < DEGENERATE_EPSILON)
        return {
          ok: false,
          reason: `${name}: the direction ${def.along.direction.join('')} has no length`,
        }
      // A short ray or its transport is undefined between antipodes. A later scene guard may explain it.
      if (
        space.kind === 'spherical' &&
        Math.PI - Math.max(length, space.distance(d1, from)) < DEGENERATE_EPSILON
      )
        continue
      // Carry the direction to the starting point, then walk the length wanted along it
      const ahead = space.carry
        ? space.carry(d2, d1, from)
        : space.apply(space.translation(d1, from), d2)
      const wanted = lengthOf(def.along.length ?? length)
      if (wanted === undefined) continue
      const many = def.along.times
      const times = typeof many === 'string' ? amountOf(scene, many) : (many ?? wanted / length)
      if (times === undefined) continue
      const at = space.along(from, ahead, times)
      if (space.project(at).every(Number.isFinite)) figure.set(name, { kind: 'point', at })
    } else if ('turn' in def) {
      const [p, o] = [pointOf(def.turn.point), pointOf(def.turn.around)]
      const by = def.turn.by
      const angle = typeof by === 'string' ? figure.get(by) : undefined
      if (p === undefined || o === undefined) continue
      const counted = typeof by === 'number' || by in (scene.counts ?? {})
      if (!counted && angle?.kind !== 'angle') continue
      const degrees = angle?.kind === 'angle' ? angle.degrees : amount(by, 0)
      const theta = ((def.turn.clockwise ? -degrees : degrees) * Math.PI) / 180
      figure.set(name, { kind: 'point', at: space.apply(space.rotation(o, theta), p) })
    } else if ('carry' in def) {
      const [p, a, b] = [def.carry.point, def.carry.from, def.carry.to].map(pointOf)
      if (p === undefined || a === undefined || b === undefined) continue
      if (space.distance(a, b) < DEGENERATE_EPSILON)
        return { ok: false, reason: `${name}: from and to coincide, so no direction` }
      figure.set(name, {
        kind: 'point',
        at: space.carry ? space.carry(p, a, b) : space.apply(space.translation(a, b), p),
      })
    } else if ('row' in def) {
      const [a, b, c] = def.row.triangle.map(pointOf)
      const count = scene.counts?.[def.row.count]?.at
      if (a === undefined || b === undefined || c === undefined || count === undefined) continue
      if (space.distance(a, c) < DEGENERATE_EPSILON)
        return { ok: false, reason: `${name}: the base has no length, so no row` }
      figure.set(name, row(space, [a, b, c], count, def.row.of))
    } else if ('mirror' in def) {
      const p = pointOf(def.mirror.point)
      const a = pointOf(def.mirror.in[0])
      const b = a === undefined ? undefined : wayOf(def.mirror.in[1], a)
      if (p === undefined || a === undefined || b === undefined) continue
      if (space.distance(a, b) < DEGENERATE_EPSILON)
        return { ok: false, reason: `${name}: ${def.mirror.in.join(' and ')} coincide, so no line` }
      figure.set(name, { kind: 'point', at: space.apply(space.reflection(a, b), p) })
    } else if ('lune' in def) {
      const [a, n, b] = def.lune.map(pointOf)
      if (a === undefined || n === undefined || b === undefined) continue
      if (Number.isFinite(space.angle(n, a, b))) figure.set(name, lune(space, a, n, b))
    } else if ('antipode' in def) {
      // Only on the sphere (check.ts), where a point is a unit vector of ℝ³
      const p = pointOf(def.antipode) as Vec3 | undefined
      if (p === undefined) continue
      figure.set(name, { kind: 'point', at: [-p[0], -p[1], -p[2]] as unknown as P })
    } else if ('angle' in def) {
      const v = pointOf(def.angle[1])
      if (v === undefined) continue
      let [a, b] = [wayOf(def.angle[0], v), wayOf(def.angle[2], v)]
      if (a === undefined || b === undefined) continue
      const close = (p: P, q: P) => space.distance(p, q) < DEGENERATE_EPSILON
      if ((def.distinct || def.excluding) && (close(a, v) || close(b, v) || close(a, b))) continue
      if (def.excluding) {
        const outside = pointOf(def.excluding)
        if (outside === undefined || close(outside, a) || close(outside, b)) continue
        // The counterclockwise arc from a to b sits on the right of the directed chord.
        if (space.side(a, b, outside) < 0) [a, b] = [b, a]
      }
      const smaller = (space.angle(v, a, b) * 180) / Math.PI
      if (!Number.isFinite(smaller)) continue
      const whole = def.whole || def.excluding
      const degrees = whole && space.side(v, a, b) < 0 ? 360 - smaller : smaller
      figure.set(name, {
        kind: 'angle',
        vertex: v,
        from: a,
        to: b,
        degrees,
        ...(def.right && { right: true }),
        ...(whole && { whole: true }),
        ...(def.excluding && { onCircle: true }),
      })
    } else if ('wave' in def) {
      const { to, height, period, shift } = def.wave
      const each = degreesOf(scene) ?? 1
      const [h, p, s] = [amount(height, 1), amount(period, 360), amount(shift, 0)]
      /** The most a number can become under its slider */
      const most = (n: number | string | undefined, now: number) => {
        const count = typeof n === 'string' ? scene.counts?.[n] : undefined
        return count ? (now * count.to) / (count.at || 1) : now
      }
      const [far, high] = [
        typeof to === 'string' ? (scene.counts?.[to]?.to ?? 0) : to,
        Math.abs(h === 0 ? 1 : most(height, h)),
      ]
      figure.set(name, {
        kind: 'graph',
        at: (d) => space.fromScene([d / each, h * Math.sin((2 * Math.PI * (d - s)) / p)]),
        to: amount(to, 0),
        frame: [space.fromScene([0, -high]), space.fromScene([far / each, high])],
      })
    } else if ('reached' in def) {
      const wave = figure.get(def.reached.wave)
      if (wave?.kind !== 'graph') continue
      figure.set(name, { kind: 'point', at: wave.at(amount(def.reached.at, 0)) })
    } else if (def.polygon.some(idealOf)) {
      // A triangle with corners at infinity, where the angle is 0: its area is the defect
      const corners = def.polygon.map((n) => {
        const v = figure.get(n)
        return v?.kind === 'ideal' || v?.kind === 'point' ? v.at : undefined
      })
      if (corners.some((p) => p === undefined)) continue
      const angles = def.polygon.map((n, i) => {
        const v = pointOf(n)
        if (v === undefined) return 0
        const [a, b] = [1, 2].map((k) => wayOf(def.polygon[(i + k) % 3]!, v)) as [P, P]
        return space.angle(v, a, b)
      })
      figure.set(name, {
        kind: 'polygon',
        vertices: corners as P[],
        area: Math.PI - angles.reduce((s, x) => s + x, 0),
        sides: def.polygon.map((n, i) => {
          const [p, q] = [n, def.polygon[(i + 1) % 3]!].map((name) => {
            const ideal = idealOf(name)
            return ideal ? { ideal } : { point: pointOf(name) as Vec3 }
          })
          return sideBetween(p!, q!) as (t: number) => P
        }),
      })
    } else {
      const vertices = def.polygon.map(pointOf)
      if (vertices.some((p) => p === undefined)) continue
      const ps = vertices as P[]
      if (scene.space === 'solid' && !isFlat(ps as Vec3[]))
        return { ok: false, reason: `${name}: its corners are not on one sheet, or are in a row` }
      figure.set(name, { kind: 'polygon', vertices: ps, area: polygonArea(space, ps) })
    }
  }
  if (done !== undefined) settle(done)
  return { ok: true, figure, ...verdict }
}

/**
 * The area of a polygon whose sides do not cross, hollow or not: the triangles from its first
 * vertex, added when they turn one way and taken away when they turn the other. On the sphere
 * the polygon is a small one, with every such triangle inside a hemisphere.
 */
export function polygonArea<P>(space: Space<P>, vertices: readonly P[]): number {
  const first = vertices[0]!
  let total = 0
  for (let i = 1; i + 1 < vertices.length; i++) {
    const [a, b] = [vertices[i]!, vertices[i + 1]!]
    total += Math.sign(space.side(first, a, b)) * space.area(first, a, b)
  }
  return Math.abs(total)
}

/**
 * A triangle ABC and its copies, each slid from the one before by as much as A from C: one
 * motion of the space repeated, so on the sphere the row goes round and comes back.
 */
export function row<P>(
  space: Space<P>,
  triangle: readonly P[],
  count: number,
  of: 'triangles' | 'bases' | 'tips',
): Extract<Value<P>, { kind: 'row' | 'road' }> {
  const [a, b, c] = triangle as [P, P, P]
  const slide = space.translation(a, c)
  const triangles = [[a, b, c]]
  while (triangles.length < count)
    triangles.push(triangles.at(-1)!.map((p) => space.apply(slide, p)))
  if (of === 'triangles') return { kind: 'row', triangles }
  const stops = of === 'tips' ? triangles.map((t) => t[1]!) : [a, ...triangles.map((t) => t[2]!)]
  // Its pieces are equal, whatever the way round: on the sphere the road can be longer than a turn
  const piece = stops.length > 1 ? space.distance(stops[0]!, stops[1]!) : 0
  return { kind: 'road', stops, length: piece * (stops.length - 1) }
}

/** Points along each half great circle of a slice of the sphere */
const LUNE_PIECES = 24

/**
 * The slice of the sphere between the half great circles from n through a and through b, as a
 * polygon: its edge point by point, from n to the point opposite and back. Its area is twice its
 * angle at n, on the sphere of radius 1 (a whole hemisphere, at 180°, is 2π).
 */
export function lune<P>(space: Space<P>, a: P, n: P, b: P): Extract<Value<P>, { kind: 'polygon' }> {
  const half = (p: P) => {
    const k = Math.PI / space.distance(n, p)
    return Array.from({ length: LUNE_PIECES - 1 }, (_, i) =>
      space.along(n, p, (k * (i + 1)) / LUNE_PIECES),
    )
  }
  const opposite = space.along(n, a, Math.PI / space.distance(n, a))
  return {
    kind: 'polygon',
    vertices: [n, ...half(a), opposite, ...half(b).reverse()],
    area: 2 * space.angle(n, a, b),
  }
}

/** How many degrees a unit of the axis across is, when it is in degrees */
export const degreesOf = (scene: SceneDef): number | undefined =>
  typeof scene.axes === 'object' ? scene.axes.degrees : undefined

/** The nearest point whose two numbers are whole multiples of a step */
function onStep<P>(space: Space<P>, p: P, step: number | undefined): P {
  if (!step) return p
  const [x, y] = space.toScene(p)
  // Through the number of steps, and rounded: 3 × 0.1 is not 0.3 for a computer
  const jump = (n: number) => Number((Math.round(n / step) * step).toFixed(9))
  return space.fromScene([jump(x), jump(y)])
}

/** The nearest point of a circle whose place, in degrees from the right of the centre, is a multiple of a step */
function onStepOf<P>(space: Space<P>, v: Value<P>, p: P, step: number): P {
  if (v.kind !== 'circle') return p
  const [[cx, cy], [x, y]] = [space.toScene(v.center), space.toScene(p)]
  const degrees = Math.round((Math.atan2(y - cy, x - cx) * 180) / Math.PI / step) * step
  const t = (degrees * Math.PI) / 180
  return space.fromScene([cx + v.radius * Math.cos(t), cy + v.radius * Math.sin(t)])
}

/** The lines of a floor of tiles, and every other tile, in a sheet with four corners */
function tilesOf<P>(
  space: Space<P>,
  [a, b, c, d]: readonly P[],
  [across, deep]: readonly [number, number],
): Extract<Value<P>, { kind: 'net' }> {
  const at = (i: number, j: number) =>
    space.along(space.along(a!, b!, i / across), space.along(d!, c!, i / across), j / deep)
  const upTo = (n: number) => Array.from({ length: n + 1 }, (_, i) => i)
  // Tile by tile, so that a picture can leave out what is behind the eye
  const lines = [
    ...upTo(across).flatMap((i) => upTo(deep - 1).map((j): [P, P] => [at(i, j), at(i, j + 1)])),
    ...upTo(deep).flatMap((j) => upTo(across - 1).map((i): [P, P] => [at(i, j), at(i + 1, j)])),
  ]
  const tiles = upTo(across - 1).flatMap((i) =>
    upTo(deep - 1).flatMap((j) =>
      (i + j) % 2 ? [] : [[at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]],
    ),
  )
  return { kind: 'net', lines, tiles }
}

/** The point of a segment, a line, a circle or a sheet nearest to a given one */
function nearest<P>(space: Space<P>, v: Value<P>, p: P): P | undefined {
  if (v.kind === 'conic') return v.ring ? (nearestOnRing(v.ring, p as Vec3) as P) : p
  if (space.carry && (v.kind === 'segment' || v.kind === 'line' || v.kind === 'polygon'))
    return nearestIn(
      v as Extract<Value<Vec3>, { kind: 'segment' | 'line' | 'polygon' }>,
      p as Vec3,
    ) as P
  if (v.kind === 'circle') {
    const d = space.distance(v.center, p)
    // From the centre every point of the circle is as near: straight up, as a reader would expect
    const radialDirectionMissing =
      d < DEGENERATE_EPSILON || (space.kind === 'spherical' && Math.PI - d < DEGENERATE_EPSILON)
    const toward = radialDirectionMissing ? space.fromScene(offCentre(space, v.center)) : p
    const reach = space.distance(v.center, toward)
    return space.along(v.center, toward, v.radius / reach)
  }
  if (v.kind === 'cycle') return nearestOnCycle(v.cycle, p as Vec3) as P
  if (v.kind !== 'line' && v.kind !== 'segment') return p
  const [a, b] = v.kind === 'line' ? [v.a, v.b] : [v.from, v.to]
  if (space.distance(a, b) < DEGENERATE_EPSILON) return a
  // On the sphere project into the centre plane; the midpoint to a reflection can be unstable.
  const foot =
    space.kind === 'spherical'
      ? (nearestOnGreatCircle(a as Vec3, b as Vec3, p as Vec3) as P | undefined)
      : space.along(p, space.apply(space.reflection(a, b), p), 0.5)
  if (v.kind === 'line' || foot === undefined) return foot
  const length = space.distance(a, b)
  const inside = space.distance(a, foot) <= length && space.distance(foot, b) <= length
  return inside ? foot : space.distance(a, p) <= space.distance(b, p) ? a : b
}

function offCentre<P>(space: Space<P>, centre: P): [number, number] {
  const [x, y] = space.toScene(centre)
  return space.kind === 'spherical' ? [x > 0 ? x - 1 : x + 1, y] : [x, y + (y > 0 ? -0.1 : 0.1)]
}

/**
 * The figure with some points and angles elsewhere, and whatever is drawn on them following:
 * what a movement shows on its way. Points found by a construction stay where they are.
 */
export function withMoved<P>(
  space: Space<P>,
  scene: SceneDef,
  figure: Figure<P>,
  moved: ReadonlyMap<string, Value<P>>,
): Figure<P> {
  const out: Figure<P> = new Map(figure)
  for (const [name, v] of moved) out.set(name, v)
  const at = (name: string): P | undefined => {
    const v = out.get(name)
    return v?.kind === 'point' ? v.at : undefined
  }
  for (const [name, def] of Object.entries(scene.objects)) {
    const names =
      'segment' in def
        ? def.segment
        : 'polygon' in def
          ? def.polygon
          : 'angle' in def
            ? def.angle
            : 'lune' in def
              ? def.lune
              : undefined
    if (!names || moved.has(name) || !names.some((n) => moved.has(n))) continue
    const v = figure.get(name)
    const p = names.map(at)
    if (!v || p.some((x) => x === undefined)) continue
    const [a, b, c] = p as P[]
    if (v.kind === 'segment') {
      const s = { ...v, from: a!, to: b! }
      out.set(name, { ...s, length: segmentLength(space, s) })
    } else if (v.kind === 'angle') out.set(name, { ...v, from: a!, vertex: b!, to: c! })
    else if (v.kind === 'polygon')
      out.set(
        name,
        'lune' in def
          ? lune(space, a!, b!, c!)
          : { ...v, vertices: p as P[], area: polygonArea(space, p as P[]) },
      )
  }
  return out
}

/**
 * Three points on one geodesic: their triangle is flat compared with its longest side.
 * On the sphere three points can also lie on one great circle all around it, each angle a
 * straight angle: the "triangle" is then a hemisphere, with area 2π, and is flat too.
 */
function collinear<P>(space: Space<P>, a: P, b: P, c: P): boolean {
  const longest = Math.max(space.distance(a, b), space.distance(b, c), space.distance(c, a))
  // An antipodal pair and any third point lie on a common great circle.
  if (space.kind === 'spherical' && Math.PI - longest < DEGENERATE_EPSILON) return true
  if (space.area(a, b, c) <= DEGENERATE_EPSILON * Math.max(1, longest * longest)) return true
  const angles = [space.angle(a, b, c), space.angle(b, c, a), space.angle(c, a, b)]
  return angles.every((x) => Math.PI - x <= DEGENERATE_EPSILON)
}

/** The positions written in the scene file. */
export function defaultPositions<P>(
  space: Space<P>,
  scene: SceneDef,
  example?: string,
): Record<string, P> {
  const overrides = example ? scene.examples?.[example]?.points : undefined
  return Object.fromEntries(
    Object.entries(scene.points).map(([n, p]) => [n, space.fromScene(overrides?.[n] ?? p.at)]),
  )
}
