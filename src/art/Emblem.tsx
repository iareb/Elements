import { path, slice, type P } from './geometry.ts'

// The proof of the Pythagoreans in one drawing (lesson I.32): through A the parallel to BC, and
// the three angles of the triangle come together there, along a straight edge.
const A: P = [132, 46]
const B: P = [28, 206]
const C: P = [292, 206]
const D: P = [8, 46]
const E: P = [312, 46]
const R = 44

/** The picture at the top of the home page */
export function Emblem({ label }: { label: string }) {
  return (
    <svg className="emblem" viewBox="0 0 320 226" role="img" aria-label={label}>
      <path className="sheet" d={path([A, B, C], true)} />
      <path className="solid equal-1" d={slice(A, B, C, R)} />
      <path className="solid equal-2" d={slice(B, A, C, R)} />
      <path className="solid equal-3" d={slice(C, B, A, R)} />
      <path className="solid equal-2 arrives" d={slice(A, D, B, R)} />
      <path className="solid equal-3 arrives later" d={slice(A, C, E, R)} />
      <path className="thick" d={path([D, E])} />
      <path className="thick" d={path([A, B, C], true)} />
    </svg>
  )
}
