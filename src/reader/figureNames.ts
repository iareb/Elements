import { createContext } from 'react'
import type { NameInText } from '../engine/lesson/names.ts'

/** What ties the names in a text to the figure beside it; without it, names are plain words */
export interface FigureNames {
  find: (text: string) => NameInText[]
  /** The object pointed at now */
  pointed?: string
  /** Touched: it stays pointed at until it is touched again */
  onPick: (object: string) => void
  /** Under the mouse: only while it is there */
  onHover: (object: string | undefined) => void
}

export const FigureNamesContext = createContext<FigureNames | undefined>(undefined)
