// Where each space is drawn: a chart takes a point of the space to two drawing coordinates
// and back. The view (view.ts) then takes drawing coordinates to screen pixels, with the same
// zoom and pan in every space. Pure, no React and no DOM.
//
// - The plane is drawn in its own coordinates.
// - The hyperbolic plane is drawn in the Poincaré disk: the unit disk, where angles are the
//   true ones and lines are arcs of circles meeting the edge at right angles.
// - The sphere is drawn as a globe seen from far away (an orthographic view): the unit disk,
//   with the hemisphere in front visible. A rotation says which hemisphere that is, and turns
//   with the reader's finger (M4). A scene of the sphere can ask for a map instead: flat, with
//   meridians and parallels as evenly spaced straight lines, or central, seen from the centre
//   of the sphere on a plane that touches it, where great circles are straight lines.

import { spaceOf } from '../engine/lesson/scene.ts'
import type { SceneDef, SpaceName } from '../engine/lesson/schema.ts'
import { point, type Point } from '../engine/plane.ts'
import { hyperbolic, sphere } from '../engine/space/curved.ts'
import { euclidean } from '../engine/space/euclidean.ts'
import type { Space } from '../engine/space/space.ts'
import { apply, IDENTITY, type Mat3, type Vec3 } from '../engine/space/vec3.ts'
import { transpose } from './turn.ts'

export interface Charted {
  x: number
  y: number
  /** False behind the globe, across the edge of a flat map, too far from the centre of a central one */
  visible: boolean
}

export interface Chart<P> {
  /**
   * plane: the scene's own coordinates; disk and hemisphere (the globe): the unit disk, drawn
   * with its edge; flat: longitude and latitude in radians; central: the plane touching the
   * sphere in front, at distance 1 from its centre
   */
  readonly kind: 'plane' | 'disk' | 'hemisphere' | 'flat' | 'central'
  /** On the sphere: the rotation that brings what is in front to latitude 0, longitude 0 */
  readonly turn?: Mat3
  toChart(p: P): Charted
  /** The point drawn at c; past the edge of a model, the nearest point a reader may reach */
  fromChart(c: Point): P
}

/**
 * How near the edge of a model a point can be moved, as a fraction of its radius: in the
 * disk, hyperbolic distance 2 artanh 0.995 ≈ 6 from the centre, where every computation
 * keeps an error under 1e-10 (docs/spikes/space-contract.md); on the globe, about 84° from
 * the centre, before a point slides out of sight on its edge.
 */
export const EDGE = 0.995

function towardEdge(c: Point): Point {
  const r = Math.hypot(c.x, c.y)
  return r <= EDGE ? c : point((c.x * EDGE) / r, (c.y * EDGE) / r)
}

export const planeChart: Chart<Point> = {
  kind: 'plane',
  toChart: (p) => ({ x: p.x, y: p.y, visible: true }),
  fromChart: (c) => point(c.x, c.y),
}

export const diskChart: Chart<Vec3> = {
  kind: 'disk',
  toChart: (p) => {
    const [x, y] = hyperbolic.project(p) as [number, number]
    return { x, y, visible: true }
  },
  fromChart: (c) => {
    const d = towardEdge(c)
    return hyperbolic.fromScene([d.x, d.y])
  },
}

const RADIANS = Math.PI / 180

/**
 * The rotation that brings latitude and longitude (degrees) in front, with north up: first
 * round the axis of the poles, then tilting toward the viewer.
 */
export function facingTurn(latitude: number, longitude: number): Mat3 {
  const [cl, sl] = [Math.cos(latitude * RADIANS), Math.sin(latitude * RADIANS)]
  const [co, so] = [Math.cos(longitude * RADIANS), Math.sin(longitude * RADIANS)]
  // Round the poles by −longitude, then about the axis pointing east by the latitude
  return [cl * co, cl * so, sl, -so, co, 0, -sl * co, -sl * so, cl]
}

/**
 * The globe turned by a rotation. Drawing x points east of what is in front, y north of it;
 * the hemisphere in front is visible.
 */
export function globeChart(turn: Mat3 = IDENTITY): Chart<Vec3> {
  const back = transpose(turn)
  return {
    kind: 'hemisphere',
    turn,
    toChart: (p) => {
      const q = apply(turn, p)
      return { x: q[1], y: q[2], visible: q[0] >= 0 }
    },
    fromChart: (c) => {
      const d = towardEdge(c)
      const front = Math.sqrt(Math.max(0, 1 - d.x * d.x - d.y * d.y))
      return apply(back, [front, d.x, d.y])
    },
  }
}

/** The globe as M2 drew it, facing latitude 0 and longitude 0 */
export const hemisphereChart = globeChart()

/** A flat map leaves out this much on each side of its edge, in radians, so that no line runs across it */
const SEAM = 0.002
/** How near a pole a point can be moved on a flat map, in radians */
const POLE = 0.01

/** Longitude and latitude, in radians, as x and y, with `centre` (degrees) in the middle */
export function flatChart(centre = 0): Chart<Vec3> {
  const c = centre * RADIANS
  const wrap = (x: number) => x - 2 * Math.PI * Math.round(x / (2 * Math.PI))
  return {
    kind: 'flat',
    toChart: (p) => {
      const x = wrap(Math.atan2(p[1], p[0]) - c)
      return {
        x,
        y: Math.asin(Math.max(-1, Math.min(1, p[2]))),
        visible: Math.abs(x) < Math.PI - SEAM,
      }
    },
    fromChart: (d) => {
      const y = Math.max(-Math.PI / 2 + POLE, Math.min(Math.PI / 2 - POLE, d.y))
      return sphere.fromScene([y / RADIANS, (wrap(d.x) + c) / RADIANS])
    },
  }
}

/** A central map shows what is at most this far from the place it touches, in radians (about 76°) */
const CENTRAL_REACH = Math.atan(4)

/** Seen from the centre of the sphere on the plane touching it where `turn` brings in front */
export function centralChart(turn: Mat3 = IDENTITY): Chart<Vec3> {
  const back = transpose(turn)
  const near = Math.cos(CENTRAL_REACH)
  return {
    kind: 'central',
    turn,
    toChart: (p) => {
      const q = apply(turn, p)
      const x = q[0] > 1e-9 ? q[0] : 1e-9
      return { x: q[1] / x, y: q[2] / x, visible: q[0] >= near }
    },
    fromChart: (d) => {
      const r = Math.hypot(d.x, d.y)
      const k = r > 4 ? 4 / r : 1
      const v: Vec3 = [1, d.x * k, d.y * k]
      const n = Math.hypot(...v)
      return apply(back, [v[0] / n, v[1] / n, v[2] / n])
    },
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CHARTS: Record<SpaceName, Chart<any>> = {
  euclidean: planeChart,
  'poincare-disk': diskChart,
  sphere: hemisphereChart,
}

/** A space and where it is drawn */
export interface Geometry<P> {
  space: Space<P>
  chart: Chart<P>
}

export const PLANE: Geometry<Point> = { space: euclidean, chart: planeChart }

const GEOMETRIES = Object.fromEntries(
  (Object.keys(CHARTS) as SpaceName[]).map((name) => [
    name,
    { space: spaceOf(name), chart: CHARTS[name] },
  ]),
) as Record<SpaceName, Geometry<any>> // eslint-disable-line @typescript-eslint/no-explicit-any

/** The same object every time, so views that depend on it are not redrawn for nothing. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function geometryOf(name: SpaceName): Geometry<any> {
  return GEOMETRIES[name]
}

/** Where a scene starts facing: on the sphere, the place it names, or latitude 0, longitude 0 */
export function startTurn(scene: SceneDef): Mat3 {
  const [lat, lon] = scene.facing ?? [0, 0]
  return facingTurn(lat, lon)
}

/** The chart a scene is drawn in, with the globe turned as the reader left it */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function chartOf(scene: SceneDef, turn: Mat3): Chart<any> {
  if (scene.space !== 'sphere') return CHARTS[scene.space]
  if (scene.projection === 'flat') return flatChart(scene.facing?.[1] ?? 0)
  if (scene.projection === 'central') return centralChart(turn)
  return globeChart(turn)
}
