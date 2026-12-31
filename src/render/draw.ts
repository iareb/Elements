// From a computed figure and a step's visual state to the shapes on screen: lines, arcs,
// marks, points and labels, in screen pixels. Pure, so the tests can count ticks and arcs.
// In the plane lines are straight and circles are circles; in the disk and on the sphere
// every curve is followed along the space's own geodesics and circles, point by point,
// until the drawing is within a quarter of a pixel of it. On the globe what is behind is
// drawn too, faint and dashed, and a polygon partly behind is filled up to the outline.
// Colours are not written here: every shape carries class names that styles.css maps to
// the palette's custom properties (src/palette/palette.ts).

import type { Point } from '../engine/plane.ts'
import { segmentAt, timesOf, type Figure } from '../engine/lesson/scene.ts'
import { cycleAt, FAR } from '../engine/space/ideal.ts'
import { planeOf } from '../engine/space/solid.ts'
import { apply, dot as inner, IDENTITY, type Mat3, type Vec3 } from '../engine/space/vec3.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { MARKS } from '../palette/palette.ts'
import { bowlOutline, fromCentre, PLANE, type Chart, type Charted, type Geometry } from './chart.ts'
import {
  hullOf,
  inFront,
  isBehind,
  screensOf,
  straight,
  within as clipTo,
  type SolidChart,
} from './solid.ts'
import { toScreen, type AxisTicks, type Size, type View } from './view.ts'

/** Line widths and mark sizes, in screen pixels */
export const SIZES = {
  line: 2,
  /** A part told apart by its colour: thin lines hide a colour */
  part: 2.75,
  auxiliary: 1.5,
  /** The edge of a sheet in space */
  rim: 1.25,
  point: 4.5,
  tick: 6,
  tickGap: 5,
  /** The shortest piece of a road that carries its marks */
  markedPiece: 24,
  arc: 22,
  arcGap: 5,
  /** The arc of an angle around others already marked at its vertex */
  outerArc: 60,
  label: 19,
  labelOffset: 17,
  /** Farther for a text longer than a letter, clear of the ring of a movable point */
  textOffset: 20,
  /** How far above the top of a figure its name stands */
  caption: 16,
  /** Average width of a character of a label, for the room it takes */
  labelCharacter: 8,
} as const

export type Shape = (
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
) & {
  /** Less than 1 while it comes or goes between two acts (unroll.ts) */
  opacity?: number
}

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
  (p: P): Placed => {
    const c = chart.toChart(p)
    if (!Number.isFinite(c.x) || !Number.isFinite(c.y))
      return { x: 0, y: 0, visible: false, gone: true, off: 0 }
    const { x, y } = toScreen(view, size, c)
    const off =
      (x < -OFF ? 1 : 0) |
      (x > size.width + OFF ? 2 : 0) |
      (y < -OFF ? 4 : 0) |
      (y > size.height + OFF ? 8 : 0)
    return { x, y, visible: c.visible, gone: c.gone, off }
  }

/** A point on screen; `off` says past which sides of it, one bit each */
interface Placed extends Charted {
  off?: number
}

/** Past the sides of the screen by this much, in pixels, a curve is not followed closely */
const OFF = 200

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
  return traceAll(at, t0, t1, place).seen
}

/** The runs of a curve that can be seen, and with `behind` those hidden behind the globe or the bowl as well */
export function traceAll<P>(
  at: (t: number) => P,
  t0: number,
  t1: number,
  place: (p: P) => Placed,
  behind = false,
): { seen: Point[][]; hidden: Point[][] } {
  const samples: Placed[] = []
  const refine = (ta: number, a: Placed, tb: number, b: Placed, depth: number) => {
    const tm = (ta + tb) / 2
    const m = place(at(tm))
    const split =
      a.visible !== b.visible || Boolean(a.gone) !== Boolean(b.gone)
        ? depth < HORIZON_DEPTH
        : (a.visible || (behind && !a.gone)) &&
          depth < MAX_DEPTH &&
          // All past one side of the screen: what it does there is not seen
          !((a.off ?? 0) & (m.off ?? 0) & (b.off ?? 0)) &&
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
  const runsOf = (seen: boolean) => {
    const runs: Point[][] = []
    let run: Point[] = []
    samples.forEach((s, i) => {
      if (s.visible === seen && !(s.gone && !seen)) {
        // A hidden run starts and ends on the outline, where the seen one stops
        if (!seen && run.length === 0 && i > 0)
          run.push({ x: samples[i - 1]!.x, y: samples[i - 1]!.y })
        run.push({ x: s.x, y: s.y })
      } else {
        if (!seen && run.length > 0) run.push({ x: s.x, y: s.y })
        if (run.length > 1) runs.push(run)
        run = []
      }
    })
    if (run.length > 1) runs.push(run)
    return runs
  }
  return { seen: runsOf(true), hidden: behind ? runsOf(false) : [] }
}

const pathOf = (runs: Point[][]) =>
  runs.map((run) => run.map((p, i) => `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`).join('')).join('')

/** Points along each side of a polygon on the bowl */
const BOWL_SIDE = 32

export function draw<P>(
  figure: Figure<P>,
  state: VisualState,
  view: View,
  size: Size,
  geometry: Geometry<P> = PLANE as unknown as Geometry<P>,
  /** Words above whole figures: "acuto", "rombo" */
  captions: Readonly<Record<string, string>> = {},
  /** What stands in the corner at the top right, over the figure: names keep out of it */
  buttons?: { left: number; bottom: number },
  /** Drawn behind, and names keep off it too: the axes and their numbers */
  around: readonly Shape[] = [],
  /** In space: the glass, which hides nothing */
  clear?: string,
): Shape[] {
  const { space, chart } = geometry
  const flat = chart.kind === 'plane'
  const globe = chart.kind === 'hemisphere'
  const bowl = chart.kind === 'bowl'
  const sheet = chart.kind === 'sheet'
  /** On the globe, on the bowl and on a rolled sheet what goes behind is drawn too, faint */
  const through = globe || bowl || sheet
  const place = placer(chart, view, size)
  // In space every line is straight, whole or in pieces: some of it can be behind a sheet
  const look = chart.kind === 'solid' ? (chart as unknown as SolidChart).look : undefined
  const screens = look
    ? screensOf(
        look,
        state.visible.flatMap((n) => {
          const v = figure.get(n)
          if (v?.kind === 'solid')
            return v.round || (v.are && v.are !== 'faces') ? [] : (v.faces as unknown as Vec3[][])
          return v?.kind === 'polygon' && n !== clear ? [v.vertices as unknown as Vec3[]] : []
        }),
      )
    : []
  const box = { minX: -OFF, minY: -OFF, maxX: size.width + OFF, maxY: size.height + OFF }
  /** The paths of some straight lines of space: what is seen, and what is behind */
  const straights = (ends: readonly (readonly [P, P])[], whole = false) => {
    const paths = { seen: '', hidden: '' }
    for (const [a, b] of ends) {
      const pieces = straight(look!, screens, a as Vec3, b as Vec3, whole)
      for (const side of ['seen', 'hidden'] as const)
        for (const [p, q] of pieces[side]) {
          const drawn = clipTo([place(p as P), place(q as P)], box)
          if (drawn) paths[side] += pathOf([drawn])
        }
    }
    return paths
  }
  /** A polygon of space, as far as it is in front of who looks */
  const flatPiece = (vertices: readonly P[]) => {
    const ps = inFront(look!, vertices as unknown as Vec3[]).map((p) => place(p as P))
    // All turning one way: two pieces one over the other must not cancel out
    const turn = ps.reduce((s, p, i) => {
      const q = ps[(i + 1) % ps.length]!
      return s + p.x * q.y - q.x * p.y
    }, 0)
    if (turn < 0) ps.reverse()
    return ps.length > 2 ? `${pathOf([ps])}Z` : ''
  }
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
  /** What to write, ratios included: they are read off this figure */
  const texts: Record<string, string> = { ...state.labels }
  for (const [name, other] of Object.entries(state.times ?? {})) {
    const times = timesOf(figure, name, other)
    if (times !== undefined) texts[name] = `× ${ratio.format(times)}`
  }
  const classOf = new Map<string, number>()
  state.classes.forEach((c, i) => c.members.forEach((m) => classOf.set(m, i)))
  // Classes are numbered per kind, segments and angles apart: the first class of angles takes the
  // first colour with one arc, as the first class of segments does with one tick (docs/spikes/palette.md)
  const colourOf = (cls: number) => `equal-${state.classes[cls]!.mark.count}`
  /** Of equal things, or of a part the step tells apart */
  const hueOf = (name: string) => {
    const cls = classOf.get(name)
    const part = state.parts?.[name]
    return cls !== undefined ? colourOf(cls) : part && `part-${part}`
  }
  const highlighted = new Set(state.highlighted)

  const fills: Shape[] = []
  const behind: Shape[] = []
  const halos: Shape[] = []
  const lines: Shape[] = []
  const marks: Shape[] = []
  const points: Shape[] = []
  const labels: Shape[] = []

  const style = (name: string) => {
    const hue = hueOf(name)
    const auxiliary = state.roles[name] === 'auxiliary' && hue === undefined
    // In space dots mean behind something, so the edge of a sheet and the lines of a floor are thin and whole
    const rim = auxiliary && look && ['polygon', 'net'].includes(figure.get(name)?.kind ?? '')
    const width = rim ? SIZES.rim : auxiliary ? SIZES.auxiliary : SIZES.line
    const own = hue?.startsWith('part') ? SIZES.part : width
    const names = [
      'stroke',
      rim ? 'rim' : auxiliary ? 'auxiliary' : (hue ?? 'ink'),
      highlighted.has(name) ? 'highlight' : '',
    ]
    return {
      className: names.filter(Boolean).join(' '),
      width: highlighted.has(name) ? width * MARKS.highlightWidth : own,
      halo: highlighted.has(name) ? width * MARKS.haloWidth : 0,
    }
  }

  /** Marked angles, to draw an unmarked one at the same vertex around them */
  const markedAngles = state.visible.flatMap((n) => {
    const v = classOf.has(n) ? figure.get(n) : undefined
    return v?.kind === 'angle' ? [v] : []
  })
  /** The same for angles told apart: of two at one vertex, one inside the other, the wider goes around */
  const toldAngles = state.visible.flatMap((n) => {
    const v = state.parts?.[n] ? figure.get(n) : undefined
    return v?.kind === 'angle' ? [v] : []
  })
  const isInside = (a: { vertex: P; from: P; to: P }, wide: typeof a & { degrees: number }) =>
    [a.from, a.to].every(
      (p) =>
        space.angle(wide.vertex, wide.from, p) + space.angle(wide.vertex, p, wide.to) <
        (wide.degrees * Math.PI) / 180 + 1e-6,
    )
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
    const at = (m: { vertex: P; degrees: number }) =>
      space.distance(m.vertex, v.vertex) < 1e-9 && m.degrees < v.degrees - 1e-6
    const around =
      cls === undefined &&
      (markedAngles.some(at) ||
        (state.parts?.[name] !== undefined && toldAngles.some((m) => at(m) && isInside(m, v))))
    const inner = around ? SIZES.outerArc : SIZES.arc
    const outer = inner + (count - 1) * SIZES.arcGap
    return { vertex, from, to, count, inner, outer, ...(v.whole && { turned: v.degrees }) }
  }

  const visiblePoints: Point[] = []
  for (const name of state.visible) {
    const v = figure.get(name)
    const p = v?.kind === 'point' || v?.kind === 'ideal' ? place(v.at) : undefined
    if (p?.visible && !p.off) visiblePoints.push(p)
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
    /** A curve of the sphere or the disk: what can be seen, and on the globe what is behind */
    const curve = (at: (t: number) => P, t0: number, t1: number) => {
      const runs = traceAll(at, t0, t1, place, through)
      strokes(pathOf(runs.seen), pathOf(runs.hidden))
    }
    const strokes = (d: string, h: string) => {
      if (d) stroke(d)
      if (h)
        behind.push({
          type: 'path',
          key: `${name}-behind`,
          d: h,
          width: SIZES.auxiliary * (highlighted.has(name) ? MARKS.highlightWidth : 1),
          className: `${s.className.replace(' highlight', '')} behind`,
        })
    }

    switch (v.kind) {
      case 'point': {
        const p = place(v.at)
        if (!p.visible) {
          if (through && !p.gone)
            behind.push({
              type: 'circle',
              key: `${name}-behind`,
              cx: p.x,
              cy: p.y,
              r: SIZES.point * (highlighted.has(name) ? 1.5 : 0.7),
              width: 1,
              className: 'point behind',
            })
          break
        }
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
      case 'ideal': {
        // On the edge of the map, where the map has one there: an open dot, for what is not a point
        const p = place(v.at)
        if (p.gone || !p.visible) break
        points.push({
          type: 'point',
          key: name,
          name,
          cx: p.x,
          cy: p.y,
          r: highlighted.has(name) ? SIZES.point * 1.5 : SIZES.point,
          className: 'point ideal',
        })
        break
      }
      case 'cycle': {
        // Twice this far from where it begins: near the edge, or past the rim of the bowl
        const s = bowl ? (chart.reach ?? 2) + 1 : FAR / 2
        curve(cycleAt(v.cycle) as unknown as (t: number) => P, -s, s)
        break
      }
      case 'graph': {
        // A quarter of a turn at a time, so that no wave is missed between two points
        const parts = Math.ceil(v.to / 90)
        const runs = Array.from({ length: parts }, (_, i) =>
          trace(v.at, (v.to * i) / parts, (v.to * (i + 1)) / parts, place),
        )
        const d = pathOf(runs.flat())
        if (d) stroke(d)
        break
      }
      case 'segment': {
        if (
          space.kind === 'spherical' &&
          v.way !== 'flat' &&
          Math.PI - space.distance(v.from, v.to) < 1e-9
        )
          break
        const a = place(v.from)
        const b = place(v.to)
        const path = segmentAt(space, v)
        if (flat) stroke(`M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}`)
        else if (look) {
          const { seen, hidden } = straights([[v.from, v.to]])
          strokes(seen, hidden)
        } else curve(path, 0, 1)
        const cls = classOf.get(name)
        if (cls === undefined) break
        // The marks go across the middle of the segment, along its direction there
        const middle = flat ? undefined : path(0.5)
        const m =
          middle === undefined
            ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, visible: true }
            : place(middle)
        const ahead = middle === undefined ? b : place(path(0.5 + 1e-4))
        if (m.visible && Math.hypot(b.x - a.x, b.y - a.y) >= 1)
          marks.push(...ticks(name, m, ahead, state.classes[cls]!.mark.count))
        break
      }
      case 'row':
      case 'road': {
        // Side by side, two triangles share no side: every one is drawn whole
        const chains = v.kind === 'road' ? [v.stops] : v.triangles.map((t) => [...t, t[0]!])
        const pieces = chains.flatMap((c) => c.slice(1).map((q, i) => [c[i]!, q] as const))
        const runs = pieces.map(([p, q]) =>
          traceAll((t) => space.along(p, q, t), 0, 1, place, through),
        )
        strokes(pathOf(runs.flatMap((r) => r.seen)), pathOf(runs.flatMap((r) => r.hidden)))
        const cls = classOf.get(name)
        if (cls === undefined || v.kind === 'row') break
        pieces.forEach(([p, q], i) => {
          const m = place(space.along(p, q, 0.5))
          const ahead = place(space.along(p, q, 0.5 + 1e-4))
          // Near the edge of the disk a piece is too short for its marks: they would run together
          const [start, end] = [place(p), place(q)]
          const long = Math.hypot(end.x - start.x, end.y - start.y) >= SIZES.markedPiece
          if (m.visible && long)
            marks.push(...ticks(`${name}-${i + 1}`, m, ahead, state.classes[cls]!.mark.count))
        })
        break
      }
      case 'solid': {
        const to: Vec3 = [look!.turn[0], look!.turn[1], look!.turn[2]]
        const hue = hueOf(name)
        const fill = (key: string, d: string, strong = false) => {
          const plain = strong ? 'fill tiles' : 'fill'
          const className = hue === undefined ? plain : `fill area ${hue}`
          if (d) fills.push({ type: 'path', key: `${name}-${key}`, d, width: 0, className })
        }
        const has = (what: typeof v.are) => v.are === undefined || v.are === what
        const dot = (p: P, i: number, hidden: boolean) => {
          const { x, y } = place(p)
          const told = hue === undefined ? '' : ` ${hue}`
          const className = `point${hidden ? ' behind' : ''}${told}`
          const r = SIZES.point * (highlighted.has(name) ? 1.5 : told ? 1.1 : 0.7)
          const list = hidden ? behind : points
          list.push({
            type: 'circle',
            key: `${name}-corner${i}`,
            cx: x,
            cy: y,
            r,
            width: hidden ? 1 : 0,
            className,
          })
        }
        if (v.round) {
          const runs = { seen: [] as Point[][], hidden: [] as Point[][] }
          for (const edge of v.round.edges)
            edge.slice(1).forEach((q, i) => {
              const p = edge[i]!
              const side = [...p.out, ...q.out].some((n) => inner(n, to) > 0) ? 'seen' : 'hidden'
              const last = runs[side].at(-1)
              const [from, end] = [place(p.at), place(q.at)]
              if (last && last.at(-1)!.x === from.x && last.at(-1)!.y === from.y) last.push(end)
              else runs[side].push([from, end])
            })
          if (has('edges')) strokes(pathOf(runs.seen), pathOf(runs.hidden))
          const outline = hullOf(v.round.skin.map(place))
          const d = `${pathOf([outline])}Z`
          if (has('faces')) {
            lines.push({
              type: 'path',
              key: `${name}-outline`,
              d,
              width: SIZES.rim,
              className: 'stroke rim',
            })
            fill('fill', d)
          }
          if (!has('corners')) break
          v.corners.forEach((p, i) => {
            const out = v
              .round!.edges.flat()
              .filter((e) => e.at === p || space.distance(e.at, p) < 1e-9)
            dot(p, i, !out.some((e) => e.out.some((n) => inner(n, to) > 0)))
          })
          break
        }
        if (has('edges')) {
          const { seen, hidden } = straights(v.edges)
          strokes(seen, hidden)
        }
        // Of a closed solid only what faces the reader; faces laid open show both their sides
        const front = v.faces
          .map((f, i) => ({ f, strong: v.dark.includes(i) }))
          .filter(({ f }) => {
            const s = planeOf(f as unknown as Vec3[])
            return !v.closed || (s !== undefined && inner(s.normal, to) > 0)
          })
        if (has('faces')) {
          // Faces alone have their outline when they are off the solid, or pointed at from the text
          if (v.are && (v.apart || state.pointed?.includes(name))) {
            const sides = front.flatMap(({ f }) =>
              f.map((p, i): [P, P] => [p, f[(i + 1) % f.length]!]),
            )
            const { seen, hidden } = straights(sides)
            strokes(seen, hidden)
          }
          fill('fill', front.flatMap(({ f, strong }) => (strong ? [] : [flatPiece(f)])).join(''))
          fill(
            'dark',
            front.flatMap(({ f, strong }) => (strong ? [flatPiece(f)] : [])).join(''),
            true,
          )
        }
        if (has('corners') && (v.closed || v.apart))
          v.corners.forEach((p, i) => dot(p, i, isBehind(screens, p as unknown as Vec3)))
        break
      }
      case 'net': {
        const { seen, hidden } = straights(v.lines)
        strokes(seen, hidden)
        const d = v.tiles.map(flatPiece).join('')
        const hue = hueOf(name)
        if (d)
          fills.push({
            type: 'path',
            key: `${name}-tiles`,
            d,
            width: 0,
            className: hue === undefined ? 'fill tiles' : `fill area ${hue}`,
          })
        break
      }
      case 'conic': {
        // Point by point, its pieces joined again: dots begin once, where it goes behind
        const runs = { seen: [] as Point[][], hidden: [] as Point[][] }
        for (const arc of v.arcs)
          arc.slice(1).forEach((b, i) => {
            const pieces = straight(look!, screens, arc[i] as Vec3, b as Vec3)
            for (const side of ['seen', 'hidden'] as const)
              for (const [p, q] of pieces[side]) {
                const [from, to] = [place(p as P), place(q as P)]
                const last = runs[side].at(-1)
                const end = last?.at(-1)
                if (end && Math.hypot(end.x - from.x, end.y - from.y) < 0.01) last!.push(to)
                else runs[side].push([from, to])
              }
          })
        strokes(pathOf(runs.seen), pathOf(runs.hidden))
        const d = v.lit.map(flatPiece).join('')
        const hue = hueOf(name)
        if (d)
          fills.push({
            type: 'path',
            key: `${name}-fill`,
            d,
            width: 0,
            className: hue === undefined ? 'fill' : `fill area ${hue}`,
          })
        break
      }
      case 'line': {
        if (look) {
          const { seen, hidden } = straights([[v.a, v.b]], true)
          strokes(seen, hidden)
          break
        }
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
        // From a point on the bowl, all of a line that is on it is nearer than twice its height
        const reach = bowl ? 2 * (chart.reach ?? 2) : DISK_REACH
        const [t0, t1] = space.curvature === 1 ? [0, (2 * Math.PI) / d] : [-reach / d, reach / d]
        curve((t) => space.along(v.a, v.b, t), t0, t1)
        break
      }
      case 'circle': {
        if (!flat) {
          if (!(v.radius > 0)) break
          curve(circleAt(v.center, v.radius), 0, 2 * Math.PI)
          break
        }
        const c = place(v.center)
        const r = v.radius * view.scale
        if (v.disk) {
          const hue = hueOf(name)
          fills.push({
            type: 'circle',
            key: `${name}-disk`,
            cx: f(c.x),
            cy: f(c.y),
            r: f(r),
            width: 0,
            className: hue ? `fill area ${hue}` : 'fill',
          })
        }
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
        if (v.onCircle) {
          const vertex = place(v.vertex)
          const from = place(v.from)
          const to = place(v.to)
          const radius = Math.hypot(from.x - vertex.x, from.y - vertex.y)
          stroke(arc(vertex, from, to, radius, v.degrees), `${name}-arc`)
          break
        }
        const a = angleOf(name)
        if (!a) break
        // As in Byrne's Euclid, the angle is a shape: its sector, faint under the arcs. A right
        // angle is a square instead, the mark everybody knows
        const hue = hueOf(name)
        const rightOnChart = v.right && chart.kind !== 'klein'
        const slice = rightOnChart ? corner(a.vertex, a.from, a.to, a.outer, true) : undefined
        fills.push({
          type: 'path',
          key: `${name}-sector`,
          d: slice ?? sector(a.vertex, a.from, a.to, a.outer, a.turned),
          width: 0,
          className: hue === undefined ? 'fill' : `sector ${hue}`,
        })
        for (let i = 0; i < a.count; i++) {
          const r = a.inner + i * SIZES.arcGap
          const d = rightOnChart
            ? corner(a.vertex, a.from, a.to, r)
            : arc(a.vertex, a.from, a.to, r, a.turned)
          stroke(d, `${name}-arc${i + 1}`)
        }
        break
      }
      case 'polygon': {
        if (!Number.isFinite(v.area)) break
        /** The way along each side, from 0 to 1 */
        const ways =
          v.sides ??
          v.vertices.map((p, i) => {
            const q = v.vertices[(i + 1) % v.vertices.length]!
            return (t: number) => space.along(p, q, t)
          })
        let d: string
        /** On the globe a polygon partly behind is cut along the outline, which is not one of its sides */
        let cut = false
        if (look) d = flatPiece(v.vertices)
        else if (flat)
          d =
            v.vertices
              .map(place)
              .map((p, i) => `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`)
              .join('') + 'Z'
        else if (globe) {
          const clip = clipped(
            v.vertices as unknown as Vec3[],
            (a, b, t) => space.along(a as P, b as P, t) as unknown as Vec3,
            chart.turn ?? IDENTITY,
            view,
            size,
          )
          if (!clip) break
          d = clip.d
          cut = clip.cut
        } else if (bowl || sheet) {
          // The surface lets it show through: the whole of it, when it is all on the bowl
          const edge = ways.flatMap((way) =>
            Array.from({ length: BOWL_SIDE }, (_, k) => place(way(k / BOWL_SIDE))),
          )
          if (edge.some((p) => p.gone)) break
          d = edge.map((p, i) => `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`).join('') + 'Z'
          cut = edge.some((p) => !p.visible)
        } else {
          // The sides one after the other; a polygon partly out of sight is not filled
          const sides = ways.map((way) => trace(way, 0, 1, place))
          if (!v.vertices.every((p) => place(p).visible) || sides.some((r) => r.length !== 1)) break
          d =
            sides
              .flat(2)
              .map((p, i) => `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`)
              .join('') + 'Z'
        }
        // An area pointed at from the text has its outline, over whatever crosses it
        if (state.pointed?.includes(name)) stroke(d, `${name}-pointed`)
        const cls = classOf.get(name)
        // With no side drawn as a segment of its own, the figure has its outline
        const segments = state.visible.flatMap((n) => {
          const side = figure.get(n)
          return side?.kind === 'segment' ? [[side.from, side.to] as const] : []
        })
        const sided = segments.some((ends) =>
          ends.every((e) => v.vertices.some((p) => space.distance(p, e) < 1e-9)),
        )
        if (!d) break
        // A sheet in space keeps its rim, but for the sides that are segments of their own
        if (look && (!sided || s.width === SIZES.rim)) {
          const n = v.vertices.length
          const { seen, hidden } = straights(
            v.vertices
              .map((p, i) => [p, v.vertices[(i + 1) % n]!] as const)
              .filter(
                (side) =>
                  !segments.some((ends) =>
                    side.every((p) => ends.some((e) => space.distance(p, e) < 1e-9)),
                  ),
              ),
          )
          strokes(seen, hidden)
        }
        if (cut && !sided) {
          // The outline follows the sides only, not the edge of the globe
          const outline = ways.flatMap((way) => trace(way, 0, 1, place))
          lines.push({
            type: 'path',
            key: `${name}-outline`,
            d: pathOf(outline),
            width: s.width,
            className: s.className,
          })
        }
        fills.push({
          type: 'path',
          key: look ? `${name}-fill` : name,
          d,
          width: sided || cut || look ? 0 : s.width,
          className: [
            hueOf(name) === undefined ? 'fill' : `fill area ${hueOf(name)}`,
            highlighted.has(name) ? 'highlight' : '',
            sided || look ? '' : 'outlined',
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
  /** Points of a line on the screen, the farthest from the middle of the figure first, and the way across it */
  const alongLine = (a: P, b: P) => {
    const N = 80
    const d = space.distance(a, b)
    const [p, q] = [place(a), place(b)]
    const len = Math.hypot(q.x - p.x, q.y - p.y)
    const reach = size.width + size.height
    const span = space.curvature === 1 ? Math.PI / d : 2.4 / d
    const spots = Array.from({ length: 2 * N + 1 }, (_, i) => {
      const t = i / N - 1
      if (!flat) return place(space.along(a, b, t * span))
      const s = (t * reach) / len
      return { x: p.x + s * (q.x - p.x), y: p.y + s * (q.y - p.y), visible: true }
    })
    return spots
      .slice(1)
      .flatMap((at, i) => {
        const before = spots[i]!
        const step = Math.hypot(at.x - before.x, at.y - before.y)
        const on = at.x > 0 && at.x < size.width && at.y > 0 && at.y < size.height
        if (!at.visible || !before.visible || !on || !(step > 0)) return []
        return [{ at, nx: -(at.y - before.y) / step, ny: (at.x - before.x) / step }]
      })
      .sort((m, n) => fromMiddle(n.at) - fromMiddle(m.at))
  }
  const fromMiddle = (p: Point) => Math.hypot(p.x - centroid.x, p.y - centroid.y)
  // Labels last, once every line is known: away from the middle of the figure, off the lines,
  // off each other and inside the screen
  const pieces = piecesOf(lines)
  const distance = distanceToLines(lines, [...pieces, ...piecesOf([...around])])
  const taken: { at: Point; half: number }[] = around.flatMap((s) =>
    s.type === 'label' ? [{ at: s, half: spineOf(s.text) / 2 }] : [],
  )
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
        c.y < size.height - LABEL_CLEAR &&
        !(
          buttons &&
          c.x + half + LABEL_CLEAR > buttons.left &&
          c.y - SIZES.label / 2 < buttons.bottom
        )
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
    // What is written on a part has its colour
    const part = state.parts?.[key.replace(/-label$/, '')]
    const className = part ? `label of-part-${part}` : 'label'
    labels.push({ type: 'label', key, x: f(x), y: f(y), text, className })
  }
  for (const p of points) {
    if (p.type !== 'point') continue
    const at = { x: p.cx, y: p.cy }
    const away = Math.hypot(at.x - centroid.x, at.y - centroid.y)
    const wanted = away < 1 ? -0.93 : Math.atan2(at.y - centroid.y, at.x - centroid.x)
    const written = texts[p.name]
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
    const text = texts[name]
    const a = text ? angleOf(name) : undefined
    if (!text || !a) continue
    const u = unit(a.vertex, a.from)
    const w = unit(a.vertex, a.to)
    const len = a.turned === undefined ? Math.hypot(u.x + w.x, u.y + w.y) : 0
    // A straight angle has no middle between its sides: straight up from one of them
    const m =
      a.turned !== undefined
        ? turnedBy(u, a.turned / 2)
        : len > 1e-3
          ? { x: (u.x + w.x) / len, y: (u.y + w.y) / len }
          : { x: u.y, y: -u.x }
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
    const text = texts[name]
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
    const text = texts[name]
    const v = figure.get(name)
    if (!text || v?.kind !== 'segment') continue
    const a = place(v.from)
    const b = place(v.to)
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    if (!a.visible || !b.visible || len < SHORTEST_WRITTEN) continue
    const [nx, ny] = [-(b.y - a.y) / len, (b.x - a.x) / len]
    const half = spineOf(text)
    // Beside its first part, when it goes on to infinity
    const part = v.length === Infinity ? 1.5 / FAR : 1
    const spots = [0.5, 0.4, 0.6, 0.3, 0.7]
      .map((s) => s * part)
      .map((t) =>
        flat
          ? { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) }
          : place(segmentAt(space, v)(t)),
      )
    const out = (spots[0]!.x - centroid.x) * nx + (spots[0]!.y - centroid.y) * ny < 0 ? -1 : 1
    const candidates = [out, -out].flatMap((side) =>
      spots.map((m) => beside(m, nx * side, ny * side, half, SIZES.labelOffset)),
    )
    write(`${name}-label`, text, candidates)
  }
  // Beside a line, which has no ends: as far as it can from the middle of the figure
  for (const name of state.visible) {
    const text = texts[name]
    const v = figure.get(name)
    if (!text || v?.kind !== 'line') continue
    const half = spineOf(text)
    write(
      `${name}-label`,
      text,
      alongLine(v.a, v.b).flatMap(({ at, nx, ny }) => [
        beside(at, nx, ny, half, SIZES.labelOffset),
        beside(at, -nx, -ny, half, SIZES.labelOffset),
      ]),
    )
  }
  // A name goes above its figure, in the middle of it, clear of its highest point
  for (const [name, text] of Object.entries(captions)) {
    const v = figure.get(name)
    if (!v) continue
    const at: P[] =
      v.kind === 'polygon'
        ? v.vertices
        : v.kind === 'angle'
          ? [v.vertex, v.from, v.to]
          : v.kind === 'segment'
            ? [v.from, v.to]
            : v.kind === 'point'
              ? [v.at]
              : v.kind === 'graph'
                ? [topOf(v)]
                : []
    const seen = at.map(place).filter((p) => p.visible)
    if (seen.length === 0) continue
    const xs = seen.map((p) => p.x)
    labels.push({
      type: 'label',
      key: `${name}-caption`,
      x: (Math.min(...xs) + Math.max(...xs)) / 2,
      y: Math.min(...seen.map((p) => p.y)) - SIZES.caption,
      text,
      className: 'caption',
    })
  }
  return [...behind, ...fills, ...halos, ...lines, ...marks, ...points, ...labels]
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
function within(a: { vertex: Point; from: Point; to: Point; turned?: number }, d: Point): boolean {
  const u = unit(a.vertex, a.from)
  const w = unit(a.vertex, a.to)
  if (a.turned !== undefined) {
    // To the left on paper, where y goes down on the screen
    const degrees = (Math.atan2(u.y * d.x - u.x * d.y, u.x * d.x + u.y * d.y) * 180) / Math.PI
    return (degrees + 360) % 360 <= a.turned
  }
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

/** A direction of the screen turned to the left, as it is seen */
function turnedBy(u: Point, degrees: number): Point {
  const [c, s] = [Math.cos(degrees * RADIANS), Math.sin(degrees * RADIANS)]
  return { x: u.x * c + u.y * s, y: u.y * c - u.x * s }
}

/** The first highest point of what is drawn of a wave */
function topOf<P>(v: { at: (degrees: number) => P; to: number }): P {
  const heights = Array.from({ length: Math.floor(v.to) + 1 }, (_, d) => (v.at(d) as Point).y)
  return v.at(heights.findIndex((h) => h > Math.max(...heights) - 1e-9))
}

/**
 * The arc of radius r at the vertex, from the side toward `from` to the side toward `to`: the short
 * way, or to the left by the degrees it has `turned`.
 */
function arc(vertex: Point, from: Point, to: Point, r: number, turned?: number): string {
  const u = unit(vertex, from)
  const w = unit(vertex, to)
  const sweep = turned === undefined && u.x * w.y - u.y * w.x > 0 ? 1 : 0
  const large = turned !== undefined && turned > 180 ? 1 : 0
  const s = { x: vertex.x + u.x * r, y: vertex.y + u.y * r }
  const e = { x: vertex.x + w.x * r, y: vertex.y + w.y * r }
  return `M${f(s.x)} ${f(s.y)}A${r} ${r} 0 ${large} ${sweep} ${f(e.x)} ${f(e.y)}`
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
function sector(vertex: Point, from: Point, to: Point, r: number, turned?: number): string {
  return `${arc(vertex, from, to, r, turned)}L${f(vertex.x)} ${f(vertex.y)}Z`
}

/** The direction from one screen point to another */
function unit(from: Point, to: Point): Point {
  const len = Math.hypot(to.x - from.x, to.y - from.y) || 1
  return { x: (to.x - from.x) / len, y: (to.y - from.y) / len }
}

/**
 * A polygon of the globe as a closed path on screen: its sides where they can be seen, and the
 * outline of the globe where it goes behind. `cut` when it does; undefined when nothing of it is
 * in front. Sides are sampled in ℝ³, turned as the globe is, and cut where they cross the plane
 * of the outline: the polygon is a small one, inside a hemisphere.
 */
export function clipped(
  vertices: readonly Vec3[],
  along: (a: Vec3, b: Vec3, t: number) => Vec3,
  turn: Mat3,
  view: View,
  size: Size,
): { d: string; cut: boolean } | undefined {
  const PER_SIDE = 48
  const pts: Vec3[] = []
  vertices.forEach((a, i) => {
    const b = vertices[(i + 1) % vertices.length]!
    for (let k = 0; k < PER_SIDE; k++) pts.push(apply(turn, along(a, b, k / PER_SIDE)))
  })
  const start = pts.findIndex((p) => p[0] >= 0)
  if (start < 0) return undefined
  const out: Point[] = []
  let cut = false
  let exit: Vec3 | undefined
  /** Along the outline, the short way, from where the polygon went behind to where it comes back */
  const rim = (a: Vec3, b: Vec3) => {
    const t0 = Math.atan2(a[2], a[1])
    let dt = Math.atan2(b[2], b[1]) - t0
    dt -= 2 * Math.PI * Math.round(dt / (2 * Math.PI))
    const n = Math.max(2, Math.ceil(Math.abs(dt) * 24))
    for (let k = 0; k <= n; k++)
      out.push({ x: Math.cos(t0 + (dt * k) / n), y: Math.sin(t0 + (dt * k) / n) })
  }
  for (let i = 0; i < pts.length; i++) {
    const a = pts[(start + i) % pts.length]!
    const b = pts[(start + i + 1) % pts.length]!
    if (a[0] >= 0) out.push({ x: a[1], y: a[2] })
    if (a[0] >= 0 !== b[0] >= 0) {
      cut = true
      const s = a[0] / (a[0] - b[0])
      const x: Vec3 = [0, a[1] + s * (b[1] - a[1]), a[2] + s * (b[2] - a[2])]
      if (a[0] >= 0) exit = x
      else if (exit) rim(exit, x)
    }
  }
  const d =
    out
      .map((c, i) => {
        const p = toScreen(view, size, c)
        return `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`
      })
      .join('') + 'Z'
  return { d, cut }
}

/** A ratio beside a side: two decimals, as the measures under the figure */
const ratio = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 2 })
const number = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 6 })
/** The same true minus as in the texts */
const written = (n: number) => number.format(n).replace('-', '−')
/** From an axis to the middle of its numbers, and how near the side of the screen they can go */
const NUMBER_BELOW = 14
const NUMBER_ASIDE = 9
const NUMBER_EDGE = 12
const AXIS_TICK = 3
const ARROW = 7

/**
 * The two axes of a plane, with an arrow where each goes on growing and their numbers, 0 left out
 * where they cross. When an axis is out of the screen, its numbers stay along the side.
 */
export function axes(view: View, size: Size, ticks: AxisTicks, degrees?: number): Shape[] {
  const o = toScreen(view, size, { x: 0, y: 0 })
  const out: Shape[] = []
  const line = (key: string, d: string) =>
    out.push({ type: 'path', key, d, width: 1.25, className: 'axis' })
  const text = (key: string, x: number, y: number, t: string, className: string) =>
    out.push({ type: 'label', key, x: f(x), y: f(y), text: t, className })
  const [left, right] = [degrees ? Math.max(0, o.x) : 0, size.width]
  const seenAcross = o.y >= 0 && o.y <= size.height && left < right
  const seenUp = o.x >= 0 && o.x <= size.width
  if (seenAcross) {
    line('axis-x', `M${f(left)} ${f(o.y)}L${f(right)} ${f(o.y)}`)
    line(
      'axis-x-arrow',
      `M${f(right - ARROW)} ${f(o.y - ARROW / 2)}L${f(right - 1)} ${f(o.y)}L${f(right - ARROW)} ${f(o.y + ARROW / 2)}`,
    )
  }
  if (seenUp) {
    line('axis-y', `M${f(o.x)} 0L${f(o.x)} ${f(size.height)}`)
    line(
      'axis-y-arrow',
      `M${f(o.x - ARROW / 2)} ${ARROW}L${f(o.x)} 1L${f(o.x + ARROW / 2)} ${ARROW}`,
    )
  }
  const inside = (n: number, end: number) => Math.min(end - NUMBER_EDGE, Math.max(NUMBER_EDGE, n))
  const below = inside(o.y + NUMBER_BELOW, size.height)
  const aside = Math.min(size.width - 4, Math.max(26, o.x - NUMBER_ASIDE))
  for (const { at, value } of ticks.across) {
    if (value === 0 || (degrees && value < 0)) continue
    if (seenAcross)
      line(`axis-x${value}`, `M${f(at)} ${f(o.y - AXIS_TICK)}L${f(at)} ${f(o.y + AXIS_TICK)}`)
    // Not under the arrow, nor under the numbers of the other axis when that is at the side
    if (at < size.width - 18 && (at > 40 || seenUp))
      text(`axis-x${value}-n`, at, below, `${written(value)}${degrees ? '°' : ''}`, 'axis-number')
  }
  for (const { at, value } of ticks.up) {
    if (value === 0) continue
    if (seenUp)
      line(`axis-y${value}`, `M${f(o.x - AXIS_TICK)} ${f(at)}L${f(o.x + AXIS_TICK)} ${f(at)}`)
    if (at > 16 && at < size.height - (seenAcross ? 8 : 24))
      text(`axis-y${value}-n`, aside, at, written(value), 'axis-number side')
  }
  if (seenAcross && !degrees) text('axis-x-name', right - 10, o.y - 14, 'x', 'axis-name')
  if (seenUp) text('axis-y-name', o.x + 14, 10, 'y', 'axis-name')
  return out
}

/** Every 30°: parallels from −60° to 60°, and the meridians */
const PARALLELS = [-60, -30, 0, 30, 60]
const MERIDIANS = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150, 180]
const RADIANS = Math.PI / 180

/**
 * What is drawn behind a figure in a model: the edge of the disk; on the sphere its meridians and
 * parallels every 30°, faint, so the globe reads as round, with those behind dashed; the
 * coastlines of the Earth when the scene asks for them; the frame of a flat map.
 */
export function backdrop(
  chart: Chart<any>, // eslint-disable-line @typescript-eslint/no-explicit-any
  view: View,
  size: Size,
  coast?: readonly (readonly Vec3[])[],
  paper = false,
): Shape[] {
  const kind = chart.kind
  if (kind === 'plane' || kind === 'solid') return []
  if (kind === 'disk' || kind === 'klein' || kind === 'half-plane' || kind === 'bowl')
    return hyperbolicBackdrop(chart as Chart<Vec3>, view, size, paper)
  if (kind === 'sheet') return sheetBackdrop(chart as Chart<Point>, view, size)
  const o = toScreen(view, size, { x: 0, y: 0 })
  const r = view.scale
  const out: Shape[] = []
  const place = placer(chart as Chart<Vec3>, view, size)
  const globe = kind === 'hemisphere'
  const add = (key: string, at: (t: number) => Vec3) => {
    const runs = traceAll(at, 0, 2 * Math.PI, place, globe)
    const seen = pathOf(runs.seen)
    if (seen) out.push({ type: 'path', key, d: seen, width: 1, className: 'graticule' })
    const hidden = pathOf(runs.hidden)
    if (hidden)
      out.push({
        type: 'path',
        key: `${key}-behind`,
        d: hidden,
        width: 1,
        className: 'graticule behind',
      })
  }
  for (const l of PARALLELS) {
    const [c, s] = [Math.cos(l * RADIANS), Math.sin(l * RADIANS)]
    add(`parallel${l}`, (t) => [c * Math.cos(t), c * Math.sin(t), s])
  }
  for (const m of MERIDIANS) {
    const [c, s] = [Math.cos(m * RADIANS), Math.sin(m * RADIANS)]
    // Half a great circle, from pole to pole: the whole circle would draw each meridian twice
    add(`meridian${m}`, (t) => {
      const u = t / 2 - Math.PI / 2
      return [Math.cos(u) * c, Math.cos(u) * s, Math.sin(u)]
    })
  }
  if (coast) out.push(...coastlines(chart as Chart<Vec3>, view, size, coast))
  if (kind === 'flat') {
    const [a, b] = [
      toScreen(view, size, { x: -Math.PI, y: Math.PI / 2 }),
      toScreen(view, size, { x: Math.PI, y: -Math.PI / 2 }),
    ]
    out.push({
      type: 'path',
      key: 'edge',
      d: `M${f(a.x)} ${f(a.y)}H${f(b.x)}V${f(b.y)}H${f(a.x)}Z`,
      width: 1.5,
      className: 'model-edge',
    })
  } else if (kind !== 'central')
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

/**
 * Behind a map of the hyperbolic plane: its edge, and when asked the same paper on every map,
 * circles about the centre at distances 1, 2 and 3 and six lines through it. The bowl always has
 * its own, closer, or it would not read as a surface; its rim is where it is cut.
 */
/** The squares of a sheet of paper, of side 1, and its edge */
function sheetBackdrop(chart: Chart<Point>, view: View, size: Size): Shape[] {
  const [w, h] = chart.sheet!.map((n) => n / 2) as [number, number]
  const place = placer(chart, view, size)
  const out: Shape[] = []
  const add = (key: string, a: Point, b: Point, edge: boolean) => {
    const at = (t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
    const runs = traceAll(at, 0, 1, place, true)
    const width = edge ? 1.5 : 1
    const className = edge ? 'model-edge' : 'graticule'
    // From above the whole rim at the top is in sight, over the opening of the tube
    const rim = key === 'edge-top'
    const seen = pathOf(rim ? [...runs.seen, ...runs.hidden] : runs.seen)
    const hidden = rim ? '' : pathOf(runs.hidden)
    if (seen) out.push({ type: 'path', key, d: seen, width, className })
    if (hidden)
      out.push({
        type: 'path',
        key: `${key}-behind`,
        d: hidden,
        width: 1,
        className: 'graticule behind',
      })
  }
  for (let x = Math.ceil(-w); x <= w; x++) add(`x${x}`, { x, y: -h }, { x, y: h }, false)
  for (let y = Math.ceil(-h); y <= h; y++) add(`y${y}`, { x: -w, y }, { x: w, y }, false)
  add('edge-bottom', { x: -w, y: -h }, { x: w, y: -h }, true)
  add('edge-top', { x: -w, y: h }, { x: w, y: h }, true)
  add('edge-left', { x: -w, y: -h }, { x: -w, y: h }, true)
  add('edge-right', { x: w, y: -h }, { x: w, y: h }, true)
  return out
}

function hyperbolicBackdrop(chart: Chart<Vec3>, view: View, size: Size, paper: boolean): Shape[] {
  const bowl = chart.kind === 'bowl'
  const cut = chart.reach ?? 2
  const place = placer(chart, view, size)
  const out: Shape[] = []
  const add = (key: string, at: (t: number) => Vec3, t0: number, t1: number) => {
    const runs = traceAll(at, t0, t1, place, bowl)
    for (const [d, behind] of [
      [pathOf(runs.seen), false],
      [pathOf(runs.hidden), true],
    ] as const)
      if (d)
        out.push({
          type: 'path',
          key: behind ? `${key}-behind` : key,
          d,
          width: 1,
          className: behind ? 'graticule behind' : 'graticule',
        })
  }
  if (bowl || paper) {
    const reach = bowl ? cut : DISK_REACH
    for (const r of bowl && cut <= 2 ? [0.5, 1, 1.5].filter((r) => r < cut) : [1, 2, 3])
      add(`ring${r}`, (t) => fromCentre(r, t), 0, 2 * Math.PI)
    for (let k = 0; k < 6; k++)
      add(`ray${k}`, (t) => fromCentre(t, (k * Math.PI) / 6), -reach, reach)
  }
  const edge = (key: string, d: string) =>
    out.push({ type: 'path', key, d, width: 1.5, className: 'model-edge' })
  const o = toScreen(view, size, { x: 0, y: 0 })
  if (bowl) {
    // A hair inside the rim, or rounding would call some of it past the cut
    edge('edge', pathOf(trace((t) => fromCentre(cut - 1e-9, t), 0, 2 * Math.PI, place)))
    const outline = bowlOutline(chart.turn ?? IDENTITY)
    // On the outline in front and behind meet: only what is past the rim is left out
    const drawn = (p: Vec3) => {
      const c = place(p)
      return { ...c, visible: !c.gone }
    }
    if (outline) edge('outline', pathOf(trace(outline, -2 * cut, 2 * cut, drawn)))
  } else if (chart.kind === 'half-plane') edge('edge', `M0 ${f(o.y)}H${f(size.width)}`)
  else
    out.push({
      type: 'circle',
      key: 'edge',
      cx: f(o.x),
      cy: f(o.y),
      r: f(view.scale),
      width: 1.5,
      className: 'model-edge',
    })
  return out
}

/** The coastlines, point by point: on the globe the hemisphere in front, on a map what it shows, never across its edge */
function coastlines(
  chart: Chart<Vec3>,
  view: View,
  size: Size,
  coast: readonly (readonly Vec3[])[],
): Shape[] {
  const turn = chart.kind === 'hemisphere' ? (chart.turn ?? IDENTITY) : undefined
  const o = toScreen(view, size, { x: 0, y: 0 })
  const k = view.scale
  const jump = Math.PI * k
  let d = ''
  for (const line of coast) {
    let last: Point | undefined
    for (const p of line) {
      let at: Point | undefined
      if (turn) {
        // The globe: the same arithmetic as its chart, written out, since it runs for every point
        const x = turn[0] * p[0] + turn[1] * p[1] + turn[2] * p[2]
        if (x >= 0)
          at = {
            x: o.x + (turn[3] * p[0] + turn[4] * p[1] + turn[5] * p[2]) * k,
            y: o.y - (turn[6] * p[0] + turn[7] * p[1] + turn[8] * p[2]) * k,
          }
      } else {
        const c = chart.toChart(p)
        if (c.visible) at = toScreen(view, size, c)
      }
      if (at && last && Math.abs(at.x - last.x) < jump) d += `L${f(at.x)} ${f(at.y)}`
      else if (at) d += `M${f(at.x)} ${f(at.y)}`
      last = at
    }
  }
  return d ? [{ type: 'path', key: 'coast', d, width: 1, className: 'coast' }] : []
}
