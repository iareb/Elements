// What the reader needs from loaded content: the complete visual state of a section or a
// step, stable addresses, and the lookup of definitions and statements ("Consulta").

import { kindsOf } from './scene.ts'
import type { Content, Language, Lesson } from './load.ts'
import type { Citation, SceneDef, SectionDef, StepDef } from './schema.ts'

export interface Mark {
  kind: 'tick' | 'arc'
  count: 1 | 2 | 3
}

export interface VisualState {
  scene: string
  /** Every object drawn, in the scene's order: what a step shows, plus what its marks and highlights need */
  visible: string[]
  highlighted: string[]
  classes: { members: string[]; mark: Mark }[]
  roles: Record<string, 'given' | 'constructed' | 'auxiliary' | 'conclusion'>
}

/** The full state of a section (or of one of its steps) on one of its scenes. Nothing is inherited from earlier steps. */
export function visualState(
  lesson: Lesson,
  section: SectionDef,
  step?: StepDef,
  sceneName?: string,
): VisualState | undefined {
  const name = sceneName ?? section.scene ?? section.scenes?.[0]
  const scene = name ? lesson.def.scenes?.[name] : undefined
  const source = step ?? section
  if (!name || !scene || !source.show) return undefined

  const wanted = new Set<string>([
    ...source.show,
    ...(source.highlight ?? []),
    ...(source.equal ?? []).flat(),
  ])
  // A segment, an angle or a polygon brings its points with it
  for (const n of [...wanted]) for (const p of pointsOf(scene, n)) wanted.add(p)
  const order = [...Object.keys(scene.points), ...Object.keys(scene.objects)]

  const kinds = kindsOf(scene)
  const perKind = { tick: 0, arc: 0 }
  const classes = (source.equal ?? []).map((members) => {
    const kind: Mark['kind'] = kinds.get(members[0]!) === 'angle' ? 'arc' : 'tick'
    perKind[kind] += 1
    return { members, mark: { kind, count: perKind[kind] as 1 | 2 | 3 } }
  })

  const roles: VisualState['roles'] = {}
  for (const n of wanted)
    roles[n] = scene.objects[n]?.role ?? (n in scene.points ? 'given' : 'constructed')

  return {
    scene: name,
    visible: order.filter((n) => wanted.has(n)),
    highlighted: source.highlight ?? [],
    classes,
    roles,
  }
}

function pointsOf(scene: SceneDef, name: string): string[] {
  const def = scene.objects[name]
  if (!def) return []
  if ('segment' in def) return def.segment
  if ('angle' in def) return def.angle
  if ('polygon' in def) return def.polygon
  return []
}

export interface Address {
  lesson: string
  section: string
  step?: string
}

/** "i32/proof/parallel" → its lesson, section and step, or undefined if any part does not exist. */
export function resolveAddress(content: Content, address: string) {
  const [lessonId, sectionId, stepId, ...extra] = address.split('/')
  if (!lessonId || extra.length > 0) return undefined
  const lesson = content.lessons.get(lessonId)
  if (!lesson) return undefined
  const section = sectionId
    ? lesson.def.sections.find((s) => s.id === sectionId)
    : lesson.def.sections[0]
  if (!section) return undefined
  const step = stepId ? section.steps?.find((s) => s.id === stepId) : undefined
  if (stepId && !step) return undefined
  return { lesson, section, step }
}

export function addressOf(a: Address): string {
  return [a.lesson, a.section, a.step].filter(Boolean).join('/')
}

export interface LookupResult {
  title: string
  text: string
  address: string
  /** For a reference without a lesson yet: no address to open, only its text */
  kind: 'entry' | 'reference'
}

/** Looks up a definition or a statement by term, synonym or proposition number. */
export function lookup(content: Content, query: string, lang: Language): LookupResult[] {
  const q = normalize(query)
  if (q === '') return []
  const results: LookupResult[] = []
  for (const lesson of content.lessons.values()) {
    for (const entry of lesson.def.entries) {
      const block = lesson.texts[lang].blocks.get(`entry ${entry.id}`)
      if (!block) continue
      const terms = [block.fields.title ?? '', ...(block.fields.search ?? '').split(';')].map(
        normalize,
      )
      if (terms.some((t) => t.includes(q)))
        results.push({
          title: block.fields.title ?? '',
          text: block.body,
          address: addressOf({ lesson: lesson.def.id, section: entry.target }),
          kind: 'entry',
        })
    }
  }
  for (const [id, ref] of Object.entries(content.references)) {
    const block = content.referenceTexts[lang].get(`ref ${id}`)
    if (!block) continue
    const terms = [ref.label[lang], block.fields.title ?? ''].map(normalize)
    if (
      terms.some((t) => t.includes(q)) &&
      !results.some((r) => ref.lesson && r.address.startsWith(`${ref.lesson}/`))
    )
      results.push({
        title: block.fields.title ?? ref.label[lang],
        text: block.body,
        address: ref.lesson ? addressOf({ lesson: ref.lesson, section: 'statement' }) : '',
        kind: 'reference',
      })
  }
  return results
}

function normalize(s: string): string {
  return s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim()
}

export interface SectionSource {
  /** The source's id in sources.yaml, with what the reader needs to find it */
  source: string
  author: string
  title: string
  year: number
  url?: string
  at: string
}

export interface SectionCheck {
  id: string
  status: 'checked' | 'checked-with-reserve' | 'to-check'
}

/**
 * What "Fonti e verifiche" lists for a section: the places in the sources behind its entries,
 * the references its steps cite and the assumptions they make, and every register entry
 * involved, including those the section names itself.
 */
export function sectionSources(
  content: Content,
  lesson: Lesson,
  section: SectionDef,
  lang: Language,
): { sources: SectionSource[]; checks: SectionCheck[] } {
  const citations: Citation[] = []
  for (const e of lesson.def.entries) if (e.target === section.id) citations.push(...e.sources)
  for (const step of section.steps ?? [])
    for (const ref of step.refs) {
      const [prefix, ...rest] = ref.split('.')
      const name = rest.join('.')
      if (prefix === 'assume') citations.push(...(lesson.def.assumptions?.[name]?.sources ?? []))
      else if (ref in content.references) citations.push(...content.references[ref]!.sources)
    }

  const sources: SectionSource[] = []
  for (const c of citations) {
    if (sources.some((s) => s.source === c.source && s.at === c.at[lang])) continue
    const def = content.sources[c.source]
    if (!def) continue
    sources.push({
      source: c.source,
      author: def.author,
      title: def.title,
      year: def.year,
      url: def.url,
      at: c.at[lang],
    })
  }
  const ids = [
    ...new Set([
      ...citations.flatMap((c) => (c.register ? [c.register] : [])),
      ...(section.register ?? []),
    ]),
  ].sort()
  const checks = ids.flatMap((id) => {
    const entry = content.register[id]
    return entry ? [{ id, status: entry.status }] : []
  })
  return { sources, checks }
}
