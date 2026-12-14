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

/** The smallest box holding every listed object of the figure, whole circles included. */
export function boundsOf(figure: Figure<Point>, names?: readonly string[]): Bounds | undefined {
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
  for (const name of names ?? figure.keys()) {
    const v = figure.get(name)
    if (!v) continue
    switch (v.kind) {
      case 'point':
        add(v.at.x, v.at.y)
        break
      case 'segment':
        add(v.from.x, v.from.y)
        add(v.to.x, v.to.y)
        break
      case 'circle':
        add(v.center.x - v.radius, v.center.y - v.radius)
        add(v.center.x + v.radius, v.center.y + v.radius)
        break
      case 'angle':
        add(v.vertex.x, v.vertex.y)
        break
      case 'polygon':
        for (const p of v.vertices) add(p.x, p.y)
        break
    }
  }
  return b
}

/** The view that shows the whole box, as large as the screen allows, centred. */
export function fit(bounds: Bounds | undefined, size: Size, margin = FIT_MARGIN): View {
  if (!bounds) return { center: { x: 0, y: 0 }, scale: 100 }
  const w = Math.max(bounds.maxX - bounds.minX, 1e-9)
  const h = Math.max(bounds.maxY - bounds.minY, 1e-9)
  const room = (n: number) => Math.max(n - 2 * margin, 1)
  const scale = clampScale(Math.min(room(size.width) / w, room(size.height) / h))
  return {
    center: { x: (bounds.minX + bounds.maxX) / 2, y: (bounds.minY + bounds.maxY) / 2 },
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

/** The gap between grid lines, in scene units: 1, 2 or 5 times a power of ten, at least `minPixels` apart. */
export function gridStep(scale: number, minPixels = 28): number {
  const raw = minPixels / scale
  const power = 10 ** Math.floor(Math.log10(raw))
  for (const m of [1, 2, 5, 10]) if (m * power >= raw) return m * power
  return 10 * power
}

/** Screen positions of the vertical (xs) and horizontal (ys) grid lines covering the whole screen. */
export function gridLines(view: View, size: Size): { xs: number[]; ys: number[]; step: number } {
  const step = gridStep(view.scale)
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
