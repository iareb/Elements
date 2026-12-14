// Colour science used to check the palette: contrast, perceptual distance and simulated
// colour vision deficiency. Not used to draw. Sources:
// - sRGB transfer, relative luminance, contrast ratio: WCAG 2.2, glossary,
//   https://www.w3.org/TR/WCAG22/#dfn-relative-luminance and #dfn-contrast-ratio
// - Oklab: B. Ottosson, "A perceptual color space for image processing" (2020),
//   https://bottosson.github.io/posts/oklab/ (matrices as updated 2021-01-25)
// - Protanopia, deuteranopia: Machado, Oliveira, Fernandes, "A Physiologically-based Model
//   for Simulation of Color Vision Deficiency", IEEE TVCG 15(6), 2009, Table 1, severity 1.0,
//   https://www.inf.ufrgs.br/~oliveira/pubs_files/CVD_Simulation/CVD_Simulation.html;
//   applied to linear RGB, as https://daltonlens.org/opensource-cvd-simulation/ argues
// - Tritanopia: Brettel, Viénot, Mollon, "Computerized simulation of color appearance for
//   dichromats", JOSA A 14(10), 1997, built as DaltonLens-Python does
//   (daltonlens/simulate.py, Simulator_Brettel1997, and daltonlens/convert.py,
//   LMSModel_sRGB_SmithPokorny75), https://github.com/DaltonLens/DaltonLens-Python

export type Rgb = readonly [number, number, number]
type M3 = readonly [Rgb, Rgb, Rgb]

export function fromHex(hex: string): Rgb {
  const n = Number.parseInt(hex.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

export function toHex(c: Rgb): string {
  return (
    '#' +
    c
      .map((x) =>
        Math.round(Math.min(1, Math.max(0, x)) * 255)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}

const decode = (x: number) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
const encode = (x: number) => {
  const c = Math.min(1, Math.max(0, x))
  return c < 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055
}
export const linear = (c: Rgb): Rgb => [decode(c[0]), decode(c[1]), decode(c[2])]
export const gamma = (c: Rgb): Rgb => [encode(c[0]), encode(c[1]), encode(c[2])]

const mul = (m: M3, v: Rgb): Rgb => [
  m[0][0] * v[0] + m[0][1] * v[1] + m[0][2] * v[2],
  m[1][0] * v[0] + m[1][1] * v[1] + m[1][2] * v[2],
  m[2][0] * v[0] + m[2][1] * v[1] + m[2][2] * v[2],
]
const column = (m: M3, j: 0 | 1 | 2): Rgb => [m[0][j], m[1][j], m[2][j]]
const matmul = (a: M3, b: M3): M3 => {
  const [c0, c1, c2] = [column(b, 0), column(b, 1), column(b, 2)]
  return a.map((row) => [dot(row, c0), dot(row, c1), dot(row, c2)]) as unknown as M3
}
const cross = (a: Rgb, b: Rgb): Rgb => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const dot = (a: Rgb, b: Rgb) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
function inverse(m: M3): M3 {
  const [a, b, c] = m
  const det = dot(a, cross(b, c))
  const r0 = cross(b, c)
  const r1 = cross(c, a)
  const r2 = cross(a, b)
  // The inverse is the transpose of the matrix of cofactor rows, over the determinant
  return [
    [r0[0] / det, r1[0] / det, r2[0] / det],
    [r0[1] / det, r1[1] / det, r2[1] / det],
    [r0[2] / det, r1[2] / det, r2[2] / det],
  ]
}

/** WCAG relative luminance of an sRGB colour */
export function luminance(c: Rgb): number {
  const [r, g, b] = linear(c)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG contrast ratio, from 1 to 21 */
export function contrast(a: Rgb, b: Rgb): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (l1 + 0.05) / (l2 + 0.05)
}

/** Oklab coordinates [L, a, b] of an sRGB colour */
export function oklab(c: Rgb): Rgb {
  const [r, g, b] = linear(c)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

/** Euclidean distance in Oklab, times 100 (so that lightness runs from 0 to 100) */
export function distance(a: Rgb, b: Rgb): number {
  const [p, q] = [oklab(a), oklab(b)]
  return 100 * Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
}

const MACHADO_PROTAN: M3 = [
  [0.152286, 1.052583, -0.204868],
  [0.114503, 0.786281, 0.099216],
  [-0.003882, -0.048116, 1.051998],
]
const MACHADO_DEUTAN: M3 = [
  [0.367322, 0.860646, -0.227968],
  [0.280085, 0.672501, 0.047413],
  [-0.01182, 0.04294, 0.968881],
]

// Brettel 1997 for tritanopia, with the LMS model of Smith & Pokorny (1975) for sRGB
// displays as in Viénot, Brettel & Mollon (1999), taken from DaltonLens-Python
const LMS_FROM_XYZ: M3 = [
  [0.15514, 0.54312, -0.03286],
  [-0.15514, 0.45684, 0.03286],
  [0, 0, 0.01608],
]
const XYZ_FROM_LINEAR_RGB: M3 = [
  [0.409568, 0.355041, 0.179167],
  [0.213389, 0.706743, 0.079868],
  [0.0186297, 0.11462, 0.912367],
]
const LMS_FROM_RGB = matmul(LMS_FROM_XYZ, XYZ_FROM_LINEAR_RGB)
const RGB_FROM_LMS = inverse(LMS_FROM_RGB)

const brettelTritan = (() => {
  const neutral = mul(LMS_FROM_RGB, [1, 1, 1])
  // Judd–Vos XYZ of the anchor wavelengths 485 nm and 660 nm
  let wing1 = mul(LMS_FROM_XYZ, [0.05699, 0.16987, 0.5864])
  let wing2 = mul(LMS_FROM_XYZ, [0.16161, 0.061, 0.00001])
  const separation = cross(neutral, [0, 0, 1])
  if (dot(separation, wing1) < 0) [wing1, wing2] = [wing2, wing1]
  // Project along S onto the half-plane through the neutral axis and each wing
  const projection = (n: Rgb): M3 => [
    [1, 0, 0],
    [0, 1, 0],
    [-n[0] / n[2], -n[1] / n[2], 0],
  ]
  const h1 = matmul(RGB_FROM_LMS, matmul(projection(cross(neutral, wing1)), LMS_FROM_RGB))
  const h2 = matmul(RGB_FROM_LMS, matmul(projection(cross(neutral, wing2)), LMS_FROM_RGB))
  return (rgb: Rgb): Rgb =>
    dot(mul(LMS_FROM_RGB, rgb), separation) < 0 ? mul(h2, rgb) : mul(h1, rgb)
})()

export type Vision = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'achromatopsia'
export const VISIONS: Vision[] = [
  'normal',
  'protanopia',
  'deuteranopia',
  'tritanopia',
  'achromatopsia',
]

/** How an sRGB colour looks with the given vision, as an sRGB colour */
export function simulate(c: Rgb, vision: Vision): Rgb {
  const lin = linear(c)
  switch (vision) {
    case 'normal':
      return c
    case 'protanopia':
      return gamma(mul(MACHADO_PROTAN, lin))
    case 'deuteranopia':
      return gamma(mul(MACHADO_DEUTAN, lin))
    case 'tritanopia':
      return gamma(brettelTritan(lin))
    case 'achromatopsia': {
      // Luminance only: the figure seen in grey, or printed in black and white
      const y = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
      return gamma([y, y, y])
    }
  }
}
