import type { ReactNode } from 'react'
import { diskLine, onCircle, path, regular, slice, type P } from './geometry.ts'

// A small drawing for every lesson, written or to come, by its id. Colour means what it means in
// the lessons: things with the same colour are equal.

const O: P = [32, 32]
const R = 26
const line = (d: string, className = 'thin') => <path className={className} d={d} />
const fill = (d: string, n: 1 | 2 | 3) => <path className={`solid equal-${n}`} d={d} />
const stroke = (d: string, n: 1 | 2 | 3) => <path className={`coloured equal-${n}`} d={d} />
/** Told apart, not equal: the sine is always the first, the cosine the second */
const part = (d: string, n: 1 | 2 | 3) => <path className={`coloured part-${n}`} d={d} />
const dot = ([x, y]: P, r = 2.4) => <circle className="dot" cx={x} cy={y} r={r} />
const round = (r = R) => <circle className="thin" cx={32} cy={32} r={r} />

/** The sphere seen from the front: its outline and the equator */
const ball = (
  <>
    {round()}
    <ellipse className="faint" cx={32} cy={32} rx={R} ry={7} />
  </>
)

/** The squares on the three sides of a right triangle; the largest is cut as Euclid cuts it in I.47 */
function pythagoras() {
  const A: P = [26.6, 22.8]
  const B: P = [17, 35.6]
  const C: P = [43.667, 35.6]
  const square = (p: P, q: P): P[] => {
    const [dx, dy] = [q[0] - p[0], q[1] - p[1]]
    return [p, q, [q[0] + dy, q[1] - dx], [p[0] + dy, p[1] - dx]]
  }
  const depth = B[1] + (C[0] - B[0])
  return (
    <>
      {fill(path(square(B, A), true), 1)}
      {fill(path(square(A, C), true), 2)}
      {fill(path([B, [A[0], B[1]], [A[0], depth], [B[0], depth]], true), 1)}
      {fill(path([[A[0], B[1]], C, [C[0], depth], [A[0], depth]], true), 2)}
      {line(path([A, B, C], true))}
    </>
  )
}

const DRAWINGS: Record<string, () => ReactNode> = {
  // Two ways along the streets, equally long, and the straight one
  space: () => (
    <>
      {stroke(
        path([
          [12, 52],
          [52, 52],
          [52, 14],
        ]),
        1,
      )}
      {stroke(
        path([
          [12, 52],
          [12, 14],
          [52, 14],
        ]),
        1,
      )}
      {line(
        path([
          [12, 52],
          [52, 14],
        ]),
        'dashed',
      )}
      {dot([12, 52])}
      {dot([52, 14])}
    </>
  ),
  foundations: () => (
    <>
      {round()}
      {stroke(path([O, onCircle(O, R, 0)]), 1)}
      {stroke(path([O, onCircle(O, R, 60)]), 1)}
      {dot(O)}
    </>
  ),
  hilbert: () => (
    <>
      {line(
        path(
          [
            [4, 46],
            [20, 22],
            [60, 22],
            [44, 46],
          ],
          true,
        ),
      )}
      {line(
        path([
          [10, 40],
          [54, 28],
        ]),
      )}
      {dot([22, 36.73])}
      {dot([42, 31.27])}
    </>
  ),
  figures: () => (
    <>
      <circle className="thin" cx={22} cy={40} r={14} />
      <rect className="thin" x={30} y={28} width={26} height={26} />
      {line(
        path(
          [
            [32, 8],
            [46, 34],
            [14, 30],
          ],
          true,
        ),
      )}
    </>
  ),
  symmetries: () => (
    <>
      {fill(
        path(
          [
            [32, 10],
            [32, 54],
            [12, 54],
          ],
          true,
        ),
        1,
      )}
      {fill(
        path(
          [
            [32, 10],
            [32, 54],
            [52, 54],
          ],
          true,
        ),
        1,
      )}
      {line(
        path([
          [32, 4],
          [32, 60],
        ]),
        'dashed',
      )}
    </>
  ),
  measuring: () => (
    <>
      {stroke(
        path([
          [8, 20],
          [44, 20],
        ]),
        1,
      )}
      {stroke(
        path([
          [20, 34],
          [56, 34],
        ]),
        1,
      )}
      {line(
        path(
          [
            [6, 46],
            [58, 46],
            [58, 56],
            [6, 56],
          ],
          true,
        ),
      )}
      {line(
        [12, 20, 28, 36, 44, 52]
          .map((x) =>
            path([
              [x, 46],
              [x, 51],
            ]),
          )
          .join(''),
      )}
    </>
  ),
  i1: () => (
    <>
      <circle className="thin" cx={23} cy={36} r={18} />
      <circle className="thin" cx={41} cy={36} r={18} />
      {stroke(
        path(
          [
            [23, 36],
            [41, 36],
            [32, 36 - 9 * Math.sqrt(3)],
          ],
          true,
        ),
        1,
      )}
    </>
  ),
  i4: () => (
    <>
      {fill(slice([6, 48], [14, 22], [28, 48], 11), 1)}
      {line(
        path(
          [
            [6, 48],
            [14, 22],
            [28, 48],
          ],
          true,
        ),
      )}
      {fill(slice([36, 48], [44, 22], [58, 48], 11), 1)}
      {line(
        path(
          [
            [36, 48],
            [44, 22],
            [58, 48],
          ],
          true,
        ),
      )}
    </>
  ),
  i5: () => (
    <>
      {fill(slice([14, 54], [32, 10], [50, 54], 12), 1)}
      {fill(slice([50, 54], [32, 10], [14, 54], 12), 1)}
      {line(
        path(
          [
            [14, 54],
            [32, 10],
            [50, 54],
          ],
          true,
        ),
      )}
    </>
  ),
  i15: () => (
    <>
      {fill(slice(O, [58, 18], [58, 46], 15), 1)}
      {fill(slice(O, [6, 46], [6, 18], 15), 1)}
      {fill(slice(O, [6, 18], [58, 18], 10), 2)}
      {fill(slice(O, [6, 46], [58, 46], 10), 2)}
      {line(
        path([
          [6, 46],
          [58, 18],
        ]),
      )}
      {line(
        path([
          [6, 18],
          [58, 46],
        ]),
      )}
    </>
  ),
  i16: () => (
    <>
      {fill(slice([38, 50], [22, 14], [60, 50], 13), 1)}
      {line(
        path(
          [
            [6, 50],
            [22, 14],
            [38, 50],
          ],
          true,
        ),
      )}
      {line(
        path([
          [38, 50],
          [60, 50],
        ]),
        'dashed',
      )}
    </>
  ),
  i27: () => (
    <>
      {fill(slice([39, 20], [6, 20], [25, 44], 11), 1)}
      {fill(slice([25, 44], [58, 44], [39, 20], 11), 1)}
      {line(
        path([
          [6, 20],
          [58, 20],
        ]),
      )}
      {line(
        path([
          [6, 44],
          [58, 44],
        ]),
      )}
      {line(
        path([
          [46, 8],
          [18, 56],
        ]),
      )}
    </>
  ),
  i32: () => (
    <>
      {fill(slice([24, 12], [6, 52], [58, 52], 12), 1)}
      {fill(slice([6, 52], [24, 12], [58, 52], 12), 2)}
      {fill(slice([58, 52], [24, 12], [6, 52], 12), 3)}
      {line(
        path(
          [
            [24, 12],
            [6, 52],
            [58, 52],
          ],
          true,
        ),
      )}
    </>
  ),
  i47: pythagoras,
  // The cord with twelve equal parts: sides 3, 4 and 5
  i48: () => {
    const [A, B, C]: P[] = [
      [14, 52],
      [14, 22],
      [54, 52],
    ]
    const knots = [
      ...[0, 1, 2].map((k): P => [A![0], A![1] - 10 * k]),
      ...[0, 1, 2, 3, 4].map((k): P => [B![0] + 8 * k, B![1] + 6 * k]),
      ...[0, 1, 2, 3].map((k): P => [C![0] - 10 * k, C![1]]),
    ]
    return (
      <>
        {line(
          path([
            [14, 46],
            [20, 46],
            [20, 52],
          ]),
        )}
        {line(path([A!, B!, C!], true))}
        {knots.map((k) => (
          <circle key={k.join()} className="dot" cx={k[0]} cy={k[1]} r={2} />
        ))}
      </>
    )
  },
  iii31: () => {
    const [a, b, c] = [
      onCircle([32, 46], R, 180),
      onCircle([32, 46], R, 0),
      onCircle([32, 46], R, 115),
    ]
    return (
      <>
        {fill(slice(c, a, b, 10), 1)}
        {line(`M6 46A${R} ${R} 0 0 1 58 46Z`)}
        {line(path([a, c, b]))}
      </>
    )
  },
  'great-circles': () => (
    <>
      {ball}
      <path className="coloured equal-1" d={`M32 6A16 ${R} 0 0 1 32 58`} />
      {dot([32, 6])}
      {dot([32, 58])}
    </>
  ),
  // From the pole to the equator, a quarter of it, and back (V-10)
  'spherical-triangles': () => (
    <>
      {round()}
      {fill('M32 6A18.38 26 0 0 0 13.62 32L50.38 32A18.38 26 0 0 0 32 6Z', 1)}
      {line('M32 6A18.38 26 0 0 0 13.62 32L50.38 32A18.38 26 0 0 0 32 6Z')}
    </>
  ),
  'euclid-on-the-sphere': () => (
    <>
      {ball}
      {line(`M32 6A12 ${R} 0 0 0 32 58`)}
      {line(`M32 6A12 ${R} 0 0 1 32 58`)}
      {dot([32, 6])}
      {dot([32, 58])}
    </>
  ),
  'hyperbolic-plane': () => (
    <>
      {round()}
      {line(diskLine(O, R, 205, 335))}
      {line(diskLine(O, R, 20, 170))}
      {line(diskLine(O, R, 10, 160))}
    </>
  ),
  'hyperbolic-triangles': () => (
    <>
      {fill(
        `${diskLine(O, R, 90, 210)}${diskLine(O, R, 210, 330).replace(/^M[^A]+/, '')}${diskLine(O, R, 330, 450).replace(/^M[^A]+/, '')}Z`,
        1,
      )}
      {round()}
      {line(diskLine(O, R, 90, 210))}
      {line(diskLine(O, R, 210, 330))}
      {line(diskLine(O, R, 330, 450))}
    </>
  ),
  // Two lines at right angles to a third, which move apart
  'euclid-in-the-hyperbolic-plane': () => (
    <>
      {round()}
      {line(diskLine(O, R, 205, 335))}
      {line(diskLine(O, R, 115, 245))}
      {line(diskLine(O, R, 295, 425))}
    </>
  ),
  // Both share a point of the edge with the line below
  'hyperbolic-parallels': () => (
    <>
      {round()}
      {line(diskLine(O, R, 215, 325))}
      {line(diskLine(O, R, 325, 495), 'dashed')}
      {line(diskLine(O, R, 45, 215), 'dashed')}
    </>
  ),
  'fifth-postulate': () => (
    <>
      {line(
        path([
          [16, 6],
          [16, 58],
        ]),
      )}
      {line(
        path([
          [6, 15],
          [60, 30],
        ]),
      )}
      {line(
        path([
          [6, 49],
          [60, 34],
        ]),
      )}
    </>
  ),
  // Equal triangles in a row, whose tips are not nearer than their bases
  'at-most-180': () => (
    <>
      {[4, 23, 42].map((x) => (
        <g key={x}>
          {fill(
            path(
              [
                [x, 46],
                [x + 6, 22],
                [x + 18, 46],
              ],
              true,
            ),
            1,
          )}
        </g>
      ))}
      {line(
        path([
          [2, 46],
          [62, 46],
        ]),
      )}
      {line(
        path([
          [10, 22],
          [29, 22],
          [48, 22],
        ]),
        'dashed',
      )}
    </>
  ),
  // The disk as a map inside the plane
  consistency: () => (
    <>
      <rect className="thin" x={5} y={5} width={54} height={54} />
      {round(20)}
      {line(diskLine(O, 20, 200, 320))}
      {line(diskLine(O, 20, 60, 190))}
    </>
  ),
  curvature: () => (
    <>
      {line('M32 4Q22 8 20 22Q32 26 44 22Q42 8 32 4Z')}
      {line(
        path(
          [
            [16, 34],
            [6, 54],
            [27, 54],
          ],
          true,
        ),
      )}
      {line('M48 32Q46 48 37 55Q48 51 60 55Q50 48 48 32Z')}
    </>
  ),
  'parallel-transport': () => (
    <>
      {round()}
      {line('M32 6A18.38 26 0 0 0 13.62 32L50.38 32A18.38 26 0 0 0 32 6Z')}
      {line(
        path([
          [13.62, 32],
          [13.62, 20],
        ]) +
          path([
            [11, 23.5],
            [13.62, 20],
            [16.2, 23.5],
          ]),
        'thin',
      )}
      {line(
        path([
          [50.38, 32],
          [50.38, 20],
        ]) +
          path([
            [47.8, 23.5],
            [50.38, 20],
            [53, 23.5],
          ]),
        'thin',
      )}
    </>
  ),
  // One triangle grown from a point into another of the same shape
  similarity: () => {
    const from: P = [6, 46]
    const small: P[] = [
      [15, 45],
      [23, 47.5],
      [17, 35],
    ]
    const large = small.map(([x, y]): P => [6 + 2.4 * (x - 6), 46 + 2.4 * (y - 46)])
    return (
      <>
        {large.map((p, i) => (
          <path key={i} className="faint" d={path([from, p])} />
        ))}
        {line(path(large, true))}
        {line(path(small, true), 'thin filled')}
        {dot(from)}
      </>
    )
  },
  // A square, its diagonal, and the small square that folding leaves in the corner
  diagonal: () => {
    const corner: P = [52, 14]
    const e: P = [52, 14 + 38 * (2 - Math.SQRT2)]
    const half = (38 * (2 - Math.SQRT2)) / 2
    const f: P = [52 - half, 14 + half]
    const g: P = [52 + half, 14 + half]
    return (
      <>
        {line('M14 14 H52 V52 H14 Z')}
        {line(path([[14, 52], corner]))}
        {line(path([corner, f, e, g], true), 'thin filled')}
      </>
    )
  },
  // A triangle, the parallel to its base, and the two lines that cross in the lower part
  vi2: () => {
    const [a, b, c]: P[] = [
      [26, 8],
      [8, 54],
      [58, 54],
    ]
    const on = (p: P, q: P): P => [p[0] + 0.55 * (q[0] - p[0]), p[1] + 0.55 * (q[1] - p[1])]
    const [d, e] = [on(a!, b!), on(a!, c!)]
    return (
      <>
        {line(path([a!, b!, c!], true))}
        {line(path([a!, d, e], true), 'thin filled')}
        <path className="faint" d={path([b!, e]) + path([c!, d])} />
      </>
    )
  },
  // A right triangle and the perpendicular from its right angle, which makes two more of its shape
  vi4: () => (
    <>
      {line('M4 50H60L24.2 21.3Z')}
      {line('M4 50H24.2V21.3Z', 'thin filled')}
    </>
  ),
  'right-triangle': () => (
    <>
      {line('M6 52H58V14Z')}
      {line('M6 52H32V33Z', 'thin filled')}
      {part('M58 52V14', 1)}
      {part('M6 52H58', 2)}
    </>
  ),
  // The three squares, and what is left over beside the angle that is not right
  cosines: () => (
    <>
      {line('M18 38H46L29 20Z')}
      {line('M18 38V62H46V38')}
      {fill('M29 20L18 38L11 33.7L22 15.7Z', 1)}
      {fill('M29 20L46 38L52 32.3L35 14.3Z', 1)}
    </>
  ),
  sines: () => {
    const [a, b, c, d] = [115, 205, 330, 25].map((n) => onCircle(O, R, n)) as [P, P, P, P]
    return (
      <>
        {round()}
        {line(path([a, b, c], true))}
        {line(path([b, d, c]), 'dashed')}
        {stroke(path([b, c]), 1)}
        {dot(a)}
        {dot(d)}
      </>
    )
  },
  coordinates: () => (
    <>
      {[16, 28, 40, 52].map((n) => (
        <path key={n} className="faint" d={`M${n} 8V56M8 ${n}H56`} />
      ))}
      {line('M16 6V58M6 52H58')}
      {line('M40 52V28H16', 'thin')}
      {dot([40, 28], 3)}
    </>
  ),
  'unit-circle': () => {
    const p = onCircle(O, R, 40)
    return (
      <>
        {line('M2 32H62M32 2V62', 'faint')}
        {round()}
        {line(path([O, p]))}
        {part(path([[p[0], 32], p]), 1)}
        {part(path([O, [p[0], 32]]), 2)}
        {dot(p, 3)}
      </>
    )
  },
  waves: () => {
    const wave = Array.from({ length: 57 }, (_, i): P => [
      4 + i,
      32 - 17 * Math.sin((2 * Math.PI * i) / 56),
    ])
    return (
      <>
        {line('M2 32H62', 'faint')}
        {line(path(wave))}
        {part('M18 32V15', 1)}
        {dot([18, 15], 3)}
      </>
    )
  },
  'angle-sum': () => {
    const [e, p, q] = [0, 35, 80].map((d) => onCircle(O, R, d)) as [P, P, P]
    return (
      <>
        {round()}
        {fill(slice(O, e, p, 15), 1)}
        {fill(slice(O, p, q, 15), 2)}
        {line(path([e, O, p]))}
        {line(path([O, q]))}
        {dot(p)}
        {dot(q)}
      </>
    )
  },
  perspective: () => (
    <>
      {line('M4 22H60', 'faint')}
      {[30, 36, 45].map((y) => {
        const w = (y - 22) * 0.72
        return <g key={y}>{line(`M${32 - w} ${y}H${32 + w}`, 'faint')}</g>
      })}
      {part('M8 56L32 22', 1)}
      {part('M56 56L32 22', 2)}
      {dot([32, 22])}
    </>
  ),
  'points-at-infinity': () => (
    <>
      {line('M4 18H60', 'faint')}
      {part('M8 58L32 18', 1)}
      {part('M30 58L32 18', 1)}
      {part('M34 58L52 18', 2)}
      {part('M56 58L52 18', 2)}
      {dot([32, 18])}
      {dot([52, 18])}
    </>
  ),
  desargues: () => (
    <>
      {line('M32 4L12 52M32 4L34 60M32 4L56 48', 'faint')}
      {part('M23.7 24L32.7 24L42.8 23.8Z', 1)}
      {part('M12 52L34 60L56 48Z', 2)}
      {dot([32, 4])}
    </>
  ),
  shadows: () => (
    <>
      {line('M32 4L10 58M32 4L54 58', 'faint')}
      <ellipse className="coloured part-1" cx={32} cy={24} rx={8.2} ry={3} />
      <ellipse className="coloured part-1" cx={32} cy={48} rx={18} ry={7.5} />
      {dot([32, 4])}
    </>
  ),
  'cross-ratio': () => (
    <>
      {line('M34 6L6 54M34 6L24 54M34 6L40 54M34 6L58 54', 'faint')}
      {line('M4 54H60')}
      {part('M13.8 40.6L50.6 29', 1)}
      {(
        [
          [6, 54],
          [24, 54],
          [40, 54],
          [58, 54],
        ] as P[]
      ).map((p) => (
        <g key={p[0]}>{dot(p)}</g>
      ))}
    </>
  ),
  pascal: () => {
    const at = (d: number) => onCircle(O, R, d)
    const [a, b, c, d, e, f] = [150, 325, 95, 205, 35, 262].map(at) as [P, P, P, P, P, P]
    return (
      <>
        {round()}
        {part(path([a, b]), 1)}
        {part(path([d, e]), 1)}
        {part(path([b, c]), 2)}
        {part(path([e, f]), 2)}
        {part(path([c, d]), 3)}
        {part(path([f, a]), 3)}
        {line('M8 31L56 31.7')}
      </>
    )
  },
  // An L, its image in the first mirror, and the image of that in the second
  'two-mirrors': () => {
    const at = (r: number, d: number): P => onCircle([32, 54], r, d)
    const shape = (sign: 1 | -1, from: number): P[] => [
      at(20, from),
      at(40, from),
      at(40, from + sign * 9),
      at(28, from + sign * 11),
      at(28, from + sign * 26),
      at(20, from + sign * 32),
    ]
    return (
      <>
        {line(path([at(0, 0), at(48, 58)]), 'dashed')}
        {line(path([at(0, 0), at(48, 118)]), 'dashed')}
        {part(path(shape(1, 12), true), 1)}
        {part(path(shape(-1, 104), true), 2)}
        {part(path(shape(1, 132), true), 1)}
      </>
    )
  },
  // A triangle, the copy it has to cover, and three mirrors
  'three-mirrors': () => (
    <>
      {line('M27 6L35 58', 'dashed')}
      {line('M6 34L58 22', 'dashed')}
      {line('M42 58L58 36', 'dashed')}
      {part('M7 28L23 26L11 11Z', 1)}
      {part('M41 53L52 38L57 57Z', 2)}
    </>
  ),
  // An octahedron, its far sides behind
  'regular-solids': () => (
    <>
      {line('M8 34L32 26L56 34M32 26L32 5M32 26L32 59', 'dashed')}
      {line('M32 5L56 34L32 59L8 34ZM8 34L36 41L56 34M36 41L32 5M36 41L32 59')}
    </>
  ),
  // A cube with its corners
  'euler-formula': () => {
    const front: P[] = [
      [10, 22],
      [42, 22],
      [42, 54],
      [10, 54],
    ]
    const back: P[] = [
      [22, 10],
      [54, 10],
      [54, 42],
    ]
    return (
      <>
        {line(path(front, true))}
        {line(path([front[0]!, ...back, front[2]!]))}
        {line(path([front[1]!, back[1]!]))}
        {[...front, ...back].map((p) => (
          <g key={p.join()}>{dot(p, 3)}</g>
        ))}
      </>
    )
  },
  // The five diagonals, and the pentagon they leave in the middle
  pentagon: () => {
    const corners = regular([32, 34], 27, 5, 90)
    const inner = regular([32, 34], 27 / ((3 + Math.sqrt(5)) / 2), 5, 270)
    return (
      <>
        {line(path(corners, true))}
        {line(
          path(
            [0, 2, 4, 1, 3].map((i) => corners[i]!),
            true,
          ),
          'faint',
        )}
        {part(path(inner, true), 1)}
      </>
    )
  },
  'gauss-bonnet': () => (
    <>
      {line('M8 40Q20 20 34 14Q50 22 58 36Q44 42 36 54Q20 50 8 40Z')}
      {line('M20 26Q34 32 48 45', 'faint')}
      {line('M47 22Q32 34 20 48', 'faint')}
    </>
  ),
  tilings: () => {
    const r = 11
    const step = r * Math.sqrt(3)
    const centres: P[] = [
      [32, 32],
      ...Array.from({ length: 6 }, (_, i) => onCircle([32, 32], step, 60 * i)),
    ]
    return (
      <>
        {centres.map((c, i) => (
          <path key={i} className={i ? 'thin' : 'thin filled'} d={path(regular(c, r, 6), true)} />
        ))}
      </>
    )
  },
}

/** The drawing of a lesson; a lesson without one shows nothing */
export function Glyph({ id }: { id: string }) {
  const drawing = DRAWINGS[id]
  if (!drawing) return null
  return (
    <svg className="glyph" viewBox="0 0 64 64" aria-hidden="true">
      {drawing()}
    </svg>
  )
}
