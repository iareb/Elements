// The contract every space keeps: the plane (M1), the sphere and the hyperbolic plane (M2).
// Settled by the space-contract spike (docs/spikes/space-contract.md).
// A lesson says "the circle with centre A through B" or "where cA meets cB"; the space
// decides how to compute it, and a renderer decides how to draw it.

import type { Mat3, Vec3 } from './vec3.ts'

export type SpaceKind = 'euclidean' | 'spherical' | 'hyperbolic'

/** A line (the whole geodesic through a and b), a circle or, in the hyperbolic plane, the section by any plane ⟨p, normal⟩ = level: a horocycle, an equidistant (ideal.ts). */
export type Curve<P> =
  | { readonly kind: 'line'; readonly a: P; readonly b: P }
  | { readonly kind: 'circle'; readonly center: P; readonly radius: number }
  | { readonly kind: 'section'; readonly normal: Vec3; readonly level: number }

export interface Space<P> {
  readonly kind: SpaceKind
  /** Gaussian curvature */
  readonly curvature: 0 | 1 | -1

  /**
   * From the coordinates a lesson writes: plane [x, y]; hyperbolic plane [x, y] in the
   * Poincaré disk, x² + y² < 1; sphere [latitude, longitude] in degrees; space [x, y, z].
   */
  fromScene(at: readonly [number, number, number?]): P
  toScene(p: P): [number, number]
  /** Where to draw: plane and disk [x, y]; sphere [x, y, z] on the unit sphere. */
  project(p: P): readonly number[]

  distance(a: P, b: P): number
  /**
   * The point of the geodesic from a through b at t times the distance ab: 0 gives a,
   * 1 gives b, beyond 1 the segment is extended (Postulate 2). On the sphere the
   * geodesic closes on itself after 2π.
   */
  along(a: P, b: P, t: number): P
  /** The angle a-vertex-b in radians, in [0, π]; NaN when a or b is the vertex. */
  angle(vertex: P, a: P, b: P): number
  /** Positive when p is to the left of the geodesic from a to b, negative to the right. */
  side(a: P, b: P, p: P): number
  /** The area of the triangle abc (on the sphere, of the triangle with sides shorter than π). */
  area(a: P, b: P, c: P): number
  /**
   * Where two curves meet. Two circles: the first point is to the left of the direction
   * from the first centre to the second. With a line: in order along the first line,
   * from a toward b. Tangent curves give one point, curves that do not meet none.
   */
  meet(c1: Curve<P>, c2: Curve<P>): P[]

  /**
   * In space only, where no 3×3 matrix moves a figure: a point carried by the slide that takes
   * one place to another
   */
  carry?(p: P, from: P, to: P): P

  /** Isometries are 3×3 matrices: homogeneous in the plane, orthogonal on the sphere, Lorentz transformations on the hyperboloid. */
  apply(m: Mat3, p: P): P
  /** The half-turn about a point. */
  halfTurn(center: P): Mat3
  /** Slides the space along the geodesic from one point to another, so that from goes to to. */
  translation(from: P, to: P): Mat3
  /** Turns the space about a point; a positive angle turns to the left (counterclockwise). */
  rotation(center: P, angle: number): Mat3
  /** Reflects the space in the line through a and b. */
  reflection(a: P, b: P): Mat3

  /** A random point where lessons draw: a square of side 20, the whole sphere, the disk up to radius 0.9. */
  random(next: () => number): P
}

export const line = <P>(a: P, b: P): Curve<P> => ({ kind: 'line', a, b })

/** The circle with the given centre through a point (Postulate 3). */
export const circleThrough = <P>(space: Space<P>, center: P, through: P): Curve<P> => ({
  kind: 'circle',
  center,
  radius: space.distance(center, through),
})
