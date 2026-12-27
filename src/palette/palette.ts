// The palette: the only place where colours are written. CSS reads it through custom
// properties (cssVariables), SVG through those properties or directly, 3D (three.js)
// directly from the hex strings. Measured by the palette spike: docs/spikes/palette.md.
//
// The three colours of the equality classes come from the Okabe–Ito palette (M. Okabe,
// K. Ito, "Color Universal Design", 2002–2008, https://jfly.uni-koeln.de/color/; values as
// in R's grDevices::palette.colors). In the light theme bluish green is darkened slightly,
// mixed with 8% black, to reach a contrast of 3.5:1; in the dark theme blue is lightened
// with 1% white for the same reason.

export type Theme = 'light' | 'dark'

export interface Palette {
  /** Page background: paper, or ink-blue night */
  background: string
  /** Sheets lying on the page: figures, cards */
  raised: string
  /** Wells in the page: fields, quiet buttons; the sphere's surface, under the figure */
  surface: string
  /** Text, points, and figure lines not in any class */
  ink: string
  /** Secondary text */
  muted: string
  /** Borders that only separate: nothing is told by them alone */
  line: string
  /** Construction lines: drawn dashed */
  auxiliary: string
  link: string
  /** Equality classes, in the order a step declares them: vermillion, blue, bluish green */
  classes: readonly [string, string, string]
  /** What a text speaks of, told apart and not equal: violet, gold, rose. Never with ticks */
  parts: readonly [string, string, string]
}

export const PALETTE: Record<Theme, Palette> = {
  light: {
    background: '#faf6ec',
    raised: '#fffdf8',
    surface: '#f3eddf',
    ink: '#221f1a',
    muted: '#645d52',
    line: '#dfd6c2',
    auxiliary: '#756d60',
    link: '#00639c',
    classes: ['#d55e00', '#0072b2', '#00986f'],
    parts: ['#7b2cbf', '#8a6500', '#b0136b'],
  },
  dark: {
    background: '#15171d',
    raised: '#1b1e26',
    surface: '#20242d',
    ink: '#ece8dd',
    muted: '#aba79c',
    line: '#383d4a',
    auxiliary: '#8f8d86',
    link: '#6fbdf0',
    classes: ['#d55e00', '#1975b3', '#009e73'],
    parts: ['#9d5cff', '#c2a315', '#ff8ac4'],
  },
}

/**
 * Colour never carries a meaning alone (WCAG 2.2, 1.4.1): a class is also told by the
 * number of its marks, ticks on segments and arcs on angles, 1 to 3 in the order of the
 * classes, and on areas by a pattern: oblique lines, dots, waves. Highlighting uses no colour of its own: the line is drawn wider, on a halo of
 * the background colour, so it works the same with any class.
 */
export const MARKS = {
  segment: 'tick',
  angle: 'arc',
  area: 'pattern',
  /** Stroke width of a highlighted element, as a multiple of the normal width */
  highlightWidth: 2,
  /** Width of the halo around a highlighted element, as a multiple of the normal width */
  haloWidth: 4,
} as const

/**
 * A name in the text wears the colour of its class. Lines need 3:1, words 4.5:1: as text the
 * colour is mixed with this much ink. The underline below it has the full colour, and its shape
 * tells the class without colour (styles.css).
 */
export const TEXT_INK = 0.3

export function textColour(
  p: Palette,
  cls: 0 | 1 | 2,
  of: 'classes' | 'parts' = 'classes',
): string {
  const part = (hex: string, i: number) => parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16)
  const mixed = [0, 1, 2].map((i) =>
    Math.round(part(p[of][cls], i) * (1 - TEXT_INK) + part(p.ink, i) * TEXT_INK),
  )
  return `#${mixed.map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

const names = (p: Palette) => ({
  background: p.background,
  raised: p.raised,
  surface: p.surface,
  ink: p.ink,
  muted: p.muted,
  line: p.line,
  auxiliary: p.auxiliary,
  link: p.link,
  'equal-1': p.classes[0],
  'equal-2': p.classes[1],
  'equal-3': p.classes[2],
  'equal-1-text': textColour(p, 0),
  'equal-2-text': textColour(p, 1),
  'equal-3-text': textColour(p, 2),
  'part-1': p.parts[0],
  'part-2': p.parts[1],
  'part-3': p.parts[2],
  'part-1-text': textColour(p, 0, 'parts'),
  'part-2-text': textColour(p, 1, 'parts'),
  'part-3-text': textColour(p, 2, 'parts'),
})

/** How much colour lies under the pattern of an area: little, so the pattern stays at 3:1 on it */
export const AREA_TINT = 0.12

/**
 * The CSS custom properties of both themes. They follow the system's light or dark setting,
 * unless the reader picked one: then <html> has data-theme (src/theme.ts).
 */
export function cssVariables(): string {
  const block = (p: Palette) =>
    Object.entries(names(p))
      .map(([k, v]) => `  --${k}: ${v};`)
      .join('\n')
  const indented = block(PALETTE.dark)
    .split('\n')
    .map((line) => '  ' + line)
    .join('\n')
  return [
    `:root {\n  --area-tint: ${AREA_TINT};\n${block(PALETTE.light)}\n}`,
    `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme='light']) {\n${indented}\n  }\n}`,
    `:root[data-theme='dark'] {\n${block(PALETTE.dark)}\n}\n`,
  ].join('\n')
}
