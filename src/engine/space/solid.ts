// Ordinary space, in three dimensions (M9): points, lines and flat sheets. Points are [x, y, z],
// with z upward. It keeps the Space contract as far as a scene needs it: lengths, angles, where
// two lines meet. What turns a figure is for the plane: here nothing is moved by a 3×3 matrix.

import type { Curve, Space } from './space.ts'
import { cross, dot, type Vec3 } from './vec3.ts'

export const add = (a: Vec3, b: Vec3, k = 1): Vec3 => [
  a[0] + k * b[0],
  a[1] + k * b[1],
  a[2] + k * b[2],
]
export const minus = (a: Vec3, b: Vec3): Vec3 => add(a, b, -1)
export const norm = (a: Vec3): number => Math.hypot(a[0], a[1], a[2])
const scaled = (a: Vec3, k: number): Vec3 => [k * a[0], k * a[1], k * a[2]]

/** A sheet goes on without end: the points p with p · normal = level, the normal of length 1 */
export interface Plane {
  normal: Vec3
  level: number
}

/** Under this, as a part of the lengths involved, a direction lies in a sheet, or two are one */
const FLAT = 1e-9

/** The sheet of a polygon; undefined when its corners are on one line */
export function planeOf(vertices: readonly Vec3[]): Plane | undefined {
  const o = vertices[0]!
  // Newell: the sum over the corners, so that none counts more than the others
  let n: Vec3 = [0, 0, 0]
  let size = 0
  for (let i = 1; i + 1 < vertices.length; i++) {
    const [a, b] = [minus(vertices[i]!, o), minus(vertices[i + 1]!, o)]
    n = add(n, cross(a, b))
    size += norm(a) * norm(b)
  }
  const length = norm(n)
  if (!(length > FLAT * size)) return undefined
  const normal = scaled(n, 1 / length)
  return { normal, level: dot(normal, o) }
}

export const heightOver = (s: Plane, p: Vec3): number => dot(s.normal, p) - s.level

/** Whether a polygon is flat, as far as its corners say */
export function isFlat(vertices: readonly Vec3[]): boolean {
  const s = planeOf(vertices)
  const size = Math.max(...vertices.map((p) => norm(minus(p, vertices[0]!))))
  return s !== undefined && vertices.every((p) => Math.abs(heightOver(s, p)) <= 1e-9 * size)
}

/** Where the whole line through a and b goes through a sheet; undefined when it runs along it */
export function pierce(a: Vec3, b: Vec3, s: Plane): Vec3 | undefined {
  const d = minus(b, a)
  const toward = dot(s.normal, d)
  if (Math.abs(toward) <= FLAT * norm(d)) return undefined
  return add(a, d, -heightOver(s, a) / toward)
}

/**
 * The line two sheets share, as the point of it nearest to `near` and another at distance 1;
 * undefined when they are parallel
 */
export function crease(s: Plane, t: Plane, near: Vec3): [Vec3, Vec3] | undefined {
  const d = cross(s.normal, t.normal)
  const n = norm(d)
  if (n <= FLAT) return undefined
  const u = scaled(d, 1 / n)
  // Within the sheet s, straight toward t
  const inS = cross(u, s.normal)
  const foot = add(near, s.normal, -heightOver(s, near))
  const p = add(foot, inS, -heightOver(t, foot) / dot(t.normal, inS))
  return [p, add(p, u)]
}

/** The point of the whole line through a and b nearest to p */
export function footOn(a: Vec3, b: Vec3, p: Vec3): Vec3 {
  const d = minus(b, a)
  return add(a, d, dot(minus(p, a), d) / dot(d, d))
}

const between = (a: Vec3, b: Vec3, p: Vec3): Vec3 => {
  const d = minus(b, a)
  return add(a, d, Math.min(1, Math.max(0, dot(minus(p, a), d) / dot(d, d))))
}

/** Whether a point of its sheet is in a polygon without hollows */
export function isInside(vertices: readonly Vec3[], { normal }: Plane, p: Vec3): boolean {
  let sign = 0
  return vertices.every((a, i) => {
    const b = vertices[(i + 1) % vertices.length]!
    const s = Math.sign(dot(normal, cross(minus(b, a), minus(p, a))))
    if (s === 0) return true
    if (sign === 0) sign = s
    return s === sign
  })
}

/** The point of a segment, a whole line or a polygon nearest to p */
export function nearestIn(
  v:
    | { kind: 'segment'; from: Vec3; to: Vec3 }
    | { kind: 'line'; a: Vec3; b: Vec3 }
    | { kind: 'polygon'; vertices: readonly Vec3[] },
  p: Vec3,
): Vec3 {
  if (v.kind === 'segment') return between(v.from, v.to, p)
  if (v.kind === 'line') return footOn(v.a, v.b, p)
  const s = planeOf(v.vertices)
  if (!s) return v.vertices[0]!
  const foot = add(p, s.normal, -heightOver(s, p))
  if (isInside(v.vertices, s, foot)) return foot
  const edges = v.vertices.map((a, i) => between(a, v.vertices[(i + 1) % v.vertices.length]!, foot))
  return edges.reduce((a, b) => (norm(minus(b, foot)) < norm(minus(a, foot)) ? b : a))
}

/** The point where a ray of sight meets what a point is bound to, or passes nearest to it */
export function sighted(
  v: Parameters<typeof nearestIn>[0],
  [from, to]: readonly [Vec3, Vec3],
): Vec3 | undefined {
  if (v.kind === 'polygon') {
    const s = planeOf(v.vertices)
    const p = s && pierce(from, to, s)
    return p && nearestIn(v, p)
  }
  const [a, b] = v.kind === 'line' ? [v.a, v.b] : [v.from, v.to]
  const near = closest(a, b, from, to)
  return near && nearestIn(v, near[0])
}

/** The nearest points of two whole lines, one on each; undefined when they are parallel */
function closest(a: Vec3, b: Vec3, c: Vec3, d: Vec3): [Vec3, Vec3] | undefined {
  const [u, v, w] = [minus(b, a), minus(d, c), minus(c, a)]
  const n = cross(u, v)
  const nn = dot(n, n)
  if (Math.sqrt(nn) <= FLAT * norm(u) * norm(v)) return undefined
  return [add(a, u, dot(cross(w, v), n) / nn), add(c, v, dot(cross(w, u), n) / nn)]
}

/** Two lines meet when they pass this near, as a part of how far the place is */
const MEETS = 1e-7

function meet(c1: Curve<Vec3>, c2: Curve<Vec3>): Vec3[] {
  if (c1.kind !== 'line' || c2.kind !== 'line') return []
  const near = closest(c1.a, c1.b, c2.a, c2.b)
  if (!near) return []
  const [p, q] = near
  const size = 1 + Math.max(...[c1.a, c1.b, c2.a, c2.b].map((x) => norm(minus(x, p))))
  return norm(minus(p, q)) <= MEETS * size ? [p] : []
}

const flatOnly = (): never => {
  throw new Error('turning and folding are for the plane, not for a scene in space')
}

export const solid: Space<Vec3> = {
  kind: 'euclidean',
  curvature: 0,
  fromScene: ([x, y, z]) => [x, y, z ?? 0],
  // Its three numbers: who writes a place writes them all
  toScene: (p) => [p[0], p[1], p[2]] as unknown as [number, number],
  project: (p) => p,
  distance: (a, b) => norm(minus(a, b)),
  along: (a, b, t) => add(a, minus(b, a), t),
  angle: (v, a, b) => {
    const [x, y] = [minus(a, v), minus(b, v)]
    return norm(x) === 0 || norm(y) === 0 ? NaN : Math.atan2(norm(cross(x, y)), dot(x, y))
  },
  // Left and right are for who looks from one side: a flat polygon without hollows has one turn
  side: () => 1,
  area: (a, b, c) => norm(cross(minus(b, a), minus(c, a))) / 2,
  meet,
  carry: (p, from, to) => add(p, minus(to, from)),
  apply: flatOnly,
  halfTurn: flatOnly,
  translation: flatOnly,
  rotation: flatOnly,
  reflection: flatOnly,
  random: (next) => [(next() - 0.5) * 20, (next() - 0.5) * 20, (next() - 0.5) * 20],
}
