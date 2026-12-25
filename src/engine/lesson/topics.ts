// The list of topics: every lesson of the path under its stage, to browse or to filter by name.

import { pathOf, type PathItem } from './graph.ts'
import type { Content, Lesson } from './load.ts'
import type { Language } from './schema.ts'
import { normalize } from './state.ts'

export interface Topic extends PathItem {
  title: string
  /** The proposition it treats, as a step names it: I.47 */
  euclid: string
}

export interface TopicStage {
  theme: string
  title: string
  topics: Topic[]
}

export function topicsOf(content: Content, lang: Language): TopicStage[] {
  const texts = content.catalogueTexts[lang]
  return pathOf(content).map(({ theme, items }) => ({
    theme,
    title: texts.get(`theme ${theme}`)?.fields.title ?? '',
    topics: items.map((item) => {
      const lesson = content.lessons.get(item.id)
      const ref = lesson?.def.euclid
      return {
        ...item,
        title: lesson?.texts[lang].title ?? texts.get(`card ${item.id}`)?.fields.title ?? item.id,
        euclid: ref ? (content.references[ref]?.label[lang] ?? '') : '',
      }
    }),
  }))
}

/**
 * The stages with only the lessons that match: by a part of the title, or by the beginning of
 * the proposition's number. A stage whose own name matches keeps all its lessons.
 */
export function filterTopics(stages: TopicStage[], query: string): TopicStage[] {
  const q = normalize(query)
  if (!q) return stages
  return stages
    .map((stage) =>
      normalize(stage.title).includes(q)
        ? stage
        : {
            ...stage,
            topics: stage.topics.filter(
              (t) => normalize(t.title).includes(q) || normalize(t.euclid).startsWith(q),
            ),
          },
    )
    .filter((stage) => stage.topics.length > 0)
}

/** Whether every section of a lesson was opened */
export const seenWhole = (lesson: Lesson, visited: readonly string[]) =>
  lesson.def.sections.every((s) => visited.includes(`${lesson.def.id}/${s.id}`))

/** The first lesson on the path not seen whole: where to go on */
export const nextOnPath = (
  content: Content,
  stages: readonly TopicStage[],
  visited: readonly string[],
) =>
  stages
    .flatMap((s) => s.topics)
    .find((t) => t.written && !seenWhole(content.lessons.get(t.id)!, visited))?.id
