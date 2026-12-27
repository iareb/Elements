// The view of a figure: which part of its drawing is on screen, and how large. Pure
// arithmetic, no React and no DOM, so it can be tested. The figure is drawn in screen pixels
// (drawing coordinates go through toScreen), so line widths, marks and labels keep their size
// at every zoom, as the palette spike asked (docs/spikes/palette.md). Drawing coordinates are
// the plane's own, or the unit disk of the Poincaré disk and of the hemisphere (chart.ts);
// "scene" below means them.

import type { Point } from '../engine/plane.ts'
import type { Figure } from '../engine/lesson/scene.ts'

export interface View {
  /** The scene point at the centre of the screen */
  center: Point
  /** Screen pixels per scene unit */
  scale: number
}

export interface Size {
  width: number
  height: number
}

export interface Bounds {
  minX: number
  minY: number
  maxX: number
  maxY: number
}

/** Pixels left free around a fitted figure, for labels and marks */
export const FIT_MARGIN = 48
/** At the top, below the buttons of the view (8 + 44 px): a point there, with its 22 px target, stays clear of them */
export const FIT_TOP = 74
/** At the sides of a figure with something written beside its lines: room for about ten characters */
export const FIT_SIDE_LABELS = 100
export const MIN_SCALE = 2
export const MAX_SCALE = 5000
/** Each press of − or + */
export const ZOOM_STEP = 1.25

/** Scene y points up, screen y points down. */
export function toScreen(view: View, size: Size, p: Point): Point {
  return {
    x: size.width / 2 + (p.x - view.center.x) * view.scale,
    y: size.height / 2 - (p.y - view.center.y) * view.scale,
  }
}

export function toScene(view: View, size: Size, p: Point): Point {
  return {
    x: view.center.x + (p.x - size.width / 2) / view.scale,
    y: view.center.y - (p.y - size.height / 2) / view.scale,
  }
}

/** A point where two lines meet is left out of the fit when it would make the box larger than this many times */
const FAR = 2.5

/**
 * The smallest box holding every listed object of the figure, whole circles included, and of a
 * line its two points. `roaming` points, where two lines meet, can be as far as you like: each
 * is included only while it is near the rest, and what is drawn as far as it follows.
 */
export function boundsOf(
  figure: Figure<Point>,
  names?: readonly string[],
  roaming: ReadonlySet<string> = new Set(),
): Bounds | undefined {
  let b: Bounds | undefined
  const add = (x: number, y: number) => {
    b = b
      ? {
          minX: Math.min(b.minX, x),
          minY: Math.min(b.minY, y),
          maxX: Math.max(b.maxX, x),
          maxY: Math.max(b.maxY, y),
        }
      : { minX: x, minY: y, maxX: x, maxY: y }
  }
  const listed = [...(names ?? figure.keys())]
  const meetings = [...roaming].flatMap((name) => {
    const v = figure.get(name)
    return v?.kind === 'point' ? [{ name, at: v.at }] : []
  })
  const reached = new Set(listed.filter((n) => roaming.has(n)))
  /** The end of a line: where two lines meet, it waits for the rest */
  const end = (p: Point) => {
    const meeting = meetings.find((m) => m.at.x === p.x && m.at.y === p.y)
    if (meeting) reached.add(meeting.name)
    else add(p.x, p.y)
  }
  for (const name of listed) {
    const v = figure.get(name)
    if (!v || roaming.has(name)) continue
    switch (v.kind) {
      case 'point':
        add(v.at.x, v.at.y)
        break
      case 'segment':
        end(v.from)
        end(v.to)
        break
      case 'line':
        end(v.a)
        end(v.b)
        break
      case 'circle':
        add(v.center.x - v.radius, v.center.y - v.radius)
        add(v.center.x + v.radius, v.center.y + v.radius)
        break
      case 'angle':
        add(v.vertex.x, v.vertex.y)
        break
      case 'polygon':
        for (const p of v.vertices) end(p)
        break
      case 'graph':
        for (const p of v.frame) add(p.x, p.y)
        break
      case 'row':
        for (const p of v.triangles.flat()) add(p.x, p.y)
        break
      case 'road':
        for (const p of v.stops) add(p.x, p.y)
        break
    }
  }
  const extent = (x: Bounds) => Math.max(x.maxX - x.minX, x.maxY - x.minY)
  for (const name of reached) {
    const v = figure.get(name)
    if (v?.kind !== 'point') continue
    const before: Bounds | undefined = b
    add(v.at.x, v.at.y)
    if (before && extent(b!) > FAR * extent(before)) b = before
  }
  return b
}

/** A box that holds at least the places given */
export function including(b: Bounds | undefined, ...places: Point[]): Bounds | undefined {
  const [xs, ys] = [places.map((p) => p.x), places.map((p) => p.y)]
  if (b) {
    xs.push(b.minX, b.maxX)
    ys.push(b.minY, b.maxY)
  }
  return xs.length
    ? {
        minX: Math.min(...xs),
        minY: Math.min(...ys),
        maxX: Math.max(...xs),
        maxY: Math.max(...ys),
      }
    : b
}

/**
 * The view that shows the whole box, as large as the screen allows, centred between the margins.
 * With something down the right side, `right` wide, the figure moves left only as much as it must.
 */
export function fit(
  bounds: Bounds | undefined,
  size: Size,
  top = FIT_MARGIN,
  side = FIT_MARGIN,
  bottom = FIT_MARGIN,
  right = side,
): View {
  if (!bounds) return { center: { x: 0, y: 0 }, scale: 100 }
  const w = Math.max(bounds.maxX - bounds.minX, 1e-9)
  const h = Math.max(bounds.maxY - bounds.minY, 1e-9)
  const room = (n: number, margins: number) => Math.max(n - margins, 1)
  const scale = clampScale(
    Math.min(room(size.width, side + right) / w, room(size.height, top + bottom) / h),
  )
  // With more room left at the top, the figure's middle goes that much lower than the screen's
  const lower = (top - bottom) / 2
  const aside = Math.max(0, right - (size.width - w * scale) / 2)
  return {
    center: {
      x: (bounds.minX + bounds.maxX) / 2 + aside / scale,
      y: (bounds.minY + bounds.maxY) / 2 + lower / scale,
    },
    scale,
  }
}

function clampScale(scale: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale))
}

/** Zooms by a factor, keeping the scene point under `at` (a screen point) where it is. */
export function zoom(view: View, size: Size, factor: number, at?: Point): View {
  const anchor = at ?? { x: size.width / 2, y: size.height / 2 }
  const fixed = toScene(view, size, anchor)
  const scale = clampScale(view.scale * factor)
  // The new centre puts `fixed` back under `anchor`
  return {
    scale,
    center: {
      x: fixed.x - (anchor.x - size.width / 2) / scale,
      y: fixed.y + (anchor.y - size.height / 2) / scale,
    },
  }
}

/** Moves the view by a drag of (dx, dy) screen pixels: the plane follows the pointer. */
export function pan(view: View, dx: number, dy: number): View {
  return {
    ...view,
    center: { x: view.center.x - dx / view.scale, y: view.center.y + dy / view.scale },
  }
}

/**
 * The view after two fingers went from one pair of places to another: what was between them stays
 * between them. Told from where they began, so nothing adds up along the way.
 */
export function pinch(
  view: View,
  size: Size,
  from: readonly [Point, Point],
  to: readonly [Point, Point],
): View {
  const apart = ([a, b]: readonly [Point, Point]) => Math.max(Math.hypot(a.x - b.x, a.y - b.y), 1)
  const middle = ([a, b]: readonly [Point, Point]) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
  const [start, end] = [middle(from), middle(to)]
  return pan(zoom(view, size, apart(to) / apart(from), start), end.x - start.x, end.y - start.y)
}

/** The nearest of some places, no farther than `within`; of two at the same place, the last */
export function nearest<T extends Point>(
  places: readonly T[],
  at: Point,
  within: number,
): T | undefined {
  let found: T | undefined
  let least = within
  for (const p of places) {
    const d = Math.hypot(p.x - at.x, p.y - at.y)
    if (d <= least) [found, least] = [p, d]
  }
  return found
}

/** The gap between grid lines, in scene units: 1, 2 or 5 times a power of ten, at least `minPixels` apart. */
export function gridStep(scale: number, minPixels = 28): number {
  const raw = minPixels / scale
  const power = 10 ** Math.floor(Math.log10(raw))
  for (const m of [1, 2, 5, 10]) if (m * power >= raw) return m * power
  return 10 * power
}

/** Closer than this, in pixels, the lines of a fixed grid would fill the screen */
const CLOSEST_GRID = 8

/**
 * Screen positions of the vertical (xs) and horizontal (ys) grid lines covering the whole screen.
 * The step follows the zoom unless one is given, kept while its lines are far enough apart.
 */
export function gridLines(
  view: View,
  size: Size,
  fixed?: number,
): { xs: number[]; ys: number[]; step: number } {
  const step = fixed && fixed * view.scale >= CLOSEST_GRID ? fixed : gridStep(view.scale)
  const topLeft = toScene(view, size, { x: 0, y: 0 })
  const bottomRight = toScene(view, size, { x: size.width, y: size.height })
  const xs: number[] = []
  const ys: number[] = []
  for (let x = Math.ceil(topLeft.x / step) * step; x <= bottomRight.x; x += step)
    xs.push(toScreen(view, size, { x, y: 0 }).x)
  for (let y = Math.ceil(bottomRight.y / step) * step; y <= topLeft.y; y += step)
    ys.push(toScreen(view, size, { x: 0, y }).y)
  return { xs, ys, step }
}

/** The gap between the numbers of an axis, in pixels at least */
const NUMBERS_APART = 46
/** The gaps an axis in degrees can have */
const DEGREE_STEPS = [15, 30, 45, 90, 180, 360, 720, 1440, 3600]

export interface AxisTicks {
  /** Where each number of the axis across is on the screen, and of the one that goes up */
  across: { at: number; value: number }[]
  up: { at: number; value: number }[]
}

/** The numbers of the two axes; `degrees` for each unit across, when that axis is in degrees */
export function axisTicks(view: View, size: Size, degrees?: number, unit = false): AxisTicks {
  // With squares of side 1 no number is a part of one
  const step = Math.max(gridStep(view.scale, NUMBERS_APART), unit ? 1 : 0)
  const topLeft = toScene(view, size, { x: 0, y: 0 })
  const bottomRight = toScene(view, size, { x: size.width, y: size.height })
  const each = degrees ?? 1
  const gap = degrees
    ? (DEGREE_STEPS.find((d) => (d / each) * view.scale >= NUMBERS_APART) ?? 7200)
    : step
  const along = (from: number, to: number, by: number, at: (value: number) => number) => {
    const first = Math.ceil(from / by)
    return Array.from({ length: Math.max(0, Math.floor(to / by) - first + 1) }, (_, i) => {
      // Rounded: 3 × 0.1 is not 0.3 for a computer, nor is −0 a number to write
      const value = Number(((first + i) * by).toFixed(9)) + 0
      return { at: at(value), value }
    })
  }
  return {
    across: along(
      topLeft.x * each,
      bottomRight.x * each,
      gap,
      (v) => toScreen(view, size, { x: v / each, y: 0 }).x,
    ),
    up: along(bottomRight.y, topLeft.y, step, (v) => toScreen(view, size, { x: 0, y: v }).y),
  }
}
