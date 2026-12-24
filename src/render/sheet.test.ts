import { describe, expect, it } from 'vitest'
import { point } from '../engine/plane.ts'
import { sheetBounds, sheetChart } from './chart.ts'
import { backdrop } from './draw.ts'

const SHEET = [8, 5] as const
const TILT = (24 * Math.PI) / 180
/** Where a point of the sheet is in space, read back from the drawing of the same height: x, and how far behind */
const placed = (part: number, x: number, y: number) => {
  const chart = sheetChart(SHEET, part)
  const c = chart.toChart(point(x, y))
  return [c.x, y, (c.y - y * Math.cos(TILT)) / Math.sin(TILT)] as const
}

describe('a sheet that rolls', () => {
  it('changes no length on it: short steps are as long in space as on paper', () => {
    for (const part of [0, 0.3, 0.7, 1])
      for (const [x, y] of [
        [0, 0],
        [1.5, 1],
        [-3, -2],
      ] as const)
        for (const [dx, dy] of [
          [1e-4, 0],
          [0, 1e-4],
          [1e-4, 2e-4],
        ] as const) {
          const [p, q] = [placed(part, x, y), placed(part, x + dx, y + dy)]
          const step = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])
          expect(step / Math.hypot(dx, dy)).toBeCloseTo(1, 5)
        }
  })

  it('is flat at 0, and at 1 a tube whose edges touch', () => {
    expect(placed(0, 3, 1)[2]).toBeCloseTo(0, 9)
    const [a, b] = [placed(1, -4, 1), placed(1, 4, 1)]
    a.forEach((n, i) => expect(n).toBeCloseTo(b[i]!, 9))
  })

  it('hides its far side only once it curves round', () => {
    const seen = (part: number, x: number) => sheetChart(SHEET, part).toChart(point(x, 0)).visible
    expect(seen(0.4, 4)).toBe(true)
    expect(seen(1, 1.9)).toBe(true)
    expect(seen(1, 2.1)).toBe(false)
  })

  it('takes a place of the drawing back to the point under it, inside the sheet', () => {
    for (const part of [0, 0.5, 1]) {
      const chart = sheetChart(SHEET, part)
      const p = chart.fromChart(chart.toChart(point(1.2, -0.7)))
      expect(p.x).toBeCloseTo(1.2, 9)
      expect(p.y).toBeCloseTo(-0.7, 9)
      const far = chart.fromChart({ x: 90, y: 90 })
      expect(Math.abs(far.x)).toBeLessThanOrEqual(4)
      expect(Math.abs(far.y)).toBeLessThanOrEqual(2.5)
    }
  })

  it('stays inside the same box all the way, with its squares and its edge', () => {
    const b = sheetBounds(SHEET)
    for (const part of [0, 0.25, 0.5, 0.75, 1]) {
      const chart = sheetChart(SHEET, part)
      for (let x = -4; x <= 4; x += 0.5)
        for (const y of [-2.5, 2.5]) {
          const c = chart.toChart(point(x, y))
          expect(c.x).toBeGreaterThanOrEqual(b.minX - 1e-9)
          expect(c.x).toBeLessThanOrEqual(b.maxX + 1e-9)
          expect(c.y).toBeGreaterThanOrEqual(b.minY - 1e-9)
          expect(c.y).toBeLessThanOrEqual(b.maxY + 1e-9)
        }
      const keys = backdrop(
        chart,
        { center: { x: 0, y: 0 }, scale: 50 },
        { width: 600, height: 500 },
      ).map((s) => s.key)
      expect(keys).toContain('edge-top')
      expect(keys.some((k) => k.endsWith('-behind'))).toBe(part > 0.5)
    }
  })
})
