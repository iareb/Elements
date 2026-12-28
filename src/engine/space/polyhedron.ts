// Solids with flat faces (M10): their corners and faces, the net they open into, the same solid
// blown up onto a sphere, and the faces that meet around one corner. Pure, no React, no DOM.

import { add, minus, norm } from './solid.ts'
import { apply, cross, dot, type Mat3, type Vec3 } from './vec3.ts'

export const SOLIDS = [
  'tetrahedron',
  'cube',
  'octahedron',
  'dodecahedron',
  'icosahedron',
  /** Two tetrahedra on one face: six equal faces, corners of two kinds */
  'bipyramid',
  'pyramid',
  'prism',
  /** A cube with one corner cut off */
  'cut-cube',
  /** Twelve pentagons and twenty hexagons */
  'ball',
  /** A picture frame, its four pieces joined at 45°: a solid with a hole */
  'frame',
] as const
export type SolidName = (typeof SOLIDS)[number]

/** Corners at most 1 from the middle, and faces by their corners, turning left seen from outside */
export interface Polyhedron {
  corners: readonly Vec3[]
  faces: readonly (readonly number[])[]
  convex: boolean
}

/** What is drawn of a solid, wherever it stands */
export interface Body {
  corners: Vec3[]
  faces: Vec3[][]
  edges: [Vec3, Vec3][]
  /** The middle and the reach of the ball that holds it */
  middle: Vec3
  reach: number
  /** Closed, so that a face seen from inside is behind another */
  closed: boolean
  /** Faces told apart, by their place */
  dark: number[]
  /** Taken to pieces: each face has sides of its own */
  apart?: true
  /** Blown up: the edges point by point, each with the way out on its two sides, and points all over */
  round?: { edges: { at: Vec3; out: [Vec3, Vec3] }[][]; skin: Vec3[] }
}

const scaled = (a: Vec3, k: number): Vec3 => [k * a[0], k * a[1], k * a[2]]
const unit = (a: Vec3): Vec3 => scaled(a, 1 / norm(a))
const mean = (ps: readonly Vec3[]): Vec3 =>
  ps.reduce<Vec3>((s, p) => add(s, p, 1 / ps.length), [0, 0, 0])
const PHI = (1 + Math.sqrt(5)) / 2
const NEAR = 1e-9

/** The turn about an axis of length 1, by an angle in radians, to the left seen from its tip */
function turnAbout(axis: Vec3, angle: number): Mat3 {
  const [x, y, z] = axis
  const [c, s] = [Math.cos(angle), Math.sin(angle)]
  const k = 1 - c
  return [
    c + x * x * k,
    x * y * k - z * s,
    x * z * k + y * s,
    y * x * k + z * s,
    c + y * y * k,
    y * z * k - x * s,
    z * x * k - y * s,
    z * y * k + x * s,
    c + z * z * k,
  ]
}

/** The way out of a flat face */
const outOf = (face: readonly Vec3[]): Vec3 =>
  unit(cross(minus(face[1]!, face[0]!), minus(face[2]!, face[1]!)))

/** The faces of the least solid without hollows that holds some points, each of them a corner */
export function facesOf(corners: readonly Vec3[]): number[][] {
  const faces = new Map<string, number[]>()
  const n = corners.length
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      for (let k = j + 1; k < n; k++) {
        const w = cross(minus(corners[j]!, corners[i]!), minus(corners[k]!, corners[i]!))
        if (norm(w) < NEAR) continue
        let out = unit(w)
        const heights = corners.map((p) => dot(out, minus(p, corners[i]!)))
        if (heights.some((h) => h > NEAR)) {
          if (heights.some((h) => h < -NEAR)) continue
          out = scaled(out, -1)
        }
        const on = heights.flatMap((h, m) => (Math.abs(h) <= NEAR ? [m] : []))
        const key = on.join()
        if (faces.has(key)) continue
        const c = mean(on.map((m) => corners[m]!))
        const x = unit(minus(corners[on[0]!]!, c))
        const y = cross(out, x)
        const turn = (m: number) => {
          const d = minus(corners[m]!, c)
          return Math.atan2(dot(d, y), dot(d, x))
        }
        faces.set(
          key,
          on.sort((a, b) => turn(a) - turn(b)),
        )
      }
  return [...faces.values()]
}

const SIGNS = [1, -1]
/** (0, ±a, ±b), and the same with the three numbers moved along */
const cyclic = (a: number, b: number): Vec3[] =>
  SIGNS.flatMap((s) =>
    SIGNS.flatMap((t): Vec3[] => [
      [0, s * a, t * b],
      [t * b, 0, s * a],
      [s * a, t * b, 0],
    ]),
  )
const CUBE: Vec3[] = SIGNS.flatMap((x) => SIGNS.flatMap((y) => SIGNS.map((z): Vec3 => [x, y, z])))
/** The corners of a regular polygon level with the ground */
const ringOf = (n: number, r: number, z: number, from = 0): Vec3[] =>
  Array.from({ length: n }, (_, i) => {
    const a = from + (2 * Math.PI * i) / n
    return [r * Math.cos(a), r * Math.sin(a), z]
  })

function cornersOf(name: Exclude<SolidName, 'frame'>): Vec3[] {
  switch (name) {
    case 'tetrahedron':
      return CUBE.filter(([x, y, z]) => x * y * z > 0)
    case 'cube':
      return CUBE
    case 'octahedron':
      return SIGNS.flatMap((s): Vec3[] => [
        [s, 0, 0],
        [0, s, 0],
        [0, 0, s],
      ])
    case 'dodecahedron':
      return [...CUBE, ...cyclic(1 / PHI, PHI)]
    case 'icosahedron':
      return cyclic(1, PHI)
    case 'bipyramid':
      // Sides of 1: the tip of a tetrahedron is √(2/3) above its base
      return [
        ...ringOf(3, 1 / Math.sqrt(3), 0),
        ...SIGNS.map((s): Vec3 => [0, 0, s * Math.sqrt(2 / 3)]),
      ]
    case 'pyramid':
      return [...ringOf(4, 1, -0.45, Math.PI / 4), [0, 0, 0.9]]
    case 'prism':
      return SIGNS.flatMap((s) => ringOf(3, 0.8, 0.6 * s))
    case 'cut-cube':
      return [...CUBE.filter((p) => p.some((x) => x < 0)), [0, 1, 1], [1, 0, 1], [1, 1, 0]]
    case 'ball': {
      const tips = cyclic(1, PHI)
      return tips.flatMap((a) =>
        tips
          .filter((b) => Math.abs(norm(minus(a, b)) - 2) < NEAR)
          .map((b) => add(a, minus(b, a), 1 / 3)),
      )
    }
  }
}

function frame(): Polyhedron {
  const [outer, inner, thick] = [1, 0.5, 0.25]
  const square = (r: number, z: number) => ringOf(4, r * Math.SQRT2, z, Math.PI / 4)
  const corners = [
    ...square(outer, thick),
    ...square(inner, thick),
    ...square(outer, -thick),
    ...square(inner, -thick),
  ]
  const faces = [0, 1, 2, 3].flatMap((i) => {
    const j = (i + 1) % 4
    return [
      [i, j, 4 + j, 4 + i],
      [8 + j, 8 + i, 12 + i, 12 + j],
      [8 + i, 8 + j, j, i],
      [4 + i, 4 + j, 12 + j, 12 + i],
    ]
  })
  return { corners, faces, convex: false }
}

/** Those that would stand on a corner or an edge are turned to stand on a face */
const STOOD: readonly SolidName[] = ['tetrahedron', 'octahedron', 'dodecahedron', 'icosahedron']

const made = new Map<SolidName, Polyhedron>()
export function polyhedron(name: SolidName): Polyhedron {
  const known = made.get(name)
  if (known) return known
  const convex = name !== 'frame'
  const whole = convex ? undefined : frame()
  let corners = whole?.corners ?? cornersOf(name as Exclude<SolidName, 'frame'>)
  const faces = whole?.faces ?? facesOf(corners)
  if (STOOD.includes(name)) {
    const out = outOf(faces[0]!.map((i) => corners[i]!))
    const down: Vec3 = [0, 0, -1]
    const axis = cross(out, down)
    if (norm(axis) > NEAR) {
      const turn = turnAbout(unit(axis), Math.acos(Math.max(-1, Math.min(1, dot(out, down)))))
      corners = corners.map((p) => apply(turn, p))
    }
  }
  const reach = Math.max(...corners.map(norm))
  const solid = { corners: corners.map((p) => scaled(p, 1 / reach)), faces, convex }
  made.set(name, solid)
  return solid
}

/** Each side once, by its two corners */
export function edgesOf({ faces }: Polyhedron): [number, number][] {
  return faces.flatMap((f) =>
    f.flatMap((a, i): [number, number][] => {
      const b = f[(i + 1) % f.length]!
      return a < b ? [[a, b]] : []
    }),
  )
}

/** How many corners, sides and faces */
export const countOf = (name: SolidName, split = false): [number, number, number] => {
  const solid = split ? splitUp(polyhedron(name)) : polyhedron(name)
  return [solid.corners.length, edgesOf(solid).length, solid.faces.length]
}

/** The same solid with each face cut into triangles, from its first corner */
export function splitUp(solid: Polyhedron): Polyhedron {
  return {
    ...solid,
    faces: solid.faces.flatMap((f) => f.slice(2).map((c, i) => [f[0]!, f[i + 1]!, c])),
  }
}

/** The faces opened by a part of the way, 0 closed and 1 flat, each about a side it shares with the one it hangs from */
function opened({ corners, faces }: Polyhedron, part: number): Vec3[][] {
  const flat = faces.map((f) => f.map((i) => corners[i]!))
  const outs = flat.map(outOf)
  const base = outs.reduce((b, n, i) => (n[2] < outs[b]![2] - NEAR ? i : b), 0)
  /** What carries a point of each face to its place */
  const carried = new Map<number, (p: Vec3) => Vec3>([[base, (p) => p]])
  const queue = [base]
  for (let from = queue.shift(); from !== undefined; from = queue.shift()) {
    const parent = faces[from]!
    for (let k = 0; k < parent.length; k++) {
      const [a, b] = [parent[k]!, parent[(k + 1) % parent.length]!]
      const child = faces.findIndex((f) => f.some((x, i) => x === b && f[(i + 1) % f.length] === a))
      if (child < 0 || carried.has(child)) continue
      const [n, m] = [outs[child]!, outs[from]!]
      const axis = cross(n, m)
      const turn = turnAbout(unit(axis), part * Math.atan2(norm(axis), dot(n, m)))
      const hinge = corners[a]!
      const before = carried.get(from)!
      carried.set(child, (p) => before(add(hinge, apply(turn, minus(p, hinge)))))
      queue.push(child)
    }
  }
  return flat.map((f, i) => f.map(carried.get(i)!))
}

/** Pieces a blown-up edge is drawn by, and rows of points over a corner of a face */
const PIECES = 16
const ROWS = 6

const same = (a: Vec3, b: Vec3) => norm(minus(a, b)) < 1e-7

/** The sides of some faces, each drawn once */
function sidesOf(faces: readonly (readonly Vec3[])[]): [Vec3, Vec3][] {
  const out: [Vec3, Vec3][] = []
  for (const f of faces)
    f.forEach((a, i) => {
      const b = f[(i + 1) % f.length]!
      if (!out.some(([p, q]) => (same(p, a) && same(q, b)) || (same(p, b) && same(q, a))))
        out.push([a, b])
    })
  return out
}

function ballOf(faces: readonly (readonly Vec3[])[]) {
  const ps = faces.flat()
  const [low, high] = [Math.min, Math.max].map((f) =>
    [0, 1, 2].map((k) => f(...ps.map((p) => p[k]!))),
  ) as [number[], number[]]
  const middle = low.map((x, k) => (x + high[k]!) / 2) as unknown as Vec3
  return { middle, reach: Math.max(...ps.map((p) => norm(minus(p, middle)))) }
}

export interface Shown {
  /** How far it is opened, 0 to 1 */
  open?: number
  /** How far it is blown up, 0 to 1: at 1 all of it is on the sphere through its farthest corners */
  round?: number
  /** Its faces cut into triangles */
  split?: boolean
  /** How far its corners, sides and faces are taken from one another, each away from the middle */
  apart?: number
}

/** A solid with its middle in a place, its farthest corners at a distance from it */
export function bodyOf(name: SolidName, at: Vec3, size: number, shown: Shown = {}): Body {
  const whole = polyhedron(name)
  const solid = shown.split ? splitUp(whole) : whole
  const { open = 0, round = 0 } = shown
  const put = (p: Vec3) => add(at, p, size)
  const dark = name === 'ball' ? solid.faces.flatMap((f, i) => (f.length === 5 ? [i] : [])) : []
  if (open > 0) {
    const faces = opened(solid, open).map((f) => f.map(put))
    const edges = sidesOf(faces)
    const corners = edges.flat().filter((p, i, all) => all.findIndex((q) => same(p, q)) === i)
    return { corners, faces, edges, ...ballOf(faces), closed: false, dark }
  }
  const blown = (p: Vec3) => add(scaled(p, 1 - round), unit(p), round)
  const faces = solid.faces.map((f) => f.map((i) => put(blown(solid.corners[i]!))))
  const pairs = edgesOf(solid)
  const body: Body = {
    corners: solid.corners.map((p) => put(blown(p))),
    faces,
    edges: pairs.map(([a, b]) => [put(blown(solid.corners[a]!)), put(blown(solid.corners[b]!))]),
    middle: at,
    reach: size,
    closed: true,
    dark,
  }
  const { apart = 0 } = shown
  if (apart > 0) {
    // A corner is farther from the middle than a side, and a side than a face: they come away in this order
    const away = (ps: Vec3[]): Vec3[] => {
      const out = minus(mean(ps), at)
      return ps.map((p) => add(p, out, apart))
    }
    return {
      ...body,
      corners: body.corners.flatMap((p) => away([p])),
      edges: body.edges.map((e) => away(e) as [Vec3, Vec3]),
      faces: body.faces.map(away),
      reach: size * (1 + apart),
      closed: false,
      apart: true,
    }
  }
  if (!(round > 0)) return body
  const flat = solid.faces.map((f) => f.map((i) => solid.corners[i]!))
  const outs = flat.map(outOf)
  body.round = {
    edges: pairs.map(([a, b]) => {
      const sides = solid.faces.flatMap((f, i) =>
        f.includes(a) && f.includes(b) ? [outs[i]!] : [],
      )
      return Array.from({ length: PIECES + 1 }, (_, i) => {
        const p = add(solid.corners[a]!, minus(solid.corners[b]!, solid.corners[a]!), i / PIECES)
        const out = (n: Vec3) => add(scaled(n, 1 - round), unit(p), round)
        return { at: put(blown(p)), out: [out(sides[0]!), out(sides[1]!)] as [Vec3, Vec3] }
      })
    }),
    skin: flat.flatMap((f) => {
      const c = mean(f)
      return f.flatMap((p, i) => {
        const q = f[(i + 1) % f.length]!
        return Array.from({ length: ROWS + 1 }, (_, r) =>
          Array.from({ length: r + 1 }, (_, k) => {
            const edge = r === 0 ? c : add(p, minus(q, p), k / r)
            return put(blown(add(c, minus(edge, c), r / ROWS)))
          }),
        ).flat()
      })
    }),
  }
  return body
}

/** The angle of a regular polygon, in degrees */
export const angleOfRegular = (sides: number): number => ((sides - 2) * 180) / sides

/**
 * Regular polygons around one corner, with sides of a length: flat on the ground, or folded until
 * the first and the last touch, a part of the way. Where their angles make a whole turn or more
 * there is no room to fold, and they stay flat.
 */
export function fanOf(sides: number, count: number, at: Vec3, size: number, fold: number): Body {
  const angle = (angleOfRegular(sides) * Math.PI) / 180
  const free = count * angle < 2 * Math.PI - NEAR
  /** Between one side out of the corner and the next, seen from above */
  const step = free ? angle + fold * ((2 * Math.PI) / count - angle) : angle
  const lean = Math.min(1, Math.sin(angle / 2) / Math.sin(step / 2))
  const drop = Math.sqrt(1 - lean * lean)
  const ray = (i: number): Vec3 => [lean * Math.cos(i * step), lean * Math.sin(i * step), -drop]
  const faces = Array.from({ length: count }, (_, i) => {
    const x = ray(i)
    const y = unit(add(ray(i + 1), x, -dot(ray(i + 1), x)))
    let p: Vec3 = [0, 0, 0]
    return Array.from({ length: sides }, (_, k) => {
      const here = p
      const turned = (2 * Math.PI * k) / sides
      p = add(add(p, x, Math.cos(turned)), y, Math.sin(turned))
      return add(at, here, size)
    })
  })
  const edges = sidesOf(faces)
  return { corners: [at], faces, edges, ...ballOf(faces), closed: false, dark: [] }
}
