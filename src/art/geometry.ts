// Paths for the small drawings of the home page, in SVG units with y downwards. They are
// computed like the figures of the lessons: an angle marked equal is equal in the drawing too.

export type P = readonly [number, number]

const f = (n: number) => Math.round(n * 100) / 100

export const path = (points: readonly P[], closed = false) =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('') + (closed ? 'Z' : '')

/** The slice of the angle from-vertex-to, up to a radius */
export function slice(vertex: P, from: P, to: P, r: number): string {
  const toward = (p: P): P => {
    const len = Math.hypot(p[0] - vertex[0], p[1] - vertex[1])
    return [vertex[0] + ((p[0] - vertex[0]) * r) / len, vertex[1] + ((p[1] - vertex[1]) * r) / len]
  }
  const [a, b] = [toward(from), toward(to)]
  const cross = (a[0] - vertex[0]) * (b[1] - vertex[1]) - (a[1] - vertex[1]) * (b[0] - vertex[0])
  return `M${f(vertex[0])} ${f(vertex[1])}L${f(a[0])} ${f(a[1])}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${f(b[0])} ${f(b[1])}Z`
}

/** A point of a circle, its angle in degrees counterclockwise from the right */
export const onCircle = (centre: P, r: number, degrees: number): P => {
  const t = (degrees * Math.PI) / 180
  return [centre[0] + r * Math.cos(t), centre[1] - r * Math.sin(t)]
}

/**
 * The line of the Poincaré disk between two points of its edge, given by their angles: an arc of
 * the circle that meets the edge at right angles, with radius r·tan(half the angle between them).
 */
export function diskLine(centre: P, r: number, from: number, to: number): string {
  const [a, b] = [onCircle(centre, r, from), onCircle(centre, r, to)]
  const half = ((to - from) * Math.PI) / 360
  const radius = f(r * Math.tan(half))
  return `M${f(a[0])} ${f(a[1])}A${radius} ${radius} 0 0 1 ${f(b[0])} ${f(b[1])}`
}

/** A regular polygon */
export const regular = (centre: P, r: number, sides: number, start = 90): P[] =>
  Array.from({ length: sides }, (_, i) => onCircle(centre, r, start + (360 * i) / sides))
