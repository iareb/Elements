// A circle in space and its shadows (M9). Lit from a point, a circle throws on a sheet an ellipse, a
// parabola or a hyperbola: which one depends on how many of its points send their ray along the
// sheet. None is drawn from an equation: each point of the circle sends its ray, and the curve is
// where the rays land, as far as the sheet is drawn.

import { add, heightOver, isInside, minus, norm, pierce, planeOf, type Plane } from './solid.ts'
import { cross, dot, type Vec3 } from './vec3.ts'

export interface Ring {
  center: Vec3
  radius: number
  sheet: Plane
  /** Two directions of its sheet, square to each other and as long as the radius: the first to its point */
  across: Vec3
  up: Vec3
  /** All around, the first point again at the end */
  points: Vec3[]
}

const AROUND = 180

export const onRing = (r: Pick<Ring, 'center' | 'across' | 'up'>, angle: number): Vec3 =>
  add(add(r.center, r.across, Math.cos(angle)), r.up, Math.sin(angle))

/** The circle of a sheet with a centre and a point, both brought onto the sheet */
export function ringIn(sheet: Plane, c: Vec3, p: Vec3): Ring | undefined {
  const flat = (x: Vec3) => add(x, sheet.normal, -heightOver(sheet, x))
  const center = flat(c)
  const across = minus(flat(p), center)
  const radius = norm(across)
  if (!(radius > 1e-9)) return undefined
  const up = cross(sheet.normal, across)
  const points = Array.from({ length: AROUND + 1 }, (_, i) =>
    onRing({ center, across, up }, (2 * Math.PI * i) / AROUND),
  )
  return { center, radius, sheet, across, up, points }
}

export function nearestOnRing(r: Ring, p: Vec3): Vec3 {
  const d = minus(p, r.center)
  const [x, y] = [dot(d, r.across), dot(d, r.up)]
  return onRing(r, x === 0 && y === 0 ? 0 : Math.atan2(y, x))
}

/** Where a ray of sight meets the sheet of a ring, brought onto the ring */
export function sightedOnRing(r: Ring, [from, to]: readonly [Vec3, Vec3]): Vec3 | undefined {
  const p = pierce(from, to, r.sheet)
  return p && nearestOnRing(r, p)
}

/** Looked at this many places around, before going closer to where a shadow leaves the sheet */
const LOOKS = 720
/** No piece of a shadow is longer than this part of the sheet */
const PIECE = 1 / 60

/** The ray from the light through a point: where it goes through the sheet, and whether forwards */
function landing(eye: Vec3, p: Vec3, sheet: Plane): { at: Vec3; forwards: boolean } | undefined {
  const at = pierce(eye, p, sheet)
  return at && { at, forwards: dot(minus(at, eye), minus(p, eye)) > 0 }
}

/**
 * The shadow of a ring on a sheet with corners, lit from a point: its pieces, closed when all of it
 * is on the sheet, and the lit part of the sheet. With `both`, the rays go backwards as well.
 */
export function litBy(
  ring: Ring,
  eye: Vec3,
  corners: readonly Vec3[],
  both = false,
): { arcs: Vec3[][]; lit: Vec3[][] } {
  const sheet = planeOf(corners)
  if (!sheet || Math.abs(heightOver(ring.sheet, eye)) < 1e-9) return { arcs: [], lit: [] }
  const longest = Math.max(...corners.map((p) => norm(minus(p, corners[0]!)))) * PIECE
  const arcs: Vec3[][] = []
  const lit: Vec3[][] = []
  for (const forwards of both ? [true, false] : [true]) {
    const falls = (angle: number): Vec3 | undefined => {
      const l = landing(eye, onRing(ring, angle), sheet)
      return l && l.forwards === forwards && isInside(corners, sheet, l.at) ? l.at : undefined
    }
    const step = (2 * Math.PI) / LOOKS
    const seen = Array.from({ length: LOOKS }, (_, i) => falls(i * step))
    /** The last place on the sheet between one that is on it and one that is not */
    const edge = (on: number, off: number) => {
      for (let i = 0; i < 48; i++) {
        const m = (on + off) / 2
        if (falls(m)) on = m
        else off = m
      }
      return on
    }
    const follow = (t0: number, t1: number): Vec3[] => {
      const out = [falls(t0)!]
      const go = (a: number, p: Vec3, b: number, q: Vec3, depth: number) => {
        const m = depth < 12 && norm(minus(p, q)) > longest ? falls((a + b) / 2) : undefined
        if (m) {
          go(a, p, (a + b) / 2, m, depth + 1)
          go((a + b) / 2, m, b, q, depth + 1)
        } else out.push(q)
      }
      const pieces = Math.max(1, Math.ceil((t1 - t0) / (2 * step)))
      let [a, p] = [t0, out[0]!]
      for (let i = 1; i <= pieces; i++) {
        const b = i === pieces ? t1 : t0 + ((t1 - t0) * i) / pieces
        const q = falls(b)
        if (!q) continue
        go(a, p, b, q, 0)
        ;[a, p] = [b, q]
      }
      return out
    }
    const mine: Vec3[][] = []
    if (seen.every((p) => p)) mine.push(follow(0, 2 * Math.PI))
    else
      seen.forEach((p, i) => {
        if (!p || seen[(i + LOOKS - 1) % LOOKS]) return
        let last = i
        while (seen[(last + 1) % LOOKS]) last++
        mine.push(follow(edge(i * step, (i - 1) * step), edge(last * step, (last + 1) * step)))
      })
    arcs.push(...mine)
    // What is inside the curve and on the sheet has no hollows: its points, put in order around it
    const inside = corners.filter((c) => {
      const l = landing(eye, c, ring.sheet)
      return l && l.forwards === forwards && norm(minus(l.at, ring.center)) < ring.radius
    })
    const all = [...mine.flat(), ...inside]
    if (all.length > 2) lit.push(around(all, sheet))
  }
  return { arcs, lit }
}

/** Points of a sheet in order around their middle */
function around(ps: readonly Vec3[], { normal }: Plane): Vec3[] {
  const middle = ps.reduce<Vec3>((s, p) => add(s, p, 1 / ps.length), [0, 0, 0])
  const u = minus(
    ps.reduce((a, b) => (norm(minus(b, middle)) > norm(minus(a, middle)) ? b : a)),
    middle,
  )
  const v = cross(normal, u)
  const angle = (p: Vec3) => Math.atan2(dot(minus(p, middle), v), dot(minus(p, middle), u))
  return ps
    .map((p) => ({ p, a: angle(p) }))
    .sort((x, y) => x.a - y.a)
    .map(({ p }) => p)
}

/**
 * Some of the rays that make a shadow, evenly around the ring: each to where it lands, or, when it
 * misses the sheet, about as far as the others go
 */
export function raysOf(
  ring: Ring,
  eye: Vec3,
  corners: readonly Vec3[],
  many: number,
  both = false,
): [Vec3, Vec3][] {
  const sheet = planeOf(corners)
  if (!sheet) return []
  const rays = Array.from({ length: many }, (_, i) => {
    const p = onRing(ring, (2 * Math.PI * i) / many)
    const l = landing(eye, p, sheet)
    return { p, l: l && isInside(corners, sheet, l.at) ? l : undefined }
  })
  const reach = Math.max(
    2 * norm(minus(ring.points[0]!, eye)),
    ...rays.map(({ l }) => (l ? norm(minus(l.at, eye)) : 0)),
  )
  const far = (p: Vec3, way: 1 | -1) => add(eye, minus(p, eye), (way * reach) / norm(minus(p, eye)))
  return rays.flatMap(({ p, l }): [Vec3, Vec3][] => [
    [eye, l?.forwards ? l.at : far(p, 1)],
    ...(both ? [[eye, l && !l.forwards ? l.at : far(p, -1)] as [Vec3, Vec3]] : []),
  ])
}
