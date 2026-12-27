// A step that unrolls: a line of complete states, the acts, the last of which is the step itself.
// A place along it is a number: whole on an act, and between two of them on the way from one to
// the next. Pure: the clock is in the reader, the drawing in render/unroll.ts.

/** Where a place falls: on an act, or on the way into `to`, `t` of the way */
export function placeAmong(at: number, last: number): { to: number; t: number } {
  const p = Math.min(Math.max(at, 0), last)
  const to = Math.ceil(p)
  return { to, t: to === p ? 1 : p - (to - 1) }
}

/** The act next to a place, whichever way: from the middle of a way, one of its two ends */
export function nextAct(at: number, way: 1 | -1, last: number): number {
  const p = way > 0 ? Math.floor(at + 1e-9) + 1 : Math.ceil(at - 1e-9) - 1
  return Math.min(Math.max(p, 0), last)
}

/** The way from one act to the next, and the rest on it before going on, in milliseconds */
export const WAY = 1500
export const REST = 1100

/** Slow at both ends, as a hand moves */
const ease = (t: number) => (t < 0.5 ? 2 * t ** 2 : 1 - (-2 * t + 2) ** 2 / 2)

/**
 * Where the figure is some time after playing began from a place. Each act is held for a moment;
 * with `leaps`, for whoever prefers less motion, nothing is seen between one and the next.
 */
export function playedTo(from: number, elapsed: number, last: number, leaps = false): number {
  let at = Math.min(Math.max(from, 0), last)
  let left = elapsed
  // The first act is looked at too; from the middle of a way the movement goes on at once
  if (Number.isInteger(at)) {
    if (left < REST) return at
    left -= REST
  }
  while (at < last) {
    const to = Math.floor(at) + 1
    const way = WAY * (to - at)
    if (left < way) return leaps ? at : at + (to - at) * ease(left / way)
    left -= way
    at = to
    if (left < REST) return at
    left -= REST
  }
  return last
}
