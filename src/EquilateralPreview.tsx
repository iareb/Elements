import {
  circleIntersections,
  circleThrough,
  distance,
  midpoint,
  point,
  type Point,
} from './engine/plane.ts'
import { strings } from './strings.ts'

// A fixed figure for the skeleton: the last step of I.1, computed by the engine.
// The real lesson reader (steps, colours from one palette, dragging) comes with M1.

const A = point(-1, 0)
const B = point(1, 0)
const cA = circleThrough(A, B)
const cB = circleThrough(B, A)
const C = circleIntersections(cA, cB)[0] ?? point(0, Math.sqrt(3))

// Mathematical y points up, SVG y points down
const toSvg = (p: Point) => ({ x: p.x, y: -p.y })

function Side({ from, to }: { from: Point; to: Point }) {
  const a = toSvg(from)
  const b = toSvg(to)
  const m = toSvg(midpoint(from, to))
  // A short tick across the middle of the side marks it as equal to the others
  const length = distance(from, to)
  const nx = (-(b.y - a.y) / length) * 0.09
  const ny = ((b.x - a.x) / length) * 0.09
  return (
    <g className="equal-1">
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
      <line x1={m.x - nx} y1={m.y - ny} x2={m.x + nx} y2={m.y + ny} />
    </g>
  )
}

function Label({
  at,
  text,
  dx = 0,
  dy = 0,
}: {
  at: Point
  text: string
  dx?: number
  dy?: number
}) {
  const p = toSvg(at)
  return (
    <text x={p.x + dx} y={p.y + dy} className="label">
      {text}
    </text>
  )
}

export function EquilateralPreview() {
  return (
    <figure className="preview">
      <svg viewBox="-3.15 -2.15 6.3 4.3" role="img" aria-labelledby="i1-title i1-desc">
        <title id="i1-title">{strings.figureTitle}</title>
        <desc id="i1-desc">{strings.figureDescription}</desc>
        <circle className="auxiliary" cx={A.x} cy={-A.y} r={cA.radius} />
        <circle className="auxiliary" cx={B.x} cy={-B.y} r={cB.radius} />
        <Side from={A} to={B} />
        <Side from={A} to={C} />
        <Side from={B} to={C} />
        {[A, B, C].map((p, i) => (
          <circle key={i} className="point" cx={p.x} cy={-p.y} r={0.05} />
        ))}
        <Label at={A} text="A" dx={-0.22} dy={0.22} />
        <Label at={B} text="B" dx={0.08} dy={0.22} />
        <Label at={C} text="C" dx={-0.07} dy={-0.12} />
      </svg>
      <figcaption>{strings.figureTitle}</figcaption>
    </figure>
  )
}
