// From a computed figure and a step's visual state to the shapes on screen: lines, arcs,
// marks, points and labels, in screen pixels. Pure, so the tests can count ticks and arcs.
// Colours are not written here: every shape carries class names that styles.css maps to
// the palette's custom properties (src/palette/palette.ts).

import type { Point } from '../engine/plane.ts'
import type { Figure } from '../engine/lesson/scene.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { MARKS } from '../palette/palette.ts'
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

export function draw(figure: Figure<Point>, state: VisualState, view: View, size: Size): Shape[] {
  const screen = (p: Point) => toScreen(view, size, p)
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
    if (v?.kind === 'point') visiblePoints.push(screen(v.at))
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
        const p = screen(v.at)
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
        const a = screen(v.from)
        const b = screen(v.to)
        stroke(`M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}`)
        const cls = classOf.get(name)
        if (cls !== undefined) marks.push(...ticks(name, a, b, state.classes[cls]!.mark.count))
        break
      }
      case 'circle': {
        const c = screen(v.center)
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
        const vertex = screen(v.vertex)
        for (let i = 0; i < count; i++)
          stroke(
            arc(vertex, screen(v.from), screen(v.to), SIZES.arc + i * SIZES.arcGap),
            `${name}-arc${i + 1}`,
          )
        break
      }
      case 'polygon': {
        const d =
          v.vertices
            .map(screen)
            .map((p, i) => `${i ? 'L' : 'M'}${f(p.x)} ${f(p.y)}`)
            .join('') + 'Z'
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

/** One, two or three short strokes across the middle of a segment, in its class's colour. */
function ticks(name: string, a: Point, b: Point, count: number): Shape[] {
  const len = Math.hypot(b.x - a.x, b.y - a.y)
  if (len < 1) return []
  const ux = (b.x - a.x) / len
  const uy = (b.y - a.y) / len
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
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
