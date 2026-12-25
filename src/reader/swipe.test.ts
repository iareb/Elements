import { describe, expect, it } from 'vitest'
import { sideways, wayOf } from './swipe.ts'

describe('a finger on the text', () => {
  it('goes sideways or not only once it has moved enough to tell', () => {
    expect(sideways(2, 1)).toBeUndefined()
    expect(sideways(-9, 4)).toBe(true)
    expect(sideways(4, -9)).toBe(false)
  })

  it('turns the page with a long and level swipe, to the left for the next section', () => {
    expect(wayOf(-120, 20)).toBe('next')
    expect(wayOf(120, -20)).toBe('previous')
    expect(wayOf(-40, 0)).toBeUndefined()
    expect(wayOf(-120, 80)).toBeUndefined()
  })
})
