// How a thing gets from one place to another between two states. A figure that keeps its shape
// moves as a sheet of paper would: it slides and turns, or it is folded over. Pure, and generic
// in the space. The states are complete without it: nothing is proved by a movement.

import type { Space } from '../space/space.ts'
import { withMoved, type Figure, type Value } from './scene.ts'
import type { SceneDef } from './schema.ts'

const NEAR = 1e-7

/**
 * The movement that takes some points to as many others, as a function of time from 0 to 1. When
 * the two figures are the same one moved, every moment is too: it slides along the way of one of
 * its points while it turns about it, or only turns when a point stays where it is. A figure
 * turned over is folded: every point goes straight to its place, as a page seen from above.
 */
export function movement<P>(
  space: Space<P>,
  from: readonly P[],
  to: readonly P[],
): (t: number) => P[] {
  // In space every point goes straight to its place
  if (space.carry) return (t) => from.map((p, i) => space.along(p, to[i]!, t))
  const still = from.findIndex((p, i) => space.distance(p, to[i]!) < NEAR)
  const pivot = Math.max(still, 0)
  const [p0, q0] = [from[pivot]!, to[pivot]!]
  const other = from.findIndex((p) => space.distance(p0, p) > NEAR)
  let angle = 0
  if (other >= 0 && space.distance(q0, to[other]!) > NEAR) {
    const carried = space.apply(space.translation(p0, q0), from[other]!)
    const left = space.side(q0, carried, to[other]!) >= 0
    angle = space.angle(q0, carried, to[other]!) * (left ? 1 : -1)
  }
  const rigid = (t: number): P[] => {
    const p = space.distance(p0, q0) < NEAR ? p0 : space.along(p0, q0, t)
    const slide = space.translation(p0, p)
    const turn = space.rotation(p, t * angle)
    return from.map((x) => space.apply(turn, space.apply(slide, x)))
  }
  if (rigid(1).every((p, i) => space.distance(p, to[i]!) < 1e-6)) return rigid
  return (t) => {
    const s = (1 - Math.cos(Math.PI * t)) / 2
    return from.map((p, i) => (space.distance(p, to[i]!) < NEAR ? p : space.along(p, to[i]!, s)))
  }
}

/** What moves into a state: points and angles, each from where another is */
export interface Arrival {
  points: Record<string, string>
  angles: Record<string, string>
  /** The objects it comes from: between two acts they go as soon as it leaves */
  from?: string[]
}

/** The figure on its way into a state, at a time from 0 (all where it comes from) to 1 (in place) */
export function arriving<P>(
  space: Space<P>,
  scene: SceneDef,
  figure: Figure<P>,
  arrival: Arrival,
): (t: number) => Figure<P> {
  const pointOf = (name: string): P | undefined => {
    const v = figure.get(name)
    return v?.kind === 'point' ? v.at : undefined
  }
  const pairs = Object.entries(arrival.points).flatMap(([target, source]) => {
    const [to, from] = [pointOf(target), pointOf(source)]
    return to === undefined || from === undefined ? [] : [{ target, from, to }]
  })
  const body =
    pairs.length > 0
      ? movement(
          space,
          pairs.map((p) => p.from),
          pairs.map((p) => p.to),
        )
      : undefined

  const angles = Object.entries(arrival.angles).flatMap(([target, source]) => {
    const [to, from] = [figure.get(target), figure.get(source)]
    if (to?.kind !== 'angle' || from?.kind !== 'angle') return []
    // Only the opening matters, not how long the sides are: the same short arms on both
    const arm = (v: P, p: P) => space.along(v, p, 0.1 / space.distance(v, p))
    const start = [from.vertex, arm(from.vertex, from.from), arm(from.vertex, from.to)]
    const ends = [arm(to.vertex, to.from), arm(to.vertex, to.to)]
    const turnsLeft = (v: P, [a, b]: P[]) => space.side(v, a!, b!) >= 0
    // The side that was first stays first as the angle goes round
    if (turnsLeft(from.vertex, start.slice(1)) !== turnsLeft(to.vertex, ends)) ends.reverse()
    return [{ target, value: to, at: movement(space, start, [to.vertex, ...ends]) }]
  })

  return (t) => {
    if (t >= 1) return figure
    const moved = new Map<string, Value<P>>()
    body?.(t).forEach((at, i) => moved.set(pairs[i]!.target, { kind: 'point', at }))
    for (const a of angles) {
      const [vertex, from, to] = a.at(t) as [P, P, P]
      moved.set(a.target, { ...a.value, vertex, from, to })
    }
    return withMoved(space, scene, figure, moved)
  }
}
