// Following the address: the current route as React state, and moving to another one.

import { useSyncExternalStore } from 'react'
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
  if (replace) window.history.replaceState(null, '', href)
  else window.location.hash = href.slice(1)
  if (replace) window.dispatchEvent(new HashChangeEvent('hashchange'))
}
