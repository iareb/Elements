// The theme, light or dark. It follows the system until the reader picks the other one; picking
// the system's theme again goes back to following it, so there is no third state to explain.
// The choice is the data-theme attribute of <html>, which the palette's CSS reads
// (src/palette/palette.ts); index.html sets it from the saved choice before the first paint.

import { useSyncExternalStore } from 'react'
import type { Theme } from './palette/palette.ts'

const KEY = 'elements.theme'
const listeners = new Set<() => void>()

const media = () => matchMedia('(prefers-color-scheme: dark)')
const system = (): Theme => (media().matches ? 'dark' : 'light')

function current(): Theme {
  const chosen = document.documentElement.dataset.theme
  return chosen === 'light' || chosen === 'dark' ? chosen : system()
}

export function pickTheme(theme: Theme) {
  // Nothing to remember when it is the system's own
  const choice = theme === system() ? undefined : theme
  if (choice) document.documentElement.dataset.theme = choice
  else delete document.documentElement.dataset.theme
  try {
    if (choice) localStorage.setItem(KEY, choice)
    else localStorage.removeItem(KEY)
  } catch {
    // No storage: the choice lasts until the page is closed
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  const query = media()
  listeners.add(listener)
  query.addEventListener('change', listener)
  return () => {
    listeners.delete(listener)
    query.removeEventListener('change', listener)
  }
}

export const useTheme = () => useSyncExternalStore(subscribe, current)
