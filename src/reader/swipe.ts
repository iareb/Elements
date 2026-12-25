// What a finger on the text means, from how far it went. Pure arithmetic: useSwipe.ts listens.

/** Pixels before the direction of a finger can be told */
const TELLS = 4
/** Pixels that make a swipe */
const LONG = 60

export type Way = 'next' | 'previous'

/** Whether a finger goes sideways; undefined while it is too early to say */
export function sideways(dx: number, dy: number): boolean | undefined {
  return Math.hypot(dx, dy) < TELLS ? undefined : Math.abs(dx) > Math.abs(dy)
}

/** Where a finger that moved by this much wants to go: nowhere, if it moved little or slantwise */
export function wayOf(dx: number, dy: number): Way | undefined {
  if (Math.abs(dx) < LONG || Math.abs(dy) > Math.abs(dx) / 2) return undefined
  return dx < 0 ? 'next' : 'previous'
}
