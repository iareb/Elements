// The names of the figure inside a text: "ABD ha la base BD" names a triangle and a segment of the
// scene. Each is found with the colour it has in the figure, so that the text can wear it and the
// reader can ask where it is. Colour means equality (docs/design.md): a name takes the colour of
// its class, and one that belongs to no class has none.

import type { SceneDef } from './schema.ts'
import { pointsOf, type VisualState } from './state.ts'

export interface NameInText {
  start: number
  end: number
  /** The object of the scene it stands for */
  object: string
  /** The class it belongs to in this state */
  colour?: 1 | 2 | 3
}

/**
 * Capital letters alone, an area written as a square (a²), or "quadrato su AB", which is a square
 * and not its side. Not the I of "I.4", nor what an apostrophe ties to a word, as in "C’è".
 */
const NAME =
  /(?<![\p{L}\p{N}.])(?:(?:quadrato su|square on) [A-Z]{2}|[A-Z]{1,6}|[a-z]²)(?![\p{L}\p{N}²’']|\.\p{N})/gu

/** Words of one letter, which are written as capitals where a sentence begins: "A che cosa serve?" */
const WORDS = new Set(['A', 'E', 'I', 'O'])
const OPENS_SENTENCE = /(?:^|[.?!:»])\s*$/u

export function namesIn(text: string, scene: SceneDef, state: VisualState): NameInText[] {
  const drawn = new Set(state.visible)
  const colours = new Map(
    state.classes.flatMap((c) => c.members.map((m) => [m, c.mark.count] as const)),
  )
  return [...text.matchAll(NAME)].flatMap((m) => {
    const written = m[0]
    if (WORDS.has(written) && OPENS_SENTENCE.test(text.slice(0, m.index))) return []
    const object = objectCalled(written, scene, state)
    if (!object) return []
    // Only what the reader has in front: it is drawn, or all its points are
    const points = pointsOf(scene, object)
    if (!drawn.has(object) && !(points.length && points.every((p) => drawn.has(p)))) return []
    const colour = colours.get(object)
    return [{ start: m.index, end: m.index + written.length, object, ...(colour && { colour }) }]
  })
}

/** By its own name, by what is written in it, or by its points: BA is the segment AB, CELM a rectangle */
function objectCalled(written: string, scene: SceneDef, state: VisualState): string | undefined {
  if (written in scene.points || written in scene.objects) return written
  if (written.endsWith('²'))
    return Object.keys(state.labels).find((name) => state.labels[name] === written)
  // A scene calls the square on AB onAB; where it has none, the words stay words
  const square = / ([A-Z]{2})$/.exec(written)
  if (square) return `on${square[1]}` in scene.objects ? `on${square[1]}` : undefined
  const letters = [...written]
  if (letters.length < 2) return undefined
  const names = Object.keys(scene.objects)
  const same = (points: string[]) =>
    points.length === letters.length && letters.every((l) => points.includes(l))
  return (
    names.find((n) => !('angle' in scene.objects[n]!) && same(pointsOf(scene, n))) ??
    // The vertex of an angle is the letter in the middle
    names.find((n) => {
      const def = scene.objects[n]!
      return 'angle' in def && same(def.angle) && def.angle[1] === letters[1]
    })
  )
}

/** The same state with one object pointed at: wider, on a halo, in the colour it already has */
export function pointingAt(state: VisualState, object: string): VisualState {
  return {
    ...state,
    visible: state.visible.includes(object) ? state.visible : [...state.visible, object],
    highlighted: [object],
    pointed: object,
  }
}
