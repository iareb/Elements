import { describe, expect, it } from 'vitest'
import { seededRandom } from '../engine/random.ts'
import { sphere } from '../engine/space/curved.ts'
import { apply, IDENTITY, type Vec3 } from '../engine/space/vec3.ts'
import { centralChart, facingTurn, flatChart, globeChart, hemisphereChart } from './chart.ts'
import { backdrop, clipped } from './draw.ts'
import { dragged, keyed, transpose, turning } from './turn.ts'

const random = seededRandom(7)
const close = (a: Vec3, b: Vec3) => sphere.distance(a, b)

describe('the globe that turns', () => {
  it('brings the place it faces to the middle, north up', () => {
    const turn = facingTurn(41.9, 12.5)
    const rome = sphere.fromScene([41.9, 12.5])
    expect(close(apply(turn, rome), [1, 0, 0])).toBeLessThan(1e-12)
    const north = apply(turn, [0, 0, 1])
    expect(north[1]).toBeCloseTo(0, 12)
    expect(north[2]).toBeGreaterThan(0)
  })

  it('takes a point back from where it is drawn, however it is turned', () => {
    for (let i = 0; i < 200; i++) {
      const chart = globeChart(facingTurn(180 * random() - 90, 360 * random() - 180))
      const p = sphere.random(random)
      const c = chart.toChart(p)
      if (!c.visible || Math.hypot(c.x, c.y) > 0.99) continue
      expect(close(chart.fromChart(c), p)).toBeLessThan(1e-9)
    }
  })

  it('keeps under the finger what was under it', () => {
    const from = hemisphereChart.fromChart({ x: 0.2, y: -0.1 })
    const to = hemisphereChart.fromChart({ x: -0.3, y: 0.25 })
    const turn = facingTurn(20, 30)
    // The point of the sphere drawn under the finger
    const held = apply(transpose(turn), from)
    const after = globeChart(dragged(turn, from, to)).toChart(held)
    expect(after.x).toBeCloseTo(-0.3, 9)
    expect(after.y).toBeCloseTo(0.25, 9)
  })

  it('turns left with the left arrow, up with the up arrow', () => {
    const left = globeChart(keyed(IDENTITY, -1, 0, 10)).toChart([1, 0, 0])
    expect(left.x).toBeLessThan(0)
    const up = globeChart(keyed(IDENTITY, 0, -1, 10)).toChart([1, 0, 0])
    expect(up.y).toBeGreaterThan(0)
  })

  it('turns to what a step shows by the shortest way, and arrives there', () => {
    const [a, b] = [facingTurn(0, 0), facingTurn(60, 100)]
    const way = turning(a, b)
    expect(way(1)).toEqual(b)
    const mid = apply(way(0.5), sphere.fromScene([60, 100]))
    const end = apply(way(1), sphere.fromScene([60, 100]))
    expect(close(end, [1, 0, 0])).toBeLessThan(1e-9)
    expect(close(mid, [1, 0, 0])).toBeGreaterThan(0.1)
  })

  it('fills a polygon partly behind up to the outline', () => {
    const vs = (
      [
        [0, 60],
        [40, 120],
        [-30, 110],
      ] as [number, number][]
    ).map((p) => sphere.fromScene(p))
    const view = { center: { x: 0, y: 0 }, scale: 100 }
    const size = { width: 300, height: 300 }
    const half = clipped(vs, sphere.along, IDENTITY, view, size)
    expect(half?.cut).toBe(true)
    expect(clipped(vs, sphere.along, facingTurn(0, 100), view, size)?.cut).toBe(false)
    expect(clipped(vs, sphere.along, facingTurn(0, -90), view, size)).toBeUndefined()
  })
})

describe('maps of the sphere', () => {
  it('flat: longitude and latitude as they are, never across the edge', () => {
    const chart = flatChart(75)
    const tokyo = sphere.fromScene([35.69, 139.69])
    const c = chart.toChart(tokyo)
    expect(c.x).toBeCloseTo(((139.69 - 75) * Math.PI) / 180, 9)
    expect(c.y).toBeCloseTo((35.69 * Math.PI) / 180, 9)
    expect(close(chart.fromChart(c), tokyo)).toBeLessThan(1e-9)
    expect(chart.toChart(sphere.fromScene([0, -105])).visible).toBe(false)
  })

  it('central: every great circle is a straight line', () => {
    const chart = centralChart(facingTurn(60, 70))
    for (let i = 0; i < 50; i++) {
      const [a, b] = [sphere.random(random), sphere.random(random)]
      const pts = [0, 0.3, 0.6, 1].map((t) => chart.toChart(sphere.along(a, b, t)))
      if (pts.some((p) => !p.visible)) continue
      const [p, q] = [pts[0]!, pts[3]!]
      for (const r of pts.slice(1, 3)) {
        const cross = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x)
        expect(Math.abs(cross) / Math.hypot(q.x - p.x, q.y - p.y)).toBeLessThan(1e-9)
      }
    }
  })

  it('draw the coastlines when asked, and frame a flat map', () => {
    const view = { center: { x: 0, y: 0 }, scale: 50 }
    const size = { width: 400, height: 200 }
    const coast = [
      [sphere.fromScene([10, 0]), sphere.fromScene([12, 3]), sphere.fromScene([14, 1])],
    ]
    const flat = backdrop(flatChart(), view, size, coast)
    expect(flat.some((s) => s.key === 'coast')).toBe(true)
    expect(flat.at(-1)).toMatchObject({ key: 'edge', type: 'path' })
    expect(
      backdrop(globeChart(facingTurn(0, 180)), view, size, coast).some((s) => s.key === 'coast'),
    ).toBe(false)
  })
})
