// The reader's progress in localStorage, as React state. With no storage (a private window may
// refuse it) everything still works until the page is closed.

import { useSyncExternalStore } from 'react'
import { EMPTY, parseProgress, writeProgress, type Progress } from './progress.ts'

const KEY = 'elements.progress'
const listeners = new Set<() => void>()

function read(): Progress {
  try {
    const saved = localStorage.getItem(KEY)
    return (saved && parseProgress(saved)) || EMPTY
  } catch {
    return EMPTY
  }
}

let current = read()

export function updateProgress(change: (p: Progress) => Progress) {
  const next = change(current)
  if (next === current) return
  current = next
  try {
    localStorage.setItem(KEY, writeProgress(next))
  } catch {
    // No storage: kept in memory
  }
  listeners.forEach((l) => l())
}

// Another tab changed it: the two stay the same, so neither writes over the other
window.addEventListener('storage', (e) => {
  if (e.key !== KEY && e.key !== null) return
  current = read()
  listeners.forEach((l) => l())
})

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export const useProgress = () => useSyncExternalStore(subscribe, () => current)
