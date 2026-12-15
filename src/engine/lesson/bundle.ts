// Loaded content in a form that JSON can carry: the Vite plugin (scripts/content-plugin.ts)
// loads and checks the content at build time and writes it this way into the bundle, so the
// browser gets data already checked, without zod or the YAML parser.

import type { Content, Language, Lesson } from './load.ts'
import type { TextBlock } from './textfile.ts'

export interface ContentBundle {
  sources: Content['sources']
  register: Content['register']
  references: Content['references']
  referenceTexts: Record<Language, [string, TextBlock][]>
  catalogue: Content['catalogue']
  catalogueTexts: Record<Language, [string, TextBlock][]>
  lessons: [
    string,
    {
      def: Lesson['def']
      texts: Record<Language, { title: string; blocks: [string, TextBlock][] }>
    },
  ][]
}

const mapValues = <K extends string, A, B>(record: Record<K, A>, f: (a: A) => B) =>
  Object.fromEntries(Object.entries(record).map(([k, v]) => [k, f(v as A)])) as Record<K, B>

export function toBundle(content: Content): ContentBundle {
  return {
    sources: content.sources,
    register: content.register,
    references: content.references,
    referenceTexts: mapValues(content.referenceTexts, (m) => [...m]),
    catalogue: content.catalogue,
    catalogueTexts: mapValues(content.catalogueTexts, (m) => [...m]),
    lessons: [...content.lessons].map(([id, l]) => [
      id,
      { def: l.def, texts: mapValues(l.texts, (t) => ({ title: t.title, blocks: [...t.blocks] })) },
    ]),
  }
}

export function fromBundle(bundle: ContentBundle): Content {
  return {
    sources: bundle.sources,
    register: bundle.register,
    references: bundle.references,
    referenceTexts: mapValues(bundle.referenceTexts, (entries) => new Map(entries)),
    catalogue: bundle.catalogue,
    catalogueTexts: mapValues(bundle.catalogueTexts, (entries) => new Map(entries)),
    lessons: new Map(
      bundle.lessons.map(([id, l]) => [
        id,
        {
          def: l.def,
          texts: mapValues(l.texts, (t) => ({ title: t.title, blocks: new Map(t.blocks) })),
        },
      ]),
    ),
  }
}
