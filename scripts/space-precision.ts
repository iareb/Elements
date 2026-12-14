// Spike space-contract: how precise is the hyperbolic plane far from the centre of the disk?
// The same equilateral triangle of side 1 is moved to distance R from the centre and
// measured again, with its points kept two ways:
//   hyperboloid: as in src/engine/space/curved.ts, moved by a Lorentz matrix;
//   disk:        Poincaré disk coordinates, moved by a Möbius map, measured with the
//                disk's own formulas.
// Then drift over many drags, and the time of the main operations.

import { seededRandom } from '../src/engine/random.ts'
import { hyperbolic, sphere } from '../src/engine/space/curved.ts'
import { euclidean } from '../src/engine/space/euclidean.ts'
import { circleThrough, type Space } from '../src/engine/space/space.ts'
import type { Vec3 } from '../src/engine/space/vec3.ts'

// The exact triangle: side 1, each angle α with cos α = cosh 1 / (cosh 1 + 1)
const ALPHA = Math.acos(Math.cosh(1) / (Math.cosh(1) + 1))
const PHI = 0.7 // a turn first, so the triangle is not aligned with the axes

// --- hyperboloid
const o: Vec3 = [0, 0, 1]
const triangleH: Vec3[] = [
  o,
  [Math.sinh(1), 0, Math.cosh(1)],
  [Math.sinh(1) * Math.cos(ALPHA), Math.sinh(1) * Math.sin(ALPHA), Math.cosh(1)],
]
function measureH(r: number) {
  const m = hyperbolic.rotation(o, PHI)
  const t = hyperbolic.translation(o, [Math.sinh(r), 0, Math.cosh(r)])
  const [a, b, c] = triangleH.map((p) => hyperbolic.apply(t, hyperbolic.apply(m, p))) as [
    Vec3,
    Vec3,
    Vec3,
  ]
  const sides = [hyperbolic.distance(a, b), hyperbolic.distance(b, c), hyperbolic.distance(c, a)]
  const sum = hyperbolic.angle(a, b, c) + hyperbolic.angle(b, c, a) + hyperbolic.angle(c, a, b)
  // I.1 built out there: C from the two circles through A and B
  const [c1] = hyperbolic.meet(circleThrough(hyperbolic, a, b), circleThrough(hyperbolic, b, a))
  const i1 = c1
    ? Math.max(Math.abs(hyperbolic.distance(a, c1) - 1), Math.abs(hyperbolic.distance(b, c1) - 1))
    : Number.NaN
  return {
    side: Math.max(...sides.map((s) => Math.abs(s - 1))),
    sum: Math.abs(sum - 3 * ALPHA),
    i1,
  }
}

// --- disk, with complex numbers as [re, im]
type Z = [number, number]
const mul = (a: Z, b: Z): Z => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]
const div = (a: Z, b: Z): Z => {
  const n = b[0] * b[0] + b[1] * b[1]
  return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]
}
const conj = (a: Z): Z => [a[0], -a[1]]
/** (w − z) / (1 − z̄ w): w seen from z, with z moved to the centre */
const fromZ = (z: Z, w: Z): Z => {
  const zw = mul(conj(z), w)
  return div([w[0] - z[0], w[1] - z[1]], [1 - zw[0], -zw[1]])
}
const distD = (z: Z, w: Z) => 2 * Math.atanh(Math.hypot(...fromZ(z, w)))
const angleD = (v: Z, a: Z, b: Z) => {
  const [p, q] = [fromZ(v, a), fromZ(v, b)]
  return Math.abs(Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1]))
}
const h = Math.tanh(0.5)
const triangleD: Z[] = [
  [0, 0],
  [h, 0],
  [h * Math.cos(ALPHA), h * Math.sin(ALPHA)],
]
function measureD(r: number) {
  const p = Math.tanh(r / 2)
  const turn: Z = [Math.cos(PHI), Math.sin(PHI)]
  const moved = triangleD.map((z) => {
    const w = mul(z, turn)
    return div([w[0] + p, w[1]], [1 + p * w[0], p * w[1]])
  }) as [Z, Z, Z]
  const [a, b, c] = moved
  const sides = [distD(a, b), distD(b, c), distD(c, a)]
  const sum = angleD(a, b, c) + angleD(b, c, a) + angleD(c, a, b)
  return {
    side: Math.max(...sides.map((s) => Math.abs(s - 1))),
    sum: Math.abs(sum - 3 * ALPHA),
    gap: 1 - Math.max(...moved.map((z) => Math.hypot(...z))),
  }
}

const e = (x: number) => (Number.isFinite(x) ? x.toExponential(1) : String(x))
console.log(
  '| R | 1 − |z| in the disk | hyperboloid: side | hyperboloid: angle sum | hyperboloid: I.1 | disk: side | disk: angle sum |',
)
console.log('| --- | --- | --- | --- | --- | --- | --- |')
for (const r of [1, 3, 5, 7, 10, 15, 20, 25, 30, 35, 40]) {
  const H = measureH(r)
  const D = measureD(r)
  console.log(
    `| ${r} | ${e(D.gap)} | ${e(H.side)} | ${e(H.sum)} | ${e(H.i1)} | ${e(D.side)} | ${e(D.sum)} |`,
  )
}

// --- drift: a triangle dragged 10,000 times by small steps
function drift<P>(space: Space<P>, start: P[]) {
  const next = seededRandom(8)
  let pts = start
  const before = [space.distance(pts[0]!, pts[1]!), space.distance(pts[1]!, pts[2]!)]
  let far = 0
  for (let i = 0; i < 10_000; i++) {
    const step = space.translation(pts[0]!, space.along(pts[0]!, space.random(next), 0.05))
    pts = pts.map((x) => space.apply(step, x))
    far = Math.max(far, space.distance(space.fromScene([0, 0]), pts[0]!))
  }
  const after = [space.distance(pts[0]!, pts[1]!), space.distance(pts[1]!, pts[2]!)]
  return { error: Math.max(...after.map((x, i) => Math.abs(x - before[i]!))), far }
}
const hDrift = drift(hyperbolic, triangleH)
const sDrift = drift(sphere, [
  sphere.fromScene([0, 0]),
  sphere.fromScene([0, 40]),
  sphere.fromScene([40, 20]),
])
console.log(
  `\nDrift after 10,000 drags: hyperbolic ${e(hDrift.error)} (farthest R = ${hDrift.far.toFixed(1)}), sphere ${e(sDrift.error)}`,
)

// --- time
function time<P>(name: string, space: Space<P>) {
  const next = seededRandom(9)
  const pts = Array.from({ length: 1000 }, () => space.random(next))
  const n = 100_000
  let t0 = performance.now()
  for (let i = 0; i < n; i++) {
    const a = pts[i % 1000]!
    const b = pts[(i * 7 + 1) % 1000]!
    space.meet(circleThrough(space, a, b), circleThrough(space, b, a))
  }
  const meet = ((performance.now() - t0) * 1000) / n
  t0 = performance.now()
  for (let i = 0; i < n; i++)
    space.angle(pts[i % 1000]!, pts[(i * 7 + 1) % 1000]!, pts[(i * 13 + 2) % 1000]!)
  const angle = ((performance.now() - t0) * 1000) / n
  console.log(`| ${name} | ${meet.toFixed(2)} µs | ${angle.toFixed(2)} µs |`)
}
console.log('\n| Space | I.1: two circles and where they meet | one angle |\n| --- | --- | --- |')
time('plane', euclidean)
time('sphere', sphere)
time('hyperbolic', hyperbolic)
