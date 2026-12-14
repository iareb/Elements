// From a computed figure and a step's visual state to the shapes on screen: lines, arcs,
// marks, points and labels, in screen pixels. Pure, so the tests can count ticks and arcs.
// In the plane lines are straight and circles are circles; in the disk and on the sphere
// every curve is followed along the space's own geodesics and circles, point by point,
// until the drawing is within a quarter of a pixel of it.
// Colours are not written here: every shape carries class names that styles.css maps to
// the palette's custom properties (src/palette/palette.ts).

import type { Point } from '../engine/plane.ts'
import type { Figure } from '../engine/lesson/scene.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { MARKS } from '../palette/palette.ts'
import { PLANE, type Chart, type Charted, type Geometry } from './chart.ts'
import { toScreen, type Size, type View } from './view.ts'

/** Line widths and mark sizes, in screen pixels */
export const SIZES = {
  line: 2,
  auxiliary: 1.5,
  point: 4.5,
  tick: 6,
  tickGap: 5,
  arc: 18,
  arcGap: 5,
  label: 16,
  labelOffset: 14,
} as const

export type Shape =
  | { type: 'path'; key: string; d: string; width: number; className: string }
  | {
      type: 'circle'
      key: string
      cx: number
      cy: number
      r: number
      width: number
      className: string
    }
  | {
      type: 'point'
      key: string
      name: string
      cx: number
      cy: number
      r: number
      className: string
    }
  | { type: 'label'; key: string; x: number; y: number; text: string; className: string }

const f = (n: number) => Math.round(n * 100) / 100

/** Each curve starts as this many pieces, each split in two while it strays from a straight line */
const PIECES = 16
/** How far the drawing may stray from the curve, in screen pixels */
const TOLERANCE = 0.25
const MAX_DEPTH = 10
/** Halvings to find where a curve goes behind the sphere */
const HORIZON_DEPTH = 40

/** Where a point of the space is on screen, and whether it can be seen */
const placer =
  <P>(chart: Chart<P>, view: View, size: Size) =>
  (p: P): Charted => {
    const c = chart.toChart(p)
    if (!Number.isFinite(c.x) || !Number.isFinite(c.y)) return { x: 0, y: 0, visible: false }
    return { ...toScreen(view, size, c), visible: c.visible }
  }

/**
 * A curve t ↦ at(t), t from t0 to t1, as the runs of screen points that can be seen: one run,
 * or more when the curve goes behind the sphere and comes back.
 */
export function trace<P>(
  at: (t: number) => P,
  t0: number,
  t1: number,
  place: (p: P) => Charted,
): Point[][] {
  const samples: Charted[] = []
  const refine = (ta: number, a: Charted, tb: number, b: Charted, depth: number) => {
    const tm = (ta + tb) / 2
    const m = place(at(tm))
    const split =
      a.visible !== b.visible
        ? depth < HORIZON_DEPTH
        : a.visible &&
          depth < MAX_DEPTH &&
          Math.hypot(m.x - (a.x + b.x) / 2, m.y - (a.y + b.y) / 2) > TOLERANCE
    if (split) {
      refine(ta, a, tm, m, depth + 1)
      refine(tm, m, tb, b, depth + 1)
    } else samples.push(b)
  }
  let ta = t0
  let a = place(at(t0))
  samples.push(a)
  for (let i = 1; i <= PIECES; i++) {
    const tb = t0 + ((t1 - t0) * i) / PIECES
    const b = place(at(tb))
    refine(ta, a, tb, b, 0)
    ta = tb
    a = b
  }
  const runs: Point[][] = []
  let run: Point[] = []
  for (const s of samples) {
    if (s.visible) run.push({ x: s.x, y: s.y })
    else {
      if (run.length > 1) runs.push(run)
      run = []
    }
  }
  if (run.length > 1) runs.push(run)
  return runs
}

const pathOf = (runs: Point[][]) =>
  runs.map((run) => run.map((p, i) => `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`).join('')).join('')

export function draw<P>(
  figure: Figure<P>,
  state: VisualState,
  view: View,
  size: Size,
  geometry: Geometry<P> = PLANE as unknown as Geometry<P>,
): Shape[] {
  const { space, chart } = geometry
  const flat = chart.kind === 'plane'
  const place = placer(chart, view, size)
  /** A point a tiny step from p along the geodesic toward q: on screen, the direction of that geodesic at p */
  const toward = (p: P, q: P) => {
    const d = space.distance(p, q)
    return place(d > 0 ? space.along(p, q, Math.min(1, 1e-6 / d)) : q)
  }
  /** The points of a circle of the space, from an angle about its centre */
  const circleAt = (center: P, radius: number) => {
    const ref = [
      [0, 0],
      [0.5, 0],
      [0, 0.5],
    ]
      .map((at) => space.fromScene(at as [number, number]))
      .find((q) => {
        const d = space.distance(center, q)
        // On the sphere, not the antipode: every geodesic from the centre goes through it
        return d > 1e-6 && (space.curvature !== 1 || d < Math.PI - 1e-6)
      })!
    const start = space.along(center, ref, radius / space.distance(center, ref))
    return (theta: number) => space.apply(space.rotation(center, theta), start)
  }
  const classOf = new Map<string, number>()
  state.classes.forEach((c, i) => c.members.forEach((m) => classOf.set(m, i)))
  // Classes are numbered per kind, segments and angles apart: the first class of angles takes the
  // first colour with one arc, as the first class of segments does with one tick (docs/spikes/palette.md)
  const colourOf = (cls: number) => `equal-${state.classes[cls]!.mark.count}`
  const highlighted = new Set(state.highlighted)

  const fills: Shape[] = []
  const halos: Shape[] = []
  const lines: Shape[] = []
  const marks: Shape[] = []
  const points: Shape[] = []
  const labels: Shape[] = []

  const style = (name: string) => {
    const cls = classOf.get(name)
    const auxiliary = state.roles[name] === 'auxiliary' && cls === undefined
    const width = auxiliary ? SIZES.auxiliary : SIZES.line
    const names = [
      'stroke',
      auxiliary ? 'auxiliary' : cls !== undefined ? colourOf(cls) : 'ink',
      highlighted.has(name) ? 'highlight' : '',
    ]
    return {
      className: names.filter(Boolean).join(' '),
      width: highlighted.has(name) ? width * MARKS.highlightWidth : width,
      halo: highlighted.has(name) ? width * MARKS.haloWidth : 0,
    }
  }

  const visiblePoints: Point[] = []
  for (const name of state.visible) {
    const v = figure.get(name)
    const p = v?.kind === 'point' ? place(v.at) : undefined
    if (p?.visible) visiblePoints.push(p)
  }
  const centroid = visiblePoints.length
    ? {
        x: visiblePoints.reduce((s, p) => s + p.x, 0) / visiblePoints.length,
        y: visiblePoints.reduce((s, p) => s + p.y, 0) / visiblePoints.length,
      }
    : { x: 0, y: 0 }

  for (const name of state.visible) {
    const v = figure.get(name)
    if (!v) continue // an optional object that does not exist in this figure
    const s = style(name)
    const stroke = (d: string, key = name) => {
      if (s.halo)
        halos.push({ type: 'path', key: `${key}-halo`, d, width: s.halo, className: 'halo' })
      lines.push({ type: 'path', key, d, width: s.width, className: s.className })
    }

    switch (v.kind) {
      case 'point': {
        const p = place(v.at)
        if (!p.visible) break
        const r = highlighted.has(name) ? SIZES.point * 1.5 : SIZES.point
        if (highlighted.has(name))
          halos.push({
            type: 'circle',
            key: `${name}-halo`,
            cx: p.x,
            cy: p.y,
            r: r + 3,
            width: 0,
            className: 'halo-fill',
          })
        points.push({ type: 'point', key: name, name, cx: p.x, cy: p.y, r, className: 'point' })
        // The label goes away from the middle of the figure, so it does not sit on a line
        const dx = p.x - centroid.x
        const dy = p.y - centroid.y
        const len = Math.hypot(dx, dy)
        const [ux, uy] = len < 1 ? [0.6, -0.8] : [dx / len, dy / len]
        labels.push({
          type: 'label',
          key: `${name}-label`,
          x: f(p.x + ux * SIZES.labelOffset),
          y: f(p.y + uy * SIZES.labelOffset),
          text: name,
          className: 'label',
        })
        break
      }
      case 'segment': {
        const a = place(v.from)
        const b = place(v.to)
        if (flat) stroke(`M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}`)
        else {
          const d = pathOf(trace((t) => space.along(v.from, v.to, t), 0, 1, place))
          if (d) stroke(d)
        }
        const cls = classOf.get(name)
        if (cls === undefined) break
        // The marks go across the middle of the segment, along its direction there
        const middle = flat ? undefined : space.along(v.from, v.to, 0.5)
        const m =
          middle === undefined
            ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, visible: true }
            : place(middle)
        const ahead = middle === undefined ? b : toward(middle, v.to)
        if (m.visible && Math.hypot(b.x - a.x, b.y - a.y) >= 1)
          marks.push(...ticks(name, m, ahead, state.classes[cls]!.mark.count))
        break
      }
      case 'circle': {
        if (!flat) {
          if (!(v.radius > 0)) break
          const at = circleAt(v.center, v.radius)
          const d = pathOf(trace(at, 0, 2 * Math.PI, place))
          if (d) stroke(d)
          break
        }
        const c = place(v.center)
        const r = v.radius * view.scale
        if (s.halo)
          halos.push({
            type: 'circle',
            key: `${name}-halo`,
            cx: c.x,
            cy: c.y,
            r,
            width: s.halo,
            className: 'halo',
          })
        lines.push({
          type: 'circle',
          key: name,
          cx: f(c.x),
          cy: f(c.y),
          r: f(r),
          width: s.width,
          className: s.className,
        })
        break
      }
      case 'angle': {
        const cls = classOf.get(name)
        const count = cls !== undefined ? state.classes[cls]!.mark.count : 1
        const vertex = place(v.vertex)
        if (!vertex.visible) break
        // The sides leave the vertex along geodesics: their directions there, not toward the far ends
        const from = flat ? place(v.from) : toward(v.vertex, v.from)
        const to = flat ? place(v.to) : toward(v.vertex, v.to)
        for (let i = 0; i < count; i++)
          stroke(arc(vertex, from, to, SIZES.arc + i * SIZES.arcGap), `${name}-arc${i + 1}`)
        break
      }
      case 'polygon': {
        let d: string
        if (flat)
          d =
            v.vertices
              .map(place)
              .map((p, i) => `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`)
              .join('') + 'Z'
        else {
          // The sides one after the other; a polygon partly out of sight is not filled
          const sides = v.vertices.map((p, i) =>
            trace((t) => space.along(p, v.vertices[(i + 1) % v.vertices.length]!, t), 0, 1, place),
          )
          if (!v.vertices.every((p) => place(p).visible) || sides.some((r) => r.length !== 1)) break
          d =
            sides
              .flat(2)
              .map((p, i) => `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`)
              .join('') + 'Z'
        }
        fills.push({
          type: 'path',
          key: name,
          d,
          width: 0,
          className: highlighted.has(name) ? 'fill highlight' : 'fill',
        })
        break
      }
    }
  }
  return [...fills, ...halos, ...lines, ...marks, ...points, ...labels]
}

/** One, two or three short strokes across a segment at its middle m, which runs toward `ahead`, in its class's colour. */
function ticks(name: string, m: Point, ahead: Point, count: number): Shape[] {
  const len = Math.hypot(ahead.x - m.x, ahead.y - m.y)
  if (!(len > 0)) return []
  const ux = (ahead.x - m.x) / len
  const uy = (ahead.y - m.y) / len
  const mx = m.x
  const my = m.y
  const out: Shape[] = []
  for (let i = 0; i < count; i++) {
    const off = (i - (count - 1) / 2) * SIZES.tickGap
    const cx = mx + ux * off
    const cy = my + uy * off
    out.push({
      type: 'path',
      key: `${name}-tick${i + 1}`,
      d: `M${f(cx - uy * SIZES.tick)} ${f(cy + ux * SIZES.tick)}L${f(cx + uy * SIZES.tick)} ${f(cy - ux * SIZES.tick)}`,
      width: SIZES.line,
      className: `stroke mark equal-${count}`,
    })
  }
  return out
}

/** The arc of radius r at the vertex, from the side toward `from` to the side toward `to`, the short way. */
function arc(vertex: Point, from: Point, to: Point, r: number): string {
  const unit = (p: Point) => {
    const len = Math.hypot(p.x - vertex.x, p.y - vertex.y) || 1
    return { x: (p.x - vertex.x) / len, y: (p.y - vertex.y) / len }
  }
  const u = unit(from)
  const w = unit(to)
  const sweep = u.x * w.y - u.y * w.x > 0 ? 1 : 0
  const s = { x: vertex.x + u.x * r, y: vertex.y + u.y * r }
  const e = { x: vertex.x + w.x * r, y: vertex.y + w.y * r }
  return `M${f(s.x)} ${f(s.y)}A${r} ${r} 0 0 ${sweep} ${f(e.x)} ${f(e.y)}`
}

/**
 * What is drawn behind a figure in a model: the edge of the disk, or the outline of the
 * sphere with its meridians and parallels every 30°, faint, so the hemisphere reads as round.
 */
export function backdrop(kind: Chart<unknown>['kind'], view: View, size: Size): Shape[] {
  if (kind === 'plane') return []
  const o = toScreen(view, size, { x: 0, y: 0 })
  const r = view.scale
  const out: Shape[] = []
  if (kind === 'hemisphere') {
    const at = (x: number, y: number) => toScreen(view, size, { x, y })
    for (const degrees of [-60, -30, 0, 30, 60]) {
      const phi = (degrees * Math.PI) / 180
      // A parallel, seen from the equator, is a straight line
      const a = at(-Math.cos(phi), Math.sin(phi))
      const b = at(Math.cos(phi), Math.sin(phi))
      out.push({
        type: 'path',
        key: `parallel${degrees}`,
        d: `M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}`,
        width: 1,
        className: 'graticule',
      })
      // A meridian is half an ellipse from pole to pole, its width the sine of its longitude
      const rx = Math.abs(Math.sin(phi)) * r
      const north = at(0, 1)
      const south = at(0, -1)
      out.push({
        type: 'path',
        key: `meridian${degrees}`,
        d:
          rx < 0.01
            ? `M${f(north.x)} ${f(north.y)}L${f(south.x)} ${f(south.y)}`
            : `M${f(north.x)} ${f(north.y)}A${f(rx)} ${f(r)} 0 0 ${degrees > 0 ? 1 : 0} ${f(south.x)} ${f(south.y)}`,
        width: 1,
        className: 'graticule',
      })
    }
  }
  out.push({
    type: 'circle',
    key: 'edge',
    cx: f(o.x),
    cy: f(o.y),
    r: f(r),
    width: 1.5,
    className: 'model-edge',
  })
  return out
}
