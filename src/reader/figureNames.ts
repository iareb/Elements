import { createContext } from 'react'
import type { NameInText, Tint } from '../engine/lesson/names.ts'

/** What ties the names in a text to the figure beside it; without it, names are plain words */
export interface FigureNames {
  /** before: what comes before the text in its paragraph */
  find: (text: string, before: string) => NameInText[]
  /** The objects pointed at now */
  pointed?: readonly string[]
  /** Touched: it stays pointed at until it is touched again */
  onPick: (objects: readonly string[]) => void
  /** Under the mouse: only while it is there */
  onHover: (objects: readonly string[] | undefined) => void
}

/** The class that gives a name, or a measure, the colour its part has in the figure */
export const tintClass = ({ colour, part }: Tint) =>
  colour ? `in-class-${colour}` : part ? `in-part-${part}` : undefined

export const FigureNamesContext = createContext<FigureNames | undefined>(undefined)
