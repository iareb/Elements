// Where each space is drawn: a chart takes a point of the space to two drawing coordinates
// and back. The view (view.ts) then takes drawing coordinates to screen pixels, with the same
// zoom and pan in every space. Pure, no React and no DOM.
//
// - The plane is drawn in its own coordinates.
// - The hyperbolic plane is drawn in the Poincaré disk: the unit disk, where angles are the
//   true ones and lines are arcs of circles meeting the edge at right angles.
// - The sphere is drawn as the hemisphere seen from far away, in front of latitude 0 and
//   longitude 0 (an orthographic view): the other hemisphere is hidden. The rotating globe
//   comes in M4 (docs/roadmap.md).

import { spaceOf } from '../engine/lesson/scene.ts'
import type { SpaceName } from '../engine/lesson/schema.ts'
import { point, type Point } from '../engine/plane.ts'
import { hyperbolic, sphere } from '../engine/space/curved.ts'
import { euclidean } from '../engine/space/euclidean.ts'
import type { Space } from '../engine/space/space.ts'
import type { Vec3 } from '../engine/space/vec3.ts'

export interface Charted {
  x: number
  y: number
  /** False on the hidden hemisphere of the sphere */
  visible: boolean
}

export interface Chart<P> {
  /** plane: the scene's own coordinates; disk and hemisphere: the unit disk, drawn with its edge */
  readonly kind: 'plane' | 'disk' | 'hemisphere'
  toChart(p: P): Charted
  /** The point drawn at c; past the edge of a model, the nearest point a reader may reach */
  fromChart(c: Point): P
}

/**
 * How near the edge of a model a point can be moved, as a fraction of its radius: in the
 * disk, hyperbolic distance 2 artanh 0.995 ≈ 6 from the centre, where every computation
 * keeps an error under 1e-10 (docs/spikes/space-contract.md); on the sphere, about 84° from
 * the centre of the hemisphere, before a point slides out of sight on its edge.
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

/** Drawing x points toward longitude 90° east, drawing y toward the north pole. */
export const hemisphereChart: Chart<Vec3> = {
  kind: 'hemisphere',
  toChart: (p) => ({ x: p[1], y: p[2], visible: p[0] >= 0 }),
  fromChart: (c) => {
    const d = towardEdge(c)
    const front = Math.sqrt(Math.max(0, 1 - d.x * d.x - d.y * d.y))
    const degrees = 180 / Math.PI
    return sphere.fromScene([Math.asin(d.y) * degrees, Math.atan2(d.x, front) * degrees])
  },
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
