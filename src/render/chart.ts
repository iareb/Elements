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
// - A scene of the hyperbolic plane can ask for another map than the Poincaré disk (M5): the
//   Klein disk, where lines are chords and angles are not the true ones; the half-plane, where
//   lines are half circles and vertical half lines and angles are true; the hyperboloid, the
//   surface the engine keeps the points on, a bowl seen from a side the reader chooses. The
//   ways from one to another are in Cannon, Floyd, Kenyon and Parry, Hyperbolic Geometry, § 7.

import { spaceOf } from '../engine/lesson/scene.ts'
import type { SceneDef, SpaceName } from '../engine/lesson/schema.ts'
import { point, type Point } from '../engine/plane.ts'
import { hyperbolic, sphere } from '../engine/space/curved.ts'
import { euclidean } from '../engine/space/euclidean.ts'
import type { Space } from '../engine/space/space.ts'
import { apply, IDENTITY, type Mat3, type Vec3 } from '../engine/space/vec3.ts'
import { SOLID_FACING, solidChart, type Look } from './solid.ts'
import { facingTurn, transpose } from './turn.ts'

export { facingTurn }

export interface Charted {
  x: number
  y: number
  /** False behind the globe or the bowl, across the edge of a flat map, too far from the centre of a central one */
  visible: boolean
  /** Past the rim of the bowl: not behind it, but not on it either */
  gone?: boolean
}

export interface Chart<P> {
  /**
   * plane: the scene's own coordinates; disk and hemisphere (the globe): the unit disk, drawn
   * with its edge; flat: longitude and latitude in radians; central: the plane touching the
   * sphere in front, at distance 1 from its centre; klein: the unit disk; half-plane: the points
   * above y = 0; bowl: the hyperboloid seen from far away, in its own units, its middle at 0;
   * sheet: a sheet of the plane, rolled into a tube or on its way, seen from a little above;
   * solid: space, seen from far away or from the eye of the scene (solid.ts)
   */
  readonly kind:
    | 'plane'
    | 'disk'
    | 'hemisphere'
    | 'flat'
    | 'central'
    | 'klein'
    | 'half-plane'
    | 'bowl'
    | 'sheet'
    | 'solid'
  /** On the sphere: the rotation that brings what is in front to latitude 0, longitude 0; the bowl's own */
  readonly turn?: Mat3
  /** The sheet: its width and height */
  readonly sheet?: readonly [number, number]
  /** How far from its lowest point the bowl is cut */
  readonly reach?: number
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

/** The Klein disk reaches as far as the Poincaré one: the same points, nearer the edge */
const KLEIN_EDGE = (2 * EDGE) / (1 + EDGE * EDGE)

/** (x, y) / t: the hyperboloid seen from the origin on the plane t = 1. Lines are chords. */
export const kleinChart: Chart<Vec3> = {
  kind: 'klein',
  toChart: (p) => ({ x: p[0] / p[2], y: p[1] / p[2], visible: true }),
  fromChart: (c) => {
    const r = Math.hypot(c.x, c.y)
    const k = r > KLEIN_EDGE ? KLEIN_EDGE / r : 1
    const [x, y] = [c.x * k, c.y * k]
    const t = 1 / Math.sqrt(1 - x * x - y * y)
    return [x * t, y * t, t]
  },
}

/**
 * The half-plane above y = 0, with the centre of the disk at (0, 1), the top of its edge gone to
 * infinity and left and right kept.
 */
export const halfPlaneChart: Chart<Vec3> = {
  kind: 'half-plane',
  toChart: (p) => {
    const k = 1 / (p[2] - p[1])
    return { x: p[0] * k, y: k, visible: true }
  },
  fromChart: (c) => {
    const y = Math.max(c.y, 1e-4)
    const r2 = c.x * c.x + y * y
    const p: Vec3 = [c.x / y, (r2 - 1) / (2 * y), (r2 + 1) / (2 * y)]
    // No farther from the centre than in the disk
    const [u, v] = [p[0] / (1 + p[2]), p[1] / (1 + p[2])]
    const d = towardEdge({ x: u, y: v })
    return hyperbolic.fromScene([d.x, d.y])
  },
}

/** The bowl is cut at one of these hyperbolic distances from its lowest point, as the figure asks */
export const BOWL_REACHES = [1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5] as const
/** Half its height: the middle of the bowl is drawn at 0 */
const middleOf = (reach: number) => (1 + Math.cosh(reach)) / 2
/** A point is moved as near as this to the rim */
const BOWL_MARGIN = 0.1

/**
 * The box of its drawing from the height it is seen from: the rim, and below it the front of the
 * rim, or the belly of the bowl when it is seen from a side and hangs lower.
 */
export function bowlBounds(turn: Mat3, reach: number) {
  const [up, sideways] = [turn[2], turn[8]] // the sine and the cosine of the height
  const r = Math.sinh(reach)
  const top = Math.cosh(reach) - middleOf(reach)
  // Where the surface turns under: r/t = tan of the height
  const belly = up < sideways && up / sideways < Math.tanh(reach)
  return {
    minX: -r,
    maxX: r,
    minY: belly
      ? Math.sqrt(sideways * sideways - up * up) - middleOf(reach) * sideways
      : top * sideways - r * up,
    maxY: top * sideways + r * up,
  }
}

/** The shortest bowl that holds some points, with a little room above them */
export function bowlReach(points: readonly Vec3[]): number {
  const far = Math.max(0, ...points.map((p) => Math.acosh(Math.max(1, p[2]))))
  return BOWL_REACHES.find((r) => far <= r - 1.2 * BOWL_MARGIN) ?? BOWL_REACHES.at(-1)!
}
/** From how high, and from which side, the bowl is seen at first: x to the right, as on the disk */
const BOWL_FACING: readonly [number, number] = [48, -90]

const lorentz = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] - a[2] * b[2]

/**
 * The hyperboloid x² + y² − t² = −1, t > 0, with t upward, seen from far away as `turn` says. A
 * point is hidden when the bowl comes between it and the reader: going toward the reader from p
 * along d the surface is met again at s = −2⟨p, d⟩/⟨d, d⟩. From higher than 45° nothing is hidden.
 */
export function bowlChart(turn: Mat3, reach = 2): Chart<Vec3> {
  const back = transpose(turn)
  const rim = Math.cosh(reach)
  const middle = middleOf(reach)
  const edge = reach - BOWL_MARGIN
  /** Toward the reader */
  const d: Vec3 = [turn[0], turn[1], turn[2]]
  const dd = lorentz(d, d)
  const toChart = (p: Vec3): Charted => {
    const q = apply(turn, [p[0], p[1], p[2] - middle])
    const s = Math.abs(dd) < 1e-9 ? 0 : (-2 * lorentz(p, d)) / dd
    const t = p[2] + s * d[2]
    const gone = p[2] > rim * (1 + 1e-9)
    return { x: q[1], y: q[2], visible: !gone && !(s > 1e-9 && t > 0 && t <= rim), gone }
  }
  return {
    kind: 'bowl',
    turn,
    reach,
    toChart,
    fromChart: (c) => {
      const o = apply(back, [0, c.x, c.y])
      const p: Vec3 = [o[0], o[1], o[2] + middle]
      const b = lorentz(p, d)
      const e = lorentz(p, p) + 1
      const found: number[] = []
      if (Math.abs(dd) < 1e-9) found.push(-e / (2 * b))
      else if (b * b >= dd * e) {
        const r = Math.sqrt(b * b - dd * e)
        found.push((-b + r) / dd, (-b - r) / dd)
      }
      // The nearest to the reader of the points drawn there
      const best = found
        .filter((s) => p[2] + s * d[2] >= 1 && p[2] + s * d[2] <= Math.cosh(edge))
        .sort((s, u) => u - s)[0]
      if (best !== undefined) return onSheet([p[0] + best * d[0], p[1] + best * d[1], 0])
      // Off the bowl: the nearest place a point may reach, as it is drawn
      let near: Vec3 | undefined
      let least = Infinity
      for (let i = 0; i < 360; i++) {
        const q = fromCentre(edge, i * RADIANS)
        const at = toChart(q)
        const far = Math.hypot(at.x - c.x, at.y - c.y)
        if (far < least) [near, least] = [q, far]
      }
      return near!
    },
  }
}

const onSheet = (p: Vec3): Vec3 => [p[0], p[1], Math.sqrt(1 + p[0] * p[0] + p[1] * p[1])]

/** The point at a distance from the centre of the hyperbolic plane, in a direction */
export const fromCentre = (distance: number, angle: number): Vec3 => [
  Math.sinh(distance) * Math.cos(angle),
  Math.sinh(distance) * Math.sin(angle),
  Math.cosh(distance),
]

/**
 * The outline of the bowl where it curves away from the reader, as a curve to follow from its
 * lowest point both ways: the points with ⟨p, d⟩ = 0, a line of the hyperbolic plane. From higher
 * than 45° the inside is seen whole, and there is none.
 */
export function bowlOutline(turn: Mat3): ((s: number) => Vec3) | undefined {
  const d: Vec3 = [turn[0], turn[1], turn[2]]
  const dd = lorentz(d, d)
  if (dd < 1e-6) return undefined
  const k = d[2] / dd
  const m: Vec3 = [k * d[0], k * d[1], 1 + k * d[2]]
  const n = Math.sqrt(-lorentz(m, m))
  const h = Math.hypot(d[0], d[1])
  const u: Vec3 = [-d[1] / h, d[0] / h, 0]
  return (s) => {
    const [c, e] = [Math.cosh(s) / n, Math.sinh(s)]
    return onSheet([c * m[0] + e * u[0], c * m[1] + e * u[1], 0])
  }
}

/** From how high a sheet is seen, in radians */
const SHEET_TILT = 24 * RADIANS

/**
 * A sheet of paper around the origin, bent away from the reader about upright lines: `part` of a
 * whole turn, from 0, flat, to 1, a tube whose edges touch. No length on it changes, so its
 * lines and angles are the plane's. Its far side is hidden once it curves round.
 */
export function sheetChart(sheet: readonly [number, number], part: number): Chart<Point> {
  const bend = (2 * Math.PI * Math.min(1, Math.max(0, part))) / sheet[0]
  const [c, s] = [Math.cos(SHEET_TILT), Math.sin(SHEET_TILT)]
  const flat = bend < 1e-9
  /** How far behind the sheet's middle line it is, at x */
  const depth = (x: number) => (flat ? 0 : (1 - Math.cos(bend * x)) / bend)
  const clamp = (x: number, half: number) => Math.max(-half, Math.min(half, x))
  return {
    kind: 'sheet',
    sheet,
    toChart: (p) => ({
      x: flat ? p.x : Math.sin(bend * p.x) / bend,
      y: p.y * c + depth(p.x) * s,
      visible: Math.cos(bend * p.x) >= 0,
    }),
    fromChart: (d) => {
      const x = clamp(
        flat ? d.x : Math.asin(Math.max(-1, Math.min(1, d.x * bend))) / bend,
        sheet[0] / 2,
      )
      return point(x, clamp((d.y - depth(x) * s) / c, sheet[1] / 2))
    },
  }
}

/** The room a sheet needs, flat or rolled: the same all the way, so that it does not jump */
export function sheetBounds([w, h]: readonly [number, number]) {
  const [c, s] = [Math.cos(SHEET_TILT), Math.sin(SHEET_TILT)]
  // On the way its edges are farther behind than when they touch: at most 0.3623 of the width
  return { minX: -w / 2, maxX: w / 2, minY: (-h / 2) * c, maxY: (h / 2) * c + 0.3623 * w * s }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CHARTS: Record<SpaceName, Chart<any>> = {
  euclidean: planeChart,
  'poincare-disk': diskChart,
  sphere: hemisphereChart,
  solid: solidChart({ middle: [0, 0, 0], turn: IDENTITY, w: 0 }),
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

/** Where a scene starts facing: on the sphere, the place it names, or latitude 0, longitude 0; the bowl, from above */
export function startTurn(scene: SceneDef): Mat3 {
  const [lat, lon] =
    scene.facing ??
    (scene.space === 'solid'
      ? SOLID_FACING
      : scene.projection === 'hyperboloid'
        ? BOWL_FACING
        : [0, 0])
  return facingTurn(lat, lon)
}

/** The chart a scene is drawn in, with the globe turned as the reader left it, and the bowl as high as its figure asks */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function chartOf(scene: SceneDef, turn: Mat3, reach?: number, look?: Look): Chart<any> {
  if (scene.space === 'solid') return solidChart(look ?? { middle: [0, 0, 0], turn, w: 0 })
  if (scene.roll)
    return sheetChart(scene.roll.sheet, (scene.counts?.[scene.roll.by]?.at ?? 0) / 100)
  if (scene.projection === 'klein') return kleinChart
  if (scene.projection === 'half-plane') return halfPlaneChart
  if (scene.projection === 'hyperboloid') return bowlChart(turn, reach)
  if (scene.space !== 'sphere') return CHARTS[scene.space]
  if (scene.projection === 'flat') return flatChart(scene.facing?.[1] ?? 0)
  if (scene.projection === 'central') return centralChart(turn)
  return globeChart(turn)
}
