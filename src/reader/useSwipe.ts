// A finger that goes sideways on the text turns to the next section, or back. The browser takes
// a sideways gesture for itself, to scroll or to go back in history, and then says nothing more
// about it: the page has to claim it at its first move, which takes a listener that is not
// passive, and React's own are. touch-action on .text-pane does the rest.

import { useEffect, useRef, type RefObject } from 'react'
import { sideways, wayOf, type Way } from './swipe.ts'

/** Inside the pane, something that uses the same gesture: a row that scrolls, a slider */
function usesIt(target: EventTarget | null, pane: Element): boolean {
  for (let el = target as Element | null; el && el !== pane; el = el.parentElement) {
    if (el.matches('input, select, textarea')) return true
    if (el.scrollWidth > el.clientWidth && /auto|scroll/.test(getComputedStyle(el).overflowX))
      return true
  }
  return false
}

export function useSwipe(pane: RefObject<HTMLElement | null>, onSwipe: (way: Way) => void) {
  const latest = useRef(onSwipe)
  useEffect(() => {
    latest.current = onSwipe
  })
  useEffect(() => {
    const el = pane.current
    if (!el) return
    let start: { x: number; y: number; claimed: boolean } | undefined

    const onStart = (e: TouchEvent) => {
      const t = e.touches[0]!
      // Two fingers enlarge the page, and one moves it once it is enlarged
      const free = e.touches.length === 1 && (window.visualViewport?.scale ?? 1) < 1.01
      start =
        free && !usesIt(e.target, el) ? { x: t.clientX, y: t.clientY, claimed: false } : undefined
    }
    const onMove = (e: TouchEvent) => {
      if (!start) return
      const t = e.touches[0]!
      if (!start.claimed) {
        const side = sideways(t.clientX - start.x, t.clientY - start.y)
        if (side === undefined) return
        // Up or down: the text scrolls, whatever the finger does next
        if (!side || !e.cancelable) {
          start = undefined
          return
        }
        start.claimed = true
      }
      if (e.cancelable) e.preventDefault()
    }
    const onEnd = (e: TouchEvent) => {
      const from = start
      start = undefined
      const t = e.changedTouches[0]
      if (!from?.claimed || !t) return
      const way = wayOf(t.clientX - from.x, t.clientY - from.y)
      if (way) latest.current(way)
    }
    const onCancel = () => (start = undefined)

    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchmove', onMove, { passive: false })
    el.addEventListener('touchend', onEnd)
    el.addEventListener('touchcancel', onCancel)
    return () => {
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchmove', onMove)
      el.removeEventListener('touchend', onEnd)
      el.removeEventListener('touchcancel', onCancel)
    }
  }, [pane])
}
