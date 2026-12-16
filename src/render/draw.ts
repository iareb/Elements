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
  arc: 22,
  arcGap: 5,
  /** The arc of an angle around others already marked at its vertex */
  outerArc: 60,
  label: 19,
  labelOffset: 17,
  /** Farther for a text longer than a letter, clear of the ring of a movable point */
  textOffset: 20,
  /** Average width of a character of a label, for the room it takes */
  labelCharacter: 8,
} as const

export type Shape =
  | {
      type: 'path'
      key: string
      d: string
      width: number
      className: string
      /** Filled with the pattern of a class of equal areas */
      pattern?: 1 | 2 | 3
    }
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
/** How far from its first point a whole line is followed in the disk, where the edge is at infinity: 12 ends within 1e-5 of it */
const DISK_REACH = 12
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

  /** Marked angles, to draw an unmarked one at the same vertex around them */
  const markedAngles = state.visible.flatMap((n) => {
    const v = classOf.has(n) ? figure.get(n) : undefined
    return v?.kind === 'angle' ? [v] : []
  })
  /** The directions of the two sides of an angle on screen, and the radius of its first and last arc */
  const angleOf = (name: string) => {
    const v = figure.get(name)
    if (v?.kind !== 'angle') return undefined
    const vertex = place(v.vertex)
    if (!vertex.visible) return undefined
    // The sides leave the vertex along geodesics: their directions there, not toward the far ends
    const from = flat ? place(v.from) : toward(v.vertex, v.from)
    const to = flat ? place(v.to) : toward(v.vertex, v.to)
    const cls = classOf.get(name)
    const count = cls !== undefined ? state.classes[cls]!.mark.count : 1
    const around =
      cls === undefined &&
      markedAngles.some((m) => space.distance(m.vertex, v.vertex) < 1e-9 && m.degrees < v.degrees)
    const inner = around ? SIZES.outerArc : SIZES.arc
    return { vertex, from, to, count, inner, outer: inner + (count - 1) * SIZES.arcGap }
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
      case 'line': {
        if (flat) {
          // From side to side of the screen, and past it: the line has no ends
          const a = place(v.a)
          const b = place(v.b)
          const len = Math.hypot(b.x - a.x, b.y - a.y)
          if (!(len > 0)) break
          const ux = (b.x - a.x) / len
          const uy = (b.y - a.y) / len
          const middle = (size.width / 2 - a.x) * ux + (size.height / 2 - a.y) * uy
          const reach = size.width + size.height
          const [t0, t1] = [middle - reach, middle + reach]
          stroke(`M${f(a.x + ux * t0)} ${f(a.y + uy * t0)}L${f(a.x + ux * t1)} ${f(a.y + uy * t1)}`)
          break
        }
        // A great circle closes on itself after 2π; a line of the disk goes on toward the edge
        const d = space.distance(v.a, v.b)
        const [t0, t1] =
          space.curvature === 1 ? [0, (2 * Math.PI) / d] : [-DISK_REACH / d, DISK_REACH / d]
        const path = pathOf(trace((t) => space.along(v.a, v.b, t), t0, t1, place))
        if (path) stroke(path)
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
        const a = angleOf(name)
        if (!a) break
        // As in Byrne's Euclid, the angle is a shape: its sector, faint under the arcs. A right
        // angle is a square instead, the mark everybody knows
        const cls = classOf.get(name)
        const mark = v.right ? corner : arc
        const slice = v.right ? corner(a.vertex, a.from, a.to, a.outer, true) : undefined
        fills.push({
          type: 'path',
          key: `${name}-sector`,
          d: slice ?? sector(a.vertex, a.from, a.to, a.outer),
          width: 0,
          className: cls === undefined ? 'fill' : `sector ${colourOf(cls)}`,
        })
        for (let i = 0; i < a.count; i++)
          stroke(mark(a.vertex, a.from, a.to, a.inner + i * SIZES.arcGap), `${name}-arc${i + 1}`)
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
        const cls = classOf.get(name)
        // With no side drawn as a segment of its own, the figure has its outline
        const sided = state.visible.some((n) => {
          const side = figure.get(n)
          return (
            side?.kind === 'segment' &&
            [side.from, side.to].every((e) => v.vertices.some((p) => space.distance(p, e) < 1e-9))
          )
        })
        fills.push({
          type: 'path',
          key: name,
          d,
          width: sided ? 0 : s.width,
          className: [
            cls === undefined ? 'fill' : `fill area ${colourOf(cls)}`,
            highlighted.has(name) ? 'highlight' : '',
            sided ? '' : 'outlined',
          ]
            .filter(Boolean)
            .join(' '),
        })
        // Equal areas share a colour and a pattern, which tells them apart without the colour
        if (cls !== undefined)
          fills.push({
            type: 'path',
            key: `${name}-pattern`,
            d,
            width: 0,
            className: 'pattern',
            pattern: state.classes[cls]!.mark.count,
          })
        break
      }
    }
  }
  // Labels last, once every line is known: away from the middle of the figure, off the lines,
  // off each other and inside the screen
  const pieces = piecesOf(lines)
  const distance = distanceToLines(lines, pieces)
  const taken: { at: Point; half: number }[] = []
  /**
   * Writes a text at the first of the places that is clear. When none is, a point keeps its name,
   * at the clearest; what would be beside a segment, or in an angle, is left out with less room
   * than it needs, since it would cross a line.
   */
  const write = (
    key: string,
    text: string,
    places: Point[],
    own?: Point,
    least = own ? -Infinity : LABEL_CLEAR,
  ) => {
    const half = spineOf(text)
    const others = visiblePoints.filter((q) => !own || Math.hypot(q.x - own.x, q.y - own.y) > 1)
    const clearance = (c: Point) => {
      const inside =
        c.x - half > LABEL_CLEAR &&
        c.x + half < size.width - LABEL_CLEAR &&
        c.y > LABEL_CLEAR &&
        c.y < size.height - LABEL_CLEAR
      const overlaps = taken.some(
        (t) =>
          Math.abs(t.at.x - c.x) < t.half + half + 2 * LABEL_CLEAR - 4 &&
          Math.abs(t.at.y - c.y) < SIZES.label,
      )
      // Along the middle of the text, from its first letter to its last
      const steps = Math.ceil((2 * half) / 6)
      let nearest = Infinity
      for (let i = 0; i <= steps; i++) {
        const q = { x: c.x - half + (steps ? (2 * half * i) / steps : 0), y: c.y }
        // A long text keeps clear of its own point too, ring included; a letter is placed off it
        const fromOwn = own && half > 0 ? Math.hypot(own.x - q.x, own.y - q.y) - RING : Infinity
        nearest = Math.min(
          nearest,
          distance(q),
          fromOwn,
          ...others.map((o) => Math.hypot(o.x - q.x, o.y - q.y) - SIZES.point),
        )
      }
      return nearest - (inside ? 0 : 100) - (overlaps ? 50 : 0)
    }
    if (places.length === 0) return
    let best = { place: places[0]!, clear: -Infinity }
    for (const p of places) {
      const clear = clearance(p)
      if (clear > best.clear + 1e-6) best = { place: p, clear }
      if (clear >= LABEL_CLEAR) break
    }
    if (best.clear < least) return
    const { x, y } = best.place
    taken.push({ at: best.place, half })
    labels.push({ type: 'label', key, x: f(x), y: f(y), text, className: 'label' })
  }
  for (const p of points) {
    if (p.type !== 'point') continue
    const at = { x: p.cx, y: p.cy }
    const away = Math.hypot(at.x - centroid.x, at.y - centroid.y)
    const wanted = away < 1 ? -0.93 : Math.atan2(at.y - centroid.y, at.x - centroid.x)
    const written = state.labels[p.name]
    const text = written ? `${p.name} ${written}` : p.name
    const half = spineOf(text)
    const offset = half > 0 ? SIZES.textOffset : SIZES.labelOffset
    const directions = Array.from({ length: LABEL_DIRECTIONS }, (_, i) => {
      // 0, +1, −1, +2, −2 … steps away from the wanted direction
      const turn = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * ((2 * Math.PI) / LABEL_DIRECTIONS)
      return { x: Math.cos(wanted + turn), y: Math.sin(wanted + turn) }
    })
    // Where angles are marked, not on their arcs: out of those angles, or else past the last arc
    const marked = state.visible.flatMap((n) => {
      const a = angleOf(n)
      return a && Math.hypot(a.vertex.x - at.x, a.vertex.y - at.y) < 1 ? [a] : []
    })
    const free = directions.filter((d) => !marked.some((a) => within(a, d)))
    const past = Math.max(0, ...marked.map((a) => a.outer)) + ANGLE_LABEL_GAP
    write(
      `${p.name}-label`,
      text,
      [
        ...free.map((d) => beside(at, d.x, d.y, half, offset)),
        ...(marked.length ? directions.map((d) => beside(at, d.x, d.y, half, past)) : []),
      ],
      at,
    )
  }
  // Inside an angle: past its arcs, along its middle, farther out the narrower the angle
  for (const name of state.visible) {
    const text = state.labels[name]
    const a = text ? angleOf(name) : undefined
    if (!text || !a) continue
    const u = unit(a.vertex, a.from)
    const w = unit(a.vertex, a.to)
    const len = Math.hypot(u.x + w.x, u.y + w.y)
    // A straight angle has no middle between its sides: straight up from one of them
    const m = len > 1e-3 ? { x: (u.x + w.x) / len, y: (u.y + w.y) / len } : { x: u.y, y: -u.x }
    const half = spineOf(text)
    const halfAngle = Math.acos(Math.max(-1, Math.min(1, m.x * u.x + m.y * u.y)))
    /** Places one after the other away from the vertex, turned from the middle by a part of the half angle */
    const row = (part: number, first: number, last: number) => {
      const [cos, sin] = [Math.cos(part * halfAngle), Math.sin(part * halfAngle)]
      const [x, y] = [m.x * cos - m.y * sin, m.x * sin + m.y * cos]
      return Array.from({ length: last - first }, (_, i) =>
        beside(a.vertex, x, y, half, a.outer + ANGLE_LABEL_GAP + (first + i) * 4),
      )
    }
    // Near the arcs first, off the middle if a line runs along it; far only in a narrow angle
    // Never past a line of the figure: beyond the opposite side it would name something else
    const places = [row(0, 0, 5), row(0.4, 0, 5), row(-0.4, 0, 5), row(0, 5, 14)]
      .flat()
      .filter((p) => !pieces.some(([b, c]) => crosses(a.vertex, p, b, c)))
    write(`${name}-label`, text, places, a.vertex, ANGLE_LABEL_CLEAR)
  }
  // Inside a polygon: at the middle of its corners, or near it, towards one of them
  for (const name of state.visible) {
    const text = state.labels[name]
    const v = figure.get(name)
    if (!text || v?.kind !== 'polygon') continue
    const corners = v.vertices.map(place)
    if (!corners.every((c) => c.visible)) continue
    const middle = {
      x: corners.reduce((s, c) => s + c.x, 0) / corners.length,
      y: corners.reduce((s, c) => s + c.y, 0) / corners.length,
    }
    const near = [0.25, 0.4].flatMap((t) =>
      corners.map((c) => ({
        x: middle.x + t * (c.x - middle.x),
        y: middle.y + t * (c.y - middle.y),
      })),
    )
    write(`${name}-label`, text, [middle, ...near])
  }
  // Beside a segment: on the side away from the middle of the figure, at its middle or near it
  for (const name of state.visible) {
    const text = state.labels[name]
    const v = figure.get(name)
    if (!text || v?.kind !== 'segment') continue
    const a = place(v.from)
    const b = place(v.to)
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    if (!a.visible || !b.visible || len < SHORTEST_WRITTEN) continue
    const [nx, ny] = [-(b.y - a.y) / len, (b.x - a.x) / len]
    const half = spineOf(text)
    const spots = [0.5, 0.4, 0.6, 0.3, 0.7].map((t) =>
      flat
        ? { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) }
        : place(space.along(v.from, v.to, t)),
    )
    const out = (spots[0]!.x - centroid.x) * nx + (spots[0]!.y - centroid.y) * ny < 0 ? -1 : 1
    const candidates = [out, -out].flatMap((side) =>
      spots.map((m) => beside(m, nx * side, ny * side, half, SIZES.labelOffset)),
    )
    write(`${name}-label`, text, candidates)
  }
  return [...fills, ...halos, ...lines, ...marks, ...points, ...labels]
}

/** Directions tried for a label, and how far its middle must stay from lines and points, in pixels */
const LABEL_DIRECTIONS = 24
const LABEL_CLEAR = 9.5
/** With less than this around it, a letter in an angle would sit on a line: better none */
const ANGLE_LABEL_CLEAR = 6
/** From the last arc of an angle to the middle of its label, in pixels */
const ANGLE_LABEL_GAP = 12

/** Radius of the ring around a movable point, in pixels */
const RING = SIZES.point + 3

/** A segment shorter than this, in pixels, gets nothing written beside it */
const SHORTEST_WRITTEN = 12

/** Half the width of a text between the middles of its first and last letters: 0 for a single letter */
const spineOf = (text: string) => (([...text].length - 1) * SIZES.labelCharacter) / 2

/** The middle of a text beside a point, in a direction: as far as a letter's, plus the text's own width */
const beside = (at: Point, dx: number, dy: number, half: number, offset: number): Point => ({
  x: at.x + dx * offset + Math.max(-1, Math.min(1, dx * 1.5)) * half,
  y: at.y + dy * offset,
})

/** The straight pieces the lines drawn are made of, not the arcs of the angles */
function piecesOf(lines: Shape[]): [Point, Point][] {
  const pieces: [Point, Point][] = []
  for (const s of lines) {
    if (s.type !== 'path' || s.d.includes('A')) continue
    let last: Point | undefined
    for (const [, command, x, y] of s.d.matchAll(/([ML])(\S+) ([^ML]+)/g)) {
      const p = { x: Number(x), y: Number(y) }
      if (command === 'L' && last) pieces.push([last, p])
      last = p
    }
  }
  return pieces
}

/** Whether a direction from the vertex of an angle points between its two sides */
function within(a: { vertex: Point; from: Point; to: Point }, d: Point): boolean {
  const u = unit(a.vertex, a.from)
  const w = unit(a.vertex, a.to)
  const opening = u.x * w.x + u.y * w.y
  return d.x * u.x + d.y * u.y >= opening && d.x * w.x + d.y * w.y >= opening
}

/** Whether the way from a vertex to a place meets a piece of line, other than the sides that leave the vertex */
function crosses(vertex: Point, place: Point, b: Point, c: Point): boolean {
  const d = { x: place.x - vertex.x, y: place.y - vertex.y }
  const e = { x: c.x - b.x, y: c.y - b.y }
  const det = d.x * e.y - d.y * e.x
  if (Math.abs(det) < 1e-9) return false
  const f = { x: b.x - vertex.x, y: b.y - vertex.y }
  const t = (f.x * e.y - f.y * e.x) / det
  const s = (f.x * d.y - f.y * d.x) / det
  return t > 0.05 && t <= 1 && s >= 0 && s <= 1
}

/** How far a screen point is from the lines drawn: circles, and paths of straight pieces. */
function distanceToLines(lines: Shape[], pieces: [Point, Point][]): (p: Point) => number {
  const circles = lines.flatMap((s) => (s.type === 'circle' ? [s] : []))
  return (p) => {
    let least = Infinity
    for (const c of circles)
      least = Math.min(least, Math.abs(Math.hypot(p.x - c.cx, p.y - c.cy) - c.r))
    for (const [a, b] of pieces) {
      const dx = b.x - a.x
      const dy = b.y - a.y
      const l2 = dx * dx + dy * dy
      const t = l2 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2)) : 0
      least = Math.min(least, Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy))
    }
    return least
  }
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
  const u = unit(vertex, from)
  const w = unit(vertex, to)
  const sweep = u.x * w.y - u.y * w.x > 0 ? 1 : 0
  const s = { x: vertex.x + u.x * r, y: vertex.y + u.y * r }
  const e = { x: vertex.x + w.x * r, y: vertex.y + w.y * r }
  return `M${f(s.x)} ${f(s.y)}A${r} ${r} 0 0 ${sweep} ${f(e.x)} ${f(e.y)}`
}

/** The square in a right angle, as high as an arc of radius r is far: its two outer sides, or all of it */
function corner(vertex: Point, from: Point, to: Point, r: number, whole = false): string {
  const s = r * 0.72
  const u = unit(vertex, from)
  const w = unit(vertex, to)
  const at = (a: number, b: number) =>
    `${f(vertex.x + (a * u.x + b * w.x) * s)} ${f(vertex.y + (a * u.y + b * w.y) * s)}`
  return `M${at(1, 0)}L${at(1, 1)}L${at(0, 1)}${whole ? `L${at(0, 0)}Z` : ''}`
}

/** The slice between the two sides of an angle, up to a radius */
function sector(vertex: Point, from: Point, to: Point, r: number): string {
  return `${arc(vertex, from, to, r)}L${f(vertex.x)} ${f(vertex.y)}Z`
}

/** The direction from one screen point to another */
function unit(from: Point, to: Point): Point {
  const len = Math.hypot(to.x - from.x, to.y - from.y) || 1
  return { x: (to.x - from.x) / len, y: (to.y - from.y) / len }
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
