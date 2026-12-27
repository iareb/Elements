// The names of the figure inside a text: "ABD ha la base BD" names a triangle and a segment of the
// scene. Each is found with the colour it has in the figure, so that the text can wear it and the
// reader can ask where it is. A name takes the colour of its class of equal things, or of the part
// the step tells apart (docs/design.md); any other has none.

import { kindsOf } from './scene.ts'
import type { SceneDef } from './schema.ts'
import { pointsOf, type VisualState } from './state.ts'

export interface NameInText {
  start: number
  end: number
  /**
   * What it stands for: one object of the scene, or more, when α is written in two angles or a
   * segment is drawn in two pieces. What
   * the scene does not have, but its points give, is called "segment:AE", "polygon:ABC"
   */
  objects: string[]
  /** The class it belongs to in this state */
  colour?: 1 | 2 | 3
  /** Or the part the state tells apart */
  part?: 1 | 2 | 3
}

/**
 * Capital letters alone; what is written in the figure, α, T₁ or a²; "quadrato su AB", which is a
 * square and not its side. Not the I of "I.4", nor what an apostrophe ties to a word, as in "C’è".
 */
const NAME =
  /(?<![\p{L}\p{N}.])(?:(?:quadrato su|square on) [A-Z]{2}|(?:[A-Z]′?){1,6}[₀-₉]?|[α-ω][₀-₉]?|[a-z]²)(?![\p{L}\p{N}²’'′]|\.\p{N})/gu

/** The letters of a name, each with its ′: A′B′ has two */
export const lettersOf = (name: string): string[] => name.match(/.′?/gu) ?? []

/** Words of one letter, which are written as capitals where a sentence begins: "A che cosa serve?" */
const WORDS = new Set(['A', 'E', 'I', 'O'])
const OPENS_SENTENCE = /(?:^|[.?!:»])[\s*]*$/u
/** Even there it is a name when others follow: "A e B rappresentano", "E, F e G", "A su D" */
const AMONG_NAMES = /^(?:,| e| ed| su| and| on| ?–) ?[A-Z](?![\p{L}’'])/u

/** What the words before three letters speak of: a triangle ABC, or an angle ABC */
const SPEAKS_OF = /(\p{L}*)ang(?:ol|le)\p{L}*|quadr\p{L}*/giu

/**
 * before: what comes before the text in its paragraph. has: whether the figure has an object now,
 * since a point where two lines may meet comes and goes
 */
export function namesIn(
  text: string,
  scene: SceneDef,
  state: VisualState,
  before = '',
  has: (object: string) => boolean = () => true,
): NameInText[] {
  const drawn = new Set(state.visible.filter(has))
  const kinds = kindsOf(scene)
  const names = Object.keys(scene.objects)
  const colours = new Map(
    state.classes.flatMap((c) => c.members.map((m) => [m, c.mark.count] as const)),
  )
  const isDrawn = (object: string) => {
    const points = pointsOf(scene, object)
    return drawn.has(object) || (points.length > 0 && points.every((p) => drawn.has(p)))
  }

  /**
   * A segment drawn in two pieces: BF, where F was found going on from B past E. On the sphere it
   * is also the only way to say which one is meant, when B and F are opposite (I.16)
   */
  const inPieces = ([from, to]: string[]): string[] | undefined => {
    const end = scene.objects[to!]
    if (!end || !('along' in end)) return undefined
    const { from: middle, direction } = end.along
    if (direction[0] !== from || direction[1] !== middle) return undefined
    const pieces = [
      [from, middle],
      [middle, to],
    ].map((ends) =>
      names.find(
        (n) =>
          kinds.get(n) === 'segment' &&
          drawn.has(n) &&
          ends.every((p) => pointsOf(scene, n).includes(p!)),
      ),
    )
    return pieces.every((p) => p !== undefined) ? pieces : undefined
  }

  /** By its own name, by what is written in it, or by its points: BA is AB, CELM a rectangle */
  const called = (written: string, said: string): string[] => {
    const labelled = Object.keys(state.labels).filter((n) => state.labels[n] === written)
    if (labelled.length) return labelled.filter(isDrawn)
    const letters = lettersOf(written)
    const given = letters.every((l) => kinds.get(l) === 'point' && drawn.has(l))
    const distinct = new Set(letters).size === letters.length
    const same = (points: string[]) =>
      points.length === letters.length && letters.every((l) => points.includes(l))
    const kindIs = (kind: string) => (n: string) =>
      kinds.get(n) === kind && same(pointsOf(scene, n))
    /** The one with this name, one that is drawn, any other, or one made of its points */
    const pick = (kind: string, fits = kindIs(kind)): string[] => {
      const found = names.filter(fits)
      const best =
        found.find((n) => n === written) ?? found.find((n) => drawn.has(n)) ?? found.find(isDrawn)
      if (best) return isDrawn(best) ? [best] : []
      return given && distinct ? [`${kind}:${written}`] : []
    }
    if (letters.length === 1) return drawn.has(written) ? [written] : []
    if (letters.length === 2) {
      if (names.includes(written) && kinds.get(written) !== 'segment')
        return isDrawn(written) ? [written] : []
      const line = names.find((n) => kindIs('line')(n) && drawn.has(n))
      if (names.some(kindIs('segment'))) return pick('segment')
      return line
        ? [line]
        : (inPieces(letters) ?? inPieces(letters.toReversed()) ?? pick('segment'))
    }
    if (letters.length === 3) {
      const last = [...said.matchAll(SPEAKS_OF)].at(-1)
      const marked = drawn.has(written) && kinds.get(written) === 'angle'
      // The vertex of an angle is the letter in the middle
      const angle = (n: string) => kindIs('angle')(n) && pointsOf(scene, n)[1] === letters[1]
      if (last ? /^angol|^angle/i.test(last[0]) : marked) return pick('angle', angle)
    }
    return pick('polygon')
  }

  return [...text.matchAll(NAME)].flatMap((m) => {
    let written = m[0]
    let start = m.index
    const end = start + written.length
    const said = before + text.slice(0, start)
    if (WORDS.has(written) && OPENS_SENTENCE.test(said) && !AMONG_NAMES.test(text.slice(end)))
      return []
    let objects: string[] = []
    if (written.includes(' ')) {
      // A scene calls the square on AB onAB; where it has none, only the side is named
      const side = written.slice(-2)
      if (names.includes(`on${side}`) && isDrawn(`on${side}`)) objects = [`on${side}`]
      else {
        written = side
        start = end - 2
      }
    }
    if (objects.length === 0) objects = called(written, said)
    if (objects.length === 0) return []
    // The pieces of a segment may be equal to each other: not to the whole
    const whole = objects.length === 1 || lettersOf(written).length !== 2
    const colour = whole && objects.map((o) => colours.get(o)).find((c) => c !== undefined)
    const part = whole && objects.map((o) => state.parts?.[o]).find((c) => c !== undefined)
    return [{ start, end, objects, ...(colour ? { colour } : part && { part }) }]
  })
}

/** The colour a part has in the figure: of its class of equal things, or of the part told apart */
export type Tint = Pick<NameInText, 'colour' | 'part'>

export function tintOf(state: VisualState, object: string): Tint {
  const colour = state.classes.find((c) => c.members.includes(object))?.mark.count
  const part = state.parts?.[object]
  return colour ? { colour } : part ? { part } : {}
}

/** The pieces of a formula written under the figure, "BC² : AB", each with the colour of its part */
export function tintsIn(
  formula: string,
  scene: SceneDef,
  state: VisualState,
): ({ text: string } & Tint)[] {
  // What is written beside a segment, "tan α", is its name as a whole
  const named = Object.keys(state.labels).find((n) => state.labels[n] === formula)
  if (named) return [{ text: formula, ...tintOf(state, named) }]
  const out: ({ text: string } & Tint)[] = []
  let last = 0
  // BC² is the side BC, as far as colour goes
  for (const n of namesIn(formula.replace(/(?<=[A-Z]{2})²/g, ' '), scene, state)) {
    if (!n.colour && !n.part) continue
    const end = formula[n.end] === '²' ? n.end + 1 : n.end
    if (n.start > last) out.push({ text: formula.slice(last, n.start) })
    out.push({
      text: formula.slice(n.start, end),
      ...(n.colour ? { colour: n.colour } : { part: n.part }),
    })
    last = end
  }
  if (last < formula.length) out.push({ text: formula.slice(last) })
  return out
}

/** The scene with what is pointed at, when only its points were there: "segment:AE" */
export function sceneWith(scene: SceneDef, objects: readonly string[]): SceneDef {
  const made = objects.flatMap((name) => {
    const [kind, letters] = name.split(':')
    return letters && !(name in scene.objects)
      ? [[name, { [kind!]: lettersOf(letters) }] as const]
      : []
  })
  return made.length === 0
    ? scene
    : {
        ...scene,
        objects: { ...scene.objects, ...Object.fromEntries(made) } as SceneDef['objects'],
      }
}

/** The same state with something pointed at: wider, on a halo, in the colour it already has */
export function pointingAt(state: VisualState, objects: readonly string[]): VisualState {
  return {
    ...state,
    visible: [...new Set([...state.visible, ...objects])],
    highlighted: [...objects],
    pointed: [...objects],
  }
}
