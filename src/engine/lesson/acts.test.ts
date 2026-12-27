import { describe, expect, it } from 'vitest'
import { nextAct, placeAmong, playedTo, REST, WAY } from './acts.ts'

describe('a step that unrolls', () => {
  it('is on an act, or on the way into the next', () => {
    expect(placeAmong(0, 3)).toEqual({ to: 0, t: 1 })
    expect(placeAmong(2, 3)).toEqual({ to: 2, t: 1 })
    expect(placeAmong(1.25, 3)).toEqual({ to: 2, t: 0.25 })
    expect(placeAmong(7, 3)).toEqual({ to: 3, t: 1 })
  })

  it('goes from act to act by hand, from the middle of a way too', () => {
    expect(nextAct(1, 1, 3)).toBe(2)
    expect(nextAct(1.4, 1, 3)).toBe(2)
    expect(nextAct(1.4, -1, 3)).toBe(1)
    expect(nextAct(1, -1, 3)).toBe(0)
    expect(nextAct(3, 1, 3)).toBe(3)
    expect(nextAct(0, -1, 3)).toBe(0)
  })

  it('plays forward without ever going back, resting on every act, to the end', () => {
    const seen: number[] = []
    for (let ms = 0; ms <= 4 * (REST + WAY); ms += 20) seen.push(playedTo(0, ms, 3))
    seen.forEach((p, i) => expect(p).toBeGreaterThanOrEqual(seen[i - 1] ?? 0))
    for (const act of [0, 1, 2]) expect(seen.filter((p) => p === act).length).toBeGreaterThan(40)
    expect(seen.at(-1)).toBe(3)
    // Resumed in the middle of a way, it starts from there
    expect(playedTo(1.5, 0, 3)).toBeCloseTo(1.5)
  })

  it('shows nothing between two acts to whoever prefers less motion', () => {
    for (let ms = 0; ms <= 4 * (REST + WAY); ms += 35)
      expect(Number.isInteger(playedTo(0, ms, 3, true))).toBe(true)
  })
})
