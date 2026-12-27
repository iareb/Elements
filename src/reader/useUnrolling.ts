// The place of the reader along the acts of a step, by hand or with the clock. A step opens
// complete, on its last act: whoever only reads the text sees the whole figure.

import { useEffect, useState } from 'react'
import { playedTo } from '../engine/lesson/acts.ts'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export interface Unrolling {
  at: number
  playing: boolean
  goTo: (at: number) => void
  toggle: () => void
}

/** `key` names the step; `last` is the number of its last act, undefined when it has none */
export function useUnrolling(key: string, last: number | undefined): Unrolling {
  const complete = { key, at: last ?? 0, from: undefined as number | undefined }
  const [run, setRun] = useState(complete)
  // Another step opens complete too
  const now = run.key === key ? run : complete
  if (now !== run) setRun(complete)

  const { from } = now
  useEffect(() => {
    if (from === undefined || last === undefined) return
    const leaps = still()
    let frame = 0
    let start: number | undefined
    const step = (time: number) => {
      start ??= time
      const at = playedTo(from, time - start, last, leaps)
      const over = at >= last
      setRun((r) => (r.key === key ? { ...r, at, from: over ? undefined : r.from } : r))
      if (!over) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [key, from, last])

  return {
    at: now.at,
    playing: from !== undefined,
    goTo: (at) => setRun({ key, at, from: undefined }),
    toggle: () =>
      setRun((r) => {
        if (r.from !== undefined) return { ...r, from: undefined }
        // From the end it begins again
        const start = r.at >= (last ?? 0) ? 0 : r.at
        return { key, at: start, from: start }
      }),
  }
}
