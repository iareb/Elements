// Computing a scene's figure from the positions of its free points, in any space.
// The scene says what depends on what ("C is where cA meets cB, to the left of AB"); the
// space computes it. Objects are computed in the order they are written, so each one
// may use only the names above it (check.ts reports any other use).

import { hyperbolic, sphere } from '../space/curved.ts'
import { euclidean } from '../space/euclidean.ts'
import { line, type Curve, type Space } from '../space/space.ts'
import type { SceneDef, SpaceName } from './schema.ts'

export type Value<P> =
  | { kind: 'point'; at: P }
  | { kind: 'segment'; from: P; to: P; length: number }
  /** The whole line through two points */
  | { kind: 'line'; a: P; b: P }
  | { kind: 'circle'; center: P; radius: number }
  /** The angle from-vertex-to, in degrees, in [0, 180] */
  | { kind: 'angle'; vertex: P; from: P; to: P; degrees: number }
  | { kind: 'polygon'; vertices: P[] }

/** The figure for one position of the free points. An absent optional object, and whatever depends on it, is missing. */
export type Figure<P> = Map<string, Value<P>>

export type Degenerate = 'keep-last-valid' | 'suspend-measures'

export type Evaluation<P> =
  /**
   * With keep-last-valid the figure holds the free points only: the reader keeps drawing
   * the last valid figure and says why. With suspend-measures the figure is complete,
   * but angles and areas are not to be read off it.
   */
  | { ok: true; figure: Figure<P>; degenerate?: Degenerate }
  /** The construction cannot be carried out here, for the reason given */
  | { ok: false; reason: string }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SPACES: Record<SpaceName, Space<any>> = {
  euclidean,
  'poincare-disk': hyperbolic,
  sphere,
}

/** The space a scene is computed in: the plane, the hyperbolic plane drawn in the Poincaré disk, or the sphere. */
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
    else if ('line' in def) kinds.set(name, 'line')
    else if ('circle' in def) kinds.set(name, 'circle')
    else if ('intersection' in def || 'along' in def || 'corner' in def) kinds.set(name, 'point')
    else if ('angle' in def) kinds.set(name, 'angle')
    else kinds.set(name, 'polygon')
  }
  return kinds
}

/**
 * Points closer than this, in the units of the scene, coincide; three points are on one
 * line when their triangle's area is under this many times the square of its longest side.
 */
export const DEGENERATE_EPSILON = 1e-9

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

  for (const name of Object.keys(scene.points)) {
    const at = positions[name]
    if (at === undefined) return { ok: false, reason: `no position for point ${name}` }
    figure.set(name, { kind: 'point', at })
  }

  // Degenerate configurations are judged on the free points, before building on them
  let degenerate: Degenerate | undefined
  for (const rule of scene.degenerate ?? []) {
    const names = 'coincident' in rule.when ? rule.when.coincident : rule.when.collinear
    const pts = names.map(pointOf)
    if (pts.some((p) => p === undefined)) continue
    const ps = pts as P[]
    const hit =
      'coincident' in rule.when
        ? ps.some((p, i) => ps.some((q, j) => j > i && space.distance(p, q) < DEGENERATE_EPSILON))
        : collinear(space, ps[0]!, ps[1]!, ps[2]!)
    if (hit && degenerate !== 'keep-last-valid') degenerate = rule.response
  }
  if (degenerate === 'keep-last-valid') return { ok: true, figure, degenerate }

  /** A circle, a line, or the whole line through a segment */
  const curveOf = (name: string): Curve<P> | undefined => {
    const v = figure.get(name)
    if (v?.kind === 'circle') return { kind: 'circle', center: v.center, radius: v.radius }
    if (v?.kind === 'segment') return line(v.from, v.to)
    if (v?.kind === 'line') return line(v.a, v.b)
    return undefined
  }

  for (const [name, def] of Object.entries(scene.objects)) {
    if ('segment' in def) {
      const [a, b] = def.segment.map(pointOf)
      if (a === undefined || b === undefined) continue
      figure.set(name, { kind: 'segment', from: a, to: b, length: space.distance(a, b) })
    } else if ('line' in def) {
      const [a, b] = def.line.map(pointOf)
      if (a === undefined || b === undefined) continue
      if (space.distance(a, b) < DEGENERATE_EPSILON)
        return { ok: false, reason: `${name}: ${def.line.join(' and ')} coincide, so no one line` }
      figure.set(name, { kind: 'line', a, b })
    } else if ('corner' in def) {
      const [level, above] = def.corner.map(pointOf)
      if (level === undefined || above === undefined) continue
      const at = space.fromScene([space.toScene(above)[0], space.toScene(level)[1]])
      figure.set(name, { kind: 'point', at })
    } else if ('circle' in def) {
      const c = pointOf(def.circle.center)
      if (c === undefined) continue
      let radius: number
      if ('through' in def.circle) {
        const through = pointOf(def.circle.through)
        if (through === undefined) continue
        radius = space.distance(c, through) // Postulate 3: the circle with centre c through a point
      } else radius = def.circle.radius
      figure.set(name, { kind: 'circle', center: c, radius })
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
      let found: P | undefined
      let where = ''
      if (def.pick) {
        const [side, by] =
          'left-of' in def.pick
            ? (['left', def.pick['left-of']] as const)
            : (['right', def.pick['right-of']] as const)
        const [p, q] = by.map(pointOf)
        if (p === undefined || q === undefined) continue
        const sign = side === 'left' ? 1 : -1
        found = space.meet(c1, c2).find((x) => sign * space.side(p, q, x) > 0)
        where = ` to the ${side} of ${by.join('')}`
      } else found = space.meet(c1, c2)[0]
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
      // Carry the direction to the starting point, then walk the length wanted along it
      const ahead = space.apply(space.translation(d1, from), d2)
      const times = def.along.times ?? (def.along.length ?? length) / length
      const at = space.along(from, ahead, times)
      figure.set(name, { kind: 'point', at })
    } else if ('angle' in def) {
      const [a, v, b] = def.angle.map(pointOf)
      if (a === undefined || v === undefined || b === undefined) continue
      const degrees = (space.angle(v, a, b) * 180) / Math.PI
      figure.set(name, { kind: 'angle', vertex: v, from: a, to: b, degrees })
    } else {
      const vertices = def.polygon.map(pointOf)
      if (vertices.some((p) => p === undefined)) continue
      figure.set(name, { kind: 'polygon', vertices: vertices as P[] })
    }
  }
  return { ok: true, figure, degenerate }
}

/**
 * Three points on one geodesic: their triangle is flat compared with its longest side.
 * On the sphere three points can also lie on one great circle all around it, each angle a
 * straight angle: the "triangle" is then a hemisphere, with area 2π, and is flat too.
 */
function collinear<P>(space: Space<P>, a: P, b: P, c: P): boolean {
  const longest = Math.max(space.distance(a, b), space.distance(b, c), space.distance(c, a))
  if (space.area(a, b, c) <= DEGENERATE_EPSILON * Math.max(1, longest * longest)) return true
  const angles = [space.angle(a, b, c), space.angle(b, c, a), space.angle(c, a, b)]
  return angles.every((x) => Math.PI - x <= DEGENERATE_EPSILON)
}

/** The positions written in the scene file. */
export function defaultPositions<P>(space: Space<P>, scene: SceneDef): Record<string, P> {
  return Object.fromEntries(
    Object.entries(scene.points).map(([n, p]) => [n, space.fromScene(p.at)]),
  )
}
