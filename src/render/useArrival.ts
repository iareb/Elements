// Plays the movement into a state, once each time the state opens, and again when asked. The
// figure is complete without it: a reader who prefers less motion sees it in place at once.

import { useEffect, useState } from 'react'

const DURATION = 1100

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Slow at both ends, as a hand moves a sheet of paper */
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

export interface Play {
  /** From 0, all where it comes from, to 1, in place */
  t: number
  /** Undefined when nothing moves here, or the reader prefers no motion */
  replay?: () => void
  stop: () => void
}

/** `key` names the state; undefined when nothing moves into it */
export function useArrival(key: string | undefined): Play {
  const [run, setRun] = useState({ key, n: 0, t: key === undefined || still() ? 1 : 0 })
  // Another state: its first drawing is already the start of its movement
  if (run.key !== key) setRun({ key, n: run.n + 1, t: key === undefined || still() ? 1 : 0 })

  const { n } = run
  const moving = run.t < 1
  useEffect(() => {
    if (!moving) return
    let frame = 0
    let start: number | undefined
    const step = (now: number) => {
      start ??= now
      const t = Math.min(1, (now - start) / DURATION)
      setRun((r) => (r.n === n && r.t < 1 ? { ...r, t } : r))
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [n, moving])

  return {
    t: ease(run.t),
    replay:
      key === undefined || still() ? undefined : () => setRun((r) => ({ ...r, n: r.n + 1, t: 0 })),
    stop: () => setRun((r) => (r.t < 1 ? { ...r, t: 1 } : r)),
  }
}
