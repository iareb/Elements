// The stages of the path, as the home page, their own pages and the list of topics show them.

import { content } from './content.ts'
import { topicsOf } from './engine/lesson/topics.ts'
import { LANG } from './strings.ts'

export const stages = topicsOf(content, LANG)

export const stageOf = (theme: string) => stages.find((s) => s.theme === theme)

/** The stage a lesson stands in, written or to come */
export const stageWith = (id: string) => stages.find((s) => s.topics.some((t) => t.id === id))

const LEVELS = [1, 2, 3, 4]

/** The levels some lessons touch, in order: their sections' own, or those their cards promise */
export const levelsOf = (...ids: string[]) => {
  const levels = ids.flatMap(
    (id) =>
      content.lessons.get(id)?.def.sections.map((s): number => s.level) ??
      content.catalogue.cards[id]?.levels ??
      [],
  )
  return LEVELS.filter((l) => levels.includes(l))
}
