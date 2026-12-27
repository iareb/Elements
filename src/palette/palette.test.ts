import { describe, expect, it } from 'vitest'
import {
  contrast,
  distance,
  fromHex,
  luminance,
  oklab,
  simulate,
  toHex,
  VISIONS,
  type Rgb,
} from './colour.ts'
import { AREA_TINT, cssVariables, PALETTE, textColour, type Theme } from './palette.ts'

const THEMES: Theme[] = ['light', 'dark']
const WHITE = fromHex('#ffffff')
const BLACK = fromHex('#000000')

describe('colour science', () => {
  it('follows WCAG: white on black is 21:1, a colour on itself 1:1', () => {
    expect(contrast(WHITE, BLACK)).toBeCloseTo(21, 10)
    expect(contrast(fromHex('#0072b2'), fromHex('#0072b2'))).toBe(1)
    expect(luminance(WHITE)).toBeCloseTo(1, 12)
  })

  it('puts white at L = 1, a = b = 0 in Oklab', () => {
    const [l, a, b] = oklab(WHITE)
    expect(l).toBeCloseTo(1, 7)
    expect(Math.abs(a)).toBeLessThan(1e-6)
    expect(Math.abs(b)).toBeLessThan(1e-6)
  })

  it('keeps white white and black black in every simulated vision', () => {
    for (const v of VISIONS) {
      expect(toHex(simulate(WHITE, v))).toBe('#ffffff')
      expect(toHex(simulate(BLACK, v))).toBe('#000000')
    }
  })

  it('simulates tritanopia as a projection: simulating twice changes almost nothing', () => {
    // Not exactly nothing: a simulated colour slightly outside sRGB is clipped back in
    for (const hex of ['#d55e00', '#0072b2', '#00986f', '#f0e442', '#cc79a7', '#56b4e9']) {
      const once = simulate(fromHex(hex), 'tritanopia')
      expect(distance(simulate(once, 'tritanopia'), once)).toBeLessThan(1)
    }
  })

  it('makes red and green alike for protanopes and deuteranopes, not for tritanopes', () => {
    const [red, green] = [fromHex('#ff0000'), fromHex('#00a000')]
    const normal = distance(red, green)
    for (const v of ['protanopia', 'deuteranopia'] as const)
      expect(distance(simulate(red, v), simulate(green, v))).toBeLessThan(normal / 2)
    expect(distance(simulate(red, 'tritanopia'), simulate(green, 'tritanopia'))).toBeGreaterThan(
      normal / 2,
    )
  })
})

describe.each(THEMES)('the %s palette', (theme) => {
  const p = PALETTE[theme]
  const figure = [p.ink, p.auxiliary, ...p.classes, ...p.parts]

  const grounds = [p.background, p.raised, p.surface]

  it('draws every line at 3:1 or more on every ground (WCAG 1.4.11)', () => {
    for (const hex of figure)
      for (const ground of grounds)
        expect(contrast(fromHex(hex), fromHex(ground))).toBeGreaterThanOrEqual(3)
  })

  it('draws the pattern of an area at 3:1 or more on its own tint', () => {
    for (const hex of p.classes) {
      const [c, ground] = [fromHex(hex), fromHex(p.raised)]
      const tinted = ground.map((g, i) => g + AREA_TINT * (c[i]! - g)) as unknown as Rgb
      expect(contrast(c, tinted)).toBeGreaterThanOrEqual(3)
    }
  })

  it('writes text at 4.5:1 or more on every ground (WCAG 1.4.3)', () => {
    for (const hex of [
      p.ink,
      p.muted,
      p.link,
      ...([0, 1, 2] as const).flatMap((c) => [textColour(p, c), textColour(p, c, 'parts')]),
    ])
      for (const ground of grounds)
        expect(contrast(fromHex(hex), fromHex(ground))).toBeGreaterThanOrEqual(4.5)
  })

  it('keeps the three classes apart in every vision but achromatopsia, where marks do it', () => {
    // 7.5: the smallest distance measured by the spike, close to the smallest pair of the
    // Okabe–Ito set itself (7.6 for deuteranopes)
    for (const v of VISIONS.filter((x) => x !== 'achromatopsia')) {
      const c = p.classes.map((h) => simulate(fromHex(h), v))
      for (let i = 0; i < 3; i++)
        for (let j = i + 1; j < 3; j++) expect(distance(c[i]!, c[j]!)).toBeGreaterThanOrEqual(7.4)
    }
  })
})

describe.each(THEMES)('the colours of the parts, in the %s palette', (theme) => {
  const p = PALETTE[theme]
  it('are as far from one another as the classes are, in every vision but achromatopsia', () => {
    for (const v of VISIONS.filter((x) => x !== 'achromatopsia')) {
      const c = p.parts.map((h) => simulate(fromHex(h), v))
      for (let i = 0; i < 3; i++)
        for (let j = i + 1; j < 3; j++) expect(distance(c[i]!, c[j]!)).toBeGreaterThanOrEqual(7.4)
    }
  })

  it('are not taken for a class by who sees every colour; for the others, a class has marks', () => {
    for (const part of p.parts)
      for (const cls of p.classes)
        expect(distance(fromHex(part), fromHex(cls))).toBeGreaterThanOrEqual(12)
  })
})

describe('CSS', () => {
  it('writes every colour of both themes as a custom property', () => {
    const css = cssVariables()
    for (const t of THEMES)
      for (const hex of [...PALETTE[t].classes, PALETTE[t].ink]) expect(css).toContain(hex)
    expect(css).toContain('--equal-3:')
    expect(css).toContain('@media (prefers-color-scheme: dark)')
  })

  it('lets the reader pick a theme against the system', () => {
    const css = cssVariables()
    const dark = `--ink: ${PALETTE.dark.ink}`
    // A dark system leaves the light theme alone when it was picked
    expect(css).toContain(":root:not([data-theme='light'])")
    // A light system shows the dark theme when it was picked
    expect(css.split(":root[data-theme='dark']")[1]).toContain(dark)
  })
})
