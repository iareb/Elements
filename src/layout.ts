// How a lesson is laid out: the reader's choice, kept in the browser. The bar and the panel of
// the topics both offer it, so it lives outside them.

import { useSyncExternalStore } from 'react'
import { strings } from './strings.ts'

export type Layout = keyof typeof strings.layouts

const KEY = 'elements.layout'
const listeners = new Set<() => void>()

function saved(): Layout {
  try {
    const value = localStorage.getItem(KEY)
    if (value && Object.hasOwn(strings.layouts, value)) return value as Layout
  } catch {
    // No storage: the layout every reader starts with
  }
  return 'side'
}

let layout: Layout | undefined
const current = () => (layout ??= saved())

export function pickLayout(next: Layout) {
  layout = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // No storage: the choice lasts until the page is closed
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useLayout = () => useSyncExternalStore(subscribe, current)
