// Where a scene in space is drawn (M9). The reader looks at it from far away, and turns it as on a
// potter's wheel; or slides into the eye of the scene, and sees it through the glass. On the way
// the reader comes nearer: w is one over the distance of who looks from the middle of the view, 0
// from far away. Straight lines stay straight all the way, so each is drawn from its ends, and the
// part of it behind a sheet is found by arithmetic, not by following it. Pure, no React, no DOM.

import type { Figure } from '../engine/lesson/scene.ts'
import type { SceneDef } from '../engine/lesson/schema.ts'
import type { Point } from '../engine/plane.ts'
import { add, heightOver, minus, norm, planeOf, type Plane } from '../engine/space/solid.ts'
import { apply, cross, dot, type Mat3, type Vec3 } from '../engine/space/vec3.ts'
import type { Chart } from './chart.ts'
import { facingTurn, transpose, turning } from './turn.ts'

/** Who looks: the middle of the view, the way it is turned, and how near they are */
export interface Look {
  middle: Vec3
  turn: Mat3
  w: number
}

/** What is nearer the reader than this part of their distance from the middle is not drawn */
const NEAR = 0.02

export interface SolidChart extends Chart<Vec3> {
  readonly kind: 'solid'
  readonly look: Look
  /** Two points of the ray of sight at a place of the drawing, the first nearer the reader */
  ray(c: Point): [Vec3, Vec3]
}

export function solidChart(look: Look): SolidChart {
  const { middle, turn, w } = look
  const back = transpose(turn)
  const from = (q: Vec3) => add(middle, apply(back, q))
  return {
    kind: 'solid',
    turn,
    look,
    toChart: (p) => {
      const q = apply(turn, minus(p, middle))
      const near = 1 - w * q[0]
      if (near < NEAR) return { x: 0, y: 0, visible: false, gone: true }
      return { x: q[1] / near, y: q[2] / near, visible: true }
    },
    fromChart: (c) => from([0, c.x, c.y]),
    ray: (c) => {
      const at = from([0, c.x, c.y])
      const eye = w > 1e-9 ? from([1 / w, 0, 0]) : add(at, [turn[0], turn[1], turn[2]])
      return [eye, at]
    },
  }
}

interface Eye {
  at: Vec3
  glass: Plane
  /** The point of the glass straight in front of the eye, and how far it is */
  foot: Vec3
  distance: number
  corners: Vec3[]
}

function eyeOf(scene: SceneDef, figure: Figure<unknown>): Eye | undefined {
  if (!scene.eye) return undefined
  const [e, g] = [figure.get(scene.eye.at), figure.get(scene.eye.glass)]
  if (e?.kind !== 'point' || g?.kind !== 'polygon') return undefined
  const at = e.at as Vec3
  const corners = g.vertices as Vec3[]
  const glass = planeOf(corners)
  if (!glass) return undefined
  const height = heightOver(glass, at)
  if (Math.abs(height) < 1e-9) return undefined
  return { at, glass, corners, distance: Math.abs(height), foot: add(at, glass.normal, -height) }
}

const RADIANS = Math.PI / 180
/** From how high and from which side space is seen, when a scene does not say */
export const SOLID_FACING: readonly [number, number] = [22, -60]

/** Looked at from far away (part 0), from the eye of the scene (1), or on the way */
export function lookAt(scene: SceneDef, figure: Figure<unknown>, turn: Mat3, part: number): Look {
  const eye = part > 0 ? eyeOf(scene, figure) : undefined
  if (!eye) return { middle: [0, 0, 0], turn, w: 0 }
  const n = minus(eye.at, eye.foot)
  const height = Math.asin(n[2] / eye.distance) / RADIANS
  const side = Math.atan2(n[1], n[0]) / RADIANS
  const front = facingTurn(height, side)
  return {
    middle: eye.foot,
    turn: turning(turn, front)(part),
    w: part / eye.distance,
  }
}

/** The figure as it falls on the drawing, for the box that holds it: whole lines have no end, and are left out */
export function charted(chart: SolidChart, figure: Figure<Vec3>, names: readonly string[]) {
  const out: Figure<Point> = new Map()
  for (const n of names) {
    const v = figure.get(n)
    if (v?.kind === 'solid' && (v.closed || v.apart)) {
      // The ball that holds it: the view keeps still while it turns
      const c = chart.toChart(v.middle)
      const [r, at] = [v.reach, (x: number, y: number) => ({ x: c.x + x, y: c.y + y })]
      const vertices = [at(-r, -r), at(r, -r), at(r, r), at(-r, r)]
      if (!c.gone) out.set(n, { kind: 'polygon', vertices, area: 0 })
      continue
    }
    const ps =
      v?.kind === 'point'
        ? [v.at]
        : v?.kind === 'segment'
          ? [v.from, v.to]
          : v?.kind === 'polygon'
            ? v.vertices
            : v?.kind === 'net'
              ? v.lines.flat()
              : v?.kind === 'conic'
                ? v.arcs.flat()
                : v?.kind === 'solid'
                  ? v.faces.flat()
                  : []
    const seen = ps.map(chart.toChart).filter((c) => !c.gone)
    if (v?.kind === 'point' && seen[0]) out.set(n, { kind: 'point', at: seen[0] })
    else if (seen.length > 0) out.set(n, { kind: 'polygon', vertices: seen, area: 0 })
  }
  return out
}

/** The corners of the glass on the drawing: from the eye they are the frame of what is seen */
export function glassOn(chart: SolidChart, scene: SceneDef, figure: Figure<unknown>): Point[] {
  return (eyeOf(scene, figure)?.corners ?? []).map(chart.toChart).filter((c) => !c.gone)
}

/** What hides: a polygon, as the half spaces that hold what is behind it for who looks */
interface Screen {
  /** Each is more than 0 where something is hidden: the first past the sheet, the others within its sides */
  walls: { normal: Vec3; on: Vec3; least: number }[]
}

/** The sheets that hide what is behind them, seen as `look` says. `polygons` leaves out the glass */
export function screensOf(look: Look, polygons: readonly (readonly Vec3[])[]): Screen[] {
  const toward: Vec3 = [look.turn[0], look.turn[1], look.turn[2]]
  return polygons.flatMap((vs) => {
    const s = planeOf(vs)
    if (!s) return []
    const size = Math.max(...vs.map((v) => norm(minus(v, vs[0]!))))
    /** From a point toward who looks, times how near they are: from far away, only a direction */
    const eyeFrom = (p: Vec3) => add(toward, minus(look.middle, p), look.w)
    const side = dot(s.normal, eyeFrom(vs[0]!))
    // Seen along its edge a sheet hides nothing
    if (Math.abs(side) < 1e-6) return []
    const centre = vs.reduce<Vec3>((a, v) => add(a, v, 1 / vs.length), [0, 0, 0])
    const behind: Vec3 = side > 0 ? [-s.normal[0], -s.normal[1], -s.normal[2]] : s.normal
    return [
      {
        walls: [
          { normal: behind, on: vs[0]!, least: 1e-6 * size },
          ...vs.map((v, i) => {
            const n = cross(minus(vs[(i + 1) % vs.length]!, v), eyeFrom(v))
            const inward: Vec3 = dot(n, minus(centre, v)) < 0 ? [-n[0], -n[1], -n[2]] : n
            return { normal: inward, on: v, least: 0 }
          }),
        ],
      },
    ]
  })
}

/** Whether a point is behind some sheet */
export const isBehind = (screens: readonly Screen[], p: Vec3): boolean =>
  screens.some(({ walls }) =>
    walls.every(({ normal, on, least }) => dot(normal, minus(p, on)) > least),
  )

/** The parts of a + t·d, t from t0 to t1, behind some sheet: in order, and never one over another */
export function hiddenParts(
  screens: readonly Screen[],
  a: Vec3,
  d: Vec3,
  t0: number,
  t1: number,
): [number, number][] {
  const parts = screens.flatMap(({ walls }): [number, number][] => {
    let [lo, hi] = [t0, t1]
    for (const { normal, on, least } of walls) {
      const at = dot(normal, minus(a, on)) - least
      const slope = dot(normal, d)
      if (Math.abs(slope) < 1e-12) {
        if (at <= 0) return []
      } else if (slope > 0) lo = Math.max(lo, -at / slope)
      else hi = Math.min(hi, -at / slope)
      if (!(hi - lo > 1e-6 * Math.min(1, t1 - t0))) return []
    }
    return [[lo, hi]]
  })
  parts.sort((p, q) => p[0] - q[0])
  const out: [number, number][] = []
  for (const p of parts) {
    const last = out.at(-1)
    if (last && p[0] <= last[1]) last[1] = Math.max(last[1], p[1])
    else out.push([...p])
  }
  return out
}

/** How far a whole line goes both ways, in units of the scene: past any view, and up to its vanishing point */
const ENDLESS = 1e6

/** A segment, or a whole line, in the pieces that are seen and those behind a sheet */
export function straight(
  look: Look,
  screens: readonly Screen[],
  a: Vec3,
  b: Vec3,
  whole = false,
): { seen: [Vec3, Vec3][]; hidden: [Vec3, Vec3][] } {
  let d = minus(b, a)
  let [t0, t1] = [0, 1]
  if (whole) {
    d = add([0, 0, 0], d, 1 / norm(d))
    ;[t0, t1] = [-ENDLESS, ENDLESS]
  }
  // Only what is in front of who looks
  const toward: Vec3 = [look.turn[0], look.turn[1], look.turn[2]]
  const at = 1 - NEAR * 1.01 - look.w * dot(toward, minus(a, look.middle))
  const slope = -look.w * dot(toward, d)
  if (Math.abs(slope) < 1e-15) {
    if (at < 0) return { seen: [], hidden: [] }
  } else if (slope > 0) t0 = Math.max(t0, -at / slope)
  else t1 = Math.min(t1, -at / slope)
  if (!(t1 > t0)) return { seen: [], hidden: [] }
  const piece = ([s, t]: [number, number]): [Vec3, Vec3] => [add(a, d, s), add(a, d, t)]
  const hidden = hiddenParts(screens, a, d, t0, t1)
  const seen: [number, number][] = []
  let from = t0
  for (const [s, t] of hidden) {
    if (s - from > 1e-6 * Math.min(1, t1 - t0)) seen.push([from, s])
    from = t
  }
  if (t1 - from > 1e-6 * Math.min(1, t1 - t0)) seen.push([from, t1])
  return { seen: seen.map(piece), hidden: hidden.map(piece) }
}

/** The part of a polygon in front of who looks */
export function inFront(look: Look, vertices: readonly Vec3[]): Vec3[] {
  const toward: Vec3 = [look.turn[0], look.turn[1], look.turn[2]]
  const near = (p: Vec3) => 1 - NEAR * 1.01 - look.w * dot(toward, minus(p, look.middle))
  return vertices.flatMap((p, i) => {
    const q = vertices[(i + 1) % vertices.length]!
    const [a, b] = [near(p), near(q)]
    const cut = a >= 0 !== b >= 0 ? [add(p, minus(q, p), a / (a - b))] : []
    return a >= 0 ? [p, ...cut] : cut
  })
}

/** The least outline without hollows around some places of the drawing */
export function hullOf(places: readonly Point[]): Point[] {
  const ps = [...places].sort((a, b) => a.x - b.x || a.y - b.y)
  const half = (list: readonly Point[]) => {
    const out: Point[] = []
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = [out.at(-2)!, out.at(-1)!]
        if ((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x) > 0) break
        out.pop()
      }
      out.push(p)
    }
    return out.slice(0, -1)
  }
  return [...half(ps), ...half(ps.reverse())]
}

/** The part of a piece of the drawing within a box: a line without end would be too long to dash */
export function within(
  [p, q]: readonly [Point, Point],
  box: { minX: number; minY: number; maxX: number; maxY: number },
): [Point, Point] | undefined {
  const [dx, dy] = [q.x - p.x, q.y - p.y]
  let [t0, t1] = [0, 1]
  for (const [d, low, high] of [
    [dx, box.minX - p.x, box.maxX - p.x],
    [dy, box.minY - p.y, box.maxY - p.y],
  ] as const) {
    if (d === 0) {
      if (low > 0 || high < 0) return undefined
      continue
    }
    const [s, t] = d > 0 ? [low / d, high / d] : [high / d, low / d]
    t0 = Math.max(t0, s)
    t1 = Math.min(t1, t)
  }
  if (!(t1 > t0)) return undefined
  const at = (t: number) => ({ x: p.x + t * dx, y: p.y + t * dy })
  return [at(t0), at(t1)]
}
