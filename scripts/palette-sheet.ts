// Spike palette: draws the figures of I.1 and I.32 in both themes and five visions, with
// the colours of src/palette/palette.ts, into docs/spikes/palette-sheet.svg.
// node scripts/palette-sheet.ts

import { writeFileSync } from 'node:fs'
import { fromHex, simulate, toHex, VISIONS, type Vision } from '../src/palette/colour.ts'
import { MARKS, PALETTE, type Palette, type Theme } from '../src/palette/palette.ts'

type P = [number, number]
const W = 0.05 // stroke width of a figure line, in figure units

const fmt = (x: number) => +x.toFixed(3)
const sub = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]]
const len = (a: P) => Math.hypot(a[0], a[1])
const svgP = (p: P) => `${fmt(p[0])} ${fmt(-p[1])}`

function line(a: P, b: P, colour: string, opts: { dashed?: boolean; width?: number } = {}) {
  const dash = opts.dashed ? ` stroke-dasharray="0.12 0.09"` : ''
  return `<path d="M${svgP(a)} L${svgP(b)}" stroke="${colour}" stroke-width="${fmt(opts.width ?? W)}" stroke-linecap="round" fill="none"${dash}/>`
}

/** count ticks across the middle of segment ab */
function ticks(a: P, b: P, count: number, colour: string) {
  const d = sub(b, a)
  const u: P = [d[0] / len(d), d[1] / len(d)]
  const n: P = [-u[1], u[0]]
  const mid: P = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  let out = ''
  for (let i = 0; i < count; i++) {
    const s = (i - (count - 1) / 2) * 0.1
    const c: P = [mid[0] + u[0] * s, mid[1] + u[1] * s]
    out += line(
      [c[0] - n[0] * 0.13, c[1] - n[1] * 0.13],
      [c[0] + n[0] * 0.13, c[1] + n[1] * 0.13],
      colour,
      { width: W * 0.8 },
    )
  }
  return out
}

/** count concentric arcs for the angle at v between the rays toward a and b */
function arcs(v: P, a: P, b: P, count: number, colour: string, radius = 0.42) {
  const ta = Math.atan2(a[1] - v[1], a[0] - v[0])
  const tb = Math.atan2(b[1] - v[1], b[0] - v[0])
  let sweep = tb - ta
  while (sweep <= -Math.PI) sweep += 2 * Math.PI
  while (sweep > Math.PI) sweep -= 2 * Math.PI
  // Always sweep counterclockwise, from whichever ray comes first
  const t1 = sweep < 0 ? tb : ta
  sweep = Math.abs(sweep)
  let out = ''
  for (let i = 0; i < count; i++) {
    const r = radius + i * 0.09
    const s: P = [v[0] + r * Math.cos(t1), v[1] + r * Math.sin(t1)]
    const e: P = [v[0] + r * Math.cos(t1 + sweep), v[1] + r * Math.sin(t1 + sweep)]
    // y is flipped in SVG, so a counterclockwise sweep is drawn with sweep-flag 0
    out += `<path d="M${svgP(s)} A${fmt(r)} ${fmt(r)} 0 0 0 ${svgP(e)}" stroke="${colour}" stroke-width="${fmt(W * 0.8)}" fill="none"/>`
  }
  return out
}

const dot = (p: P, colour: string) =>
  `<circle cx="${fmt(p[0])}" cy="${fmt(-p[1])}" r="0.06" fill="${colour}"/>`
const label = (p: P, text: string, colour: string, dx = 0, dy = 0) =>
  `<text x="${fmt(p[0] + dx)}" y="${fmt(-p[1] - dy)}" fill="${colour}" font-size="0.3" font-style="italic" font-family="Georgia, serif" text-anchor="middle" dominant-baseline="middle">${text}</text>`

/** I.1, last step of the proof: AB = AC = BC, one class, circles as construction lines */
function figureI1(p: Palette) {
  const A: P = [-1, 0]
  const B: P = [1, 0]
  const C: P = [0, Math.sqrt(3)]
  const k = p.classes[0]
  const circle = (c: P) =>
    `<circle cx="${c[0]}" cy="${-c[1]}" r="2" stroke="${p.auxiliary}" stroke-width="${W * 0.7}" stroke-dasharray="0.12 0.09" fill="none"/>`
  return [
    circle(A),
    circle(B),
    line(A, B, k),
    line(A, C, k),
    line(B, C, k),
    ticks(A, B, 1, k),
    ticks(A, C, 1, k),
    ticks(B, C, 1, k),
    ...[A, B, C].map((q) => dot(q, p.ink)),
    label(A, 'A', p.ink, -0.25, -0.2),
    label(B, 'B', p.ink, 0.25, -0.2),
    label(C, 'C', p.ink, 0, 0.3),
  ].join('')
}

/** I.32, last step of the proof: three classes of equal angles, CE drawn as the parallel */
function figureI32(p: Palette) {
  const B: P = [-2.2, -0.9]
  const C: P = [0.8, -0.9]
  const A: P = [-1.2, 1.3]
  const D: P = [2.4, -0.9]
  const E: P = [C[0] + (A[0] - B[0]) * 0.75, C[1] + (A[1] - B[1]) * 0.75]
  const [k1, k2, k3] = p.classes
  return [
    line(A, B, p.ink),
    line(B, C, p.ink),
    line(C, A, p.ink),
    line(C, D, p.auxiliary, { dashed: true }),
    line(C, E, p.auxiliary, { dashed: true }),
    arcs(A, B, C, 1, k1),
    arcs(C, A, E, 1, k1, 0.62),
    arcs(B, A, C, 2, k2),
    arcs(C, E, D, 2, k2, 0.62),
    arcs(C, B, A, 3, k3, 0.3),
    ...[A, B, C].map((q) => dot(q, p.ink)),
    label(A, 'A', p.ink, 0, 0.3),
    label(B, 'B', p.ink, -0.25, -0.2),
    label(C, 'C', p.ink, 0, -0.32),
    label(D, 'D', p.ink, 0.25, -0.2),
    label(E, 'E', p.ink, 0.25, 0.1),
  ].join('')
}

/** The marks: classes 1–3 on segments and angles, a highlighted segment, a construction line */
function figureMarks(p: Palette) {
  const out: string[] = []
  p.classes.forEach((k, i) => {
    const y = 1.6 - i * 0.75
    out.push(line([-2.4, y], [-0.6, y], k), ticks([-2.4, y], [-0.6, y], i + 1, k))
    const v: P = [0.2, y - 0.15]
    const r: P = [2.1, y - 0.15]
    const s: P = [1.9, y + 0.3]
    out.push(line(v, r, p.ink), line(v, s, p.ink), arcs(v, r, s, i + 1, k, 0.75))
  })
  // Highlight: wider, on a halo of the background, in the colour it already has
  const a: P = [-2.4, -0.75]
  const b: P = [-0.6, -0.75]
  out.push(
    // A construction line passing under it shows the halo
    line([-1.9, -1.05], [-1.1, -0.45], p.auxiliary, { dashed: true }),
    line(a, b, p.background, { width: W * MARKS.haloWidth }),
    line(a, b, p.classes[0], { width: W * MARKS.highlightWidth }),
    ticks(a, b, 1, p.classes[0]),
  )
  out.push(line([0.2, -0.75], [1.9, -0.75], p.auxiliary, { dashed: true }))
  out.push(label([-1.5, -1.4], 'highlighted', p.ink), label([1.05, -1.4], 'construction', p.ink))
  return out.join('')
}

const CELL_W = 260
const CELL_H = 220
const VIEW = '-3.3 -2.6 6.6 5.5'
const FIGURES = [figureI1, figureI32, figureMarks]
const TITLES = [
  'I.1: AB = AC = BC',
  'I.32: three classes of angles',
  'Marks, highlight, construction',
]

function simulated(p: Palette, v: Vision): Palette {
  const s = (h: string) => toHex(simulate(fromHex(h), v))
  return {
    background: s(p.background),
    surface: s(p.surface),
    ink: s(p.ink),
    muted: s(p.muted),
    auxiliary: s(p.auxiliary),
    link: s(p.link),
    classes: [s(p.classes[0]), s(p.classes[1]), s(p.classes[2])],
  }
}

const LEFT = 120
const TOP = 60
const themes: Theme[] = ['light', 'dark']
const width = LEFT + themes.length * FIGURES.length * CELL_W + 20
const height = TOP + VISIONS.length * CELL_H + 20
const parts: string[] = [
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="system-ui, sans-serif">`,
  `<rect width="${width}" height="${height}" fill="#ffffff"/>`,
]
themes.forEach((theme, t) => {
  const x0 = LEFT + t * FIGURES.length * CELL_W
  parts.push(
    `<text x="${x0 + (FIGURES.length * CELL_W) / 2}" y="22" font-size="16" font-weight="bold" text-anchor="middle">${theme} theme</text>`,
  )
  TITLES.forEach((title, f) =>
    parts.push(
      `<text x="${x0 + f * CELL_W + CELL_W / 2}" y="46" font-size="12" text-anchor="middle">${title}</text>`,
    ),
  )
  VISIONS.forEach((v, r) => {
    const p = simulated(PALETTE[theme], v)
    FIGURES.forEach((figure, f) => {
      const x = x0 + f * CELL_W
      const y = TOP + r * CELL_H
      parts.push(
        `<svg x="${x + 4}" y="${y + 4}" width="${CELL_W - 8}" height="${CELL_H - 8}" viewBox="${VIEW}"><rect x="-3.3" y="-2.6" width="6.6" height="5.5" fill="${p.background}"/>${figure(p)}</svg>`,
      )
    })
  })
})
VISIONS.forEach((v, r) =>
  parts.push(
    `<text x="${LEFT - 10}" y="${TOP + r * CELL_H + CELL_H / 2}" font-size="13" text-anchor="end" dominant-baseline="middle">${v}</text>`,
  ),
)
parts.push('</svg>')
writeFileSync('docs/spikes/palette-sheet.svg', parts.join('\n') + '\n')
console.log(`docs/spikes/palette-sheet.svg (${width} × ${height})`)
