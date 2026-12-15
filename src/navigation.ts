// Following the address: the current route as React state, and moving to another one.

import { useLayoutEffect, useSyncExternalStore } from 'react'
import { hrefOf, parseRoute, type Route } from './route.ts'

const subscribe = (notify: () => void) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

export function useRoute(): Route {
  return parseRoute(useSyncExternalStore(subscribe, () => window.location.hash))
}

/** Changes the address; `replace` for typing in a search box, so each letter is not a history entry. */
export function go(route: Route, replace = false) {
  const href = hrefOf(route)
  if (replace) window.history.replaceState(window.history.state, '', href)
  else window.location.hash = href.slice(1)
  if (replace) window.dispatchEvent(new HashChangeEvent('hashchange'))
}

/** How far each page was scrolled, by the number its history entry was given */
const scrolled = new Map<number, number>()
let entry = 0

const numberOf = (state: unknown) =>
  typeof state === 'object' && state !== null && 'entry' in state ? Number(state.entry) : undefined

/**
 * A page opened by a link starts from its top; Back finds it where it was left, so a long list
 * is not lost by opening one of its entries. The browser cannot do it alone: it restores the
 * position before the old page is drawn again.
 */
export function useScrollMemory() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    const known = numberOf(window.history.state)
    if (known !== undefined && known === entry) return // the same page, as while typing a search
    if (known !== undefined) entry = known
    else {
      entry = Date.now()
      window.history.replaceState({ entry }, '')
    }
    window.scrollTo({ top: scrolled.get(entry) ?? 0 })
  }, [hash])
  useLayoutEffect(() => {
    const onScroll = () => {
      // While the address has changed and the page has not, the position belongs to neither
      if (numberOf(window.history.state) === entry) scrolled.set(entry, window.scrollY)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}
