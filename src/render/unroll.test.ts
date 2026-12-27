import { describe, expect, it } from 'vitest'
import type { Shape } from './draw.ts'
import { between, firstPart, swept } from './unroll.ts'

const line = (key: string, d = 'M0 0L10 0'): Shape => ({
  type: 'path',
  key,
  d,
  width: 2,
  className: 'stroke ink',
})
const label = (key: string, x: number): Shape => ({
  type: 'label',
  key,
  x,
  y: 0,
  text: 'A',
  className: 'label',
})

describe('the drawing between two acts', () => {
  it('draws a line from its first end, by length', () => {
    expect(firstPart('M0 0L10 0', 0.3)).toBe('M0 0L3 0')
    expect(firstPart('M0 0L10 0L10 10', 0.75)).toBe('M0 0L10 0L10 5')
    // Two runs, as of a curve that goes behind the globe: nothing joins them
    expect(firstPart('M0 0L10 0M20 0L30 0', 0.75)).toBe('M0 0L10 0M20 0L25 0')
    expect(firstPart('M0 0L10 0', 1)).toBe('M0 0L10 0')
    expect(firstPart('M0 0A5 5 0 0 1 3 3', 0.5)).toBeUndefined()
  })

  it('sweeps a circle from the right, counterclockwise', () => {
    const c = { cx: 0, cy: 0, r: 10 }
    expect(swept(c, 0.25)).toBe('M10 0A10 10 0 0 0 0 -10')
    expect(swept(c, 0.75)).toMatch(/^M10 0A10 10 0 0 0 -10 -?0A10 10 0 0 0 -?0 10$/)
  })

  it('begins as the first state and ends as the second', () => {
    const from = [line('AB'), line('CD')]
    const to = [line('AB'), line('EF'), label('E-label', 5)]
    const seen = (t: number) =>
      between(from, to, t)
        .filter((s) => (s.opacity ?? 1) > 0)
        .map((s) => s.key)
    expect(seen(0).sort()).toEqual(['AB', 'CD'])
    expect(between(from, to, 1)).toEqual(to)
    expect(seen(0.65)).toEqual(['AB', 'EF'])
  })

  it('carries a text to its new place, and shows at once what moves', () => {
    const at = between([label('A-label', 0)], [label('A-label', 10)], 0.5)
    expect(at).toEqual([label('A-label', 5)])
    const moved = between([line('ABC')], [line('XYZ')], 0.01, new Set(['XYZ']), new Set(['ABC']))
    expect(moved).toEqual([line('XYZ')])
  })
})
