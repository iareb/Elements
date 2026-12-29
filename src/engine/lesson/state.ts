// What the reader needs from loaded content: the complete visual state of a section or a
// step, stable addresses, and the lookup of definitions and statements ("Consulta").

import type { Arrival } from './motion.ts'
import { kindsOf } from './scene.ts'
import type { Content, Language, Lesson } from './load.ts'
import type {
  CardDef,
  Citation,
  LookupKind,
  LookupTopic,
  ReferenceDef,
  SceneDef,
  SectionDef,
  StepDef,
  ActDef,
} from './schema.ts'

export interface Mark {
  /** Ticks on segments, arcs in angles, a pattern over the areas of polygons */
  kind: 'tick' | 'arc' | 'pattern'
  count: 1 | 2 | 3
}

export interface VisualState {
  scene: string
  /** Every object drawn, in the scene's order: what a step shows, plus what its marks and highlights need */
  visible: string[]
  highlighted: string[]
  /** What the reader points at from the text: highlighted, and outlined if it is an area */
  pointed?: string[]
  classes: { members: string[]; mark: Mark }[]
  /** What is told apart by a colour, without being equal: the object and its colour */
  parts?: Record<string, 1 | 2 | 3>
  roles: Record<string, 'given' | 'constructed' | 'auxiliary' | 'conclusion'>
  /** What to write beside a segment, inside an angle or a polygon, or after the name of a point */
  labels: Record<string, string>
  /** Beside what to write how many times another it is */
  times?: Record<string, string>
  /** What moves into place when the state opens */
  arrival?: Arrival
  /** On the sphere: what the globe turns to show in front */
  face?: string
  /** In space: from how high and from which side it is seen, or from the eye */
  facing?: readonly [number, number]
  fromEye?: true
}

/** Every object a section or a step draws: what it shows, what its marks and highlights need, and their points. */
export function namesShown(
  scene: SceneDef,
  source: Pick<SectionDef, 'show' | 'highlight' | 'equal' | 'parts'>,
): Set<string> {
  const wanted = new Set<string>([
    ...(source.show ?? []),
    ...(source.highlight ?? []),
    ...(source.equal ?? []).flat(),
    ...(source.parts ?? []).flat(),
  ])
  // A segment, an angle or a polygon brings its points with it
  for (const n of [...wanted]) for (const p of pointsOf(scene, n)) wanted.add(p)
  return wanted
}

const MARK_OF: Record<string, Mark['kind']> = { angle: 'arc', polygon: 'pattern' }

/** The full state of a section (or of one of its steps) on one of its scenes. Nothing is inherited from earlier steps. */
export function visualState(
  lesson: Lesson,
  section: SectionDef,
  step?: StepDef,
  sceneName?: string,
): VisualState | undefined {
  return stateOf(lesson, step ?? section, sceneName ?? section.scene ?? section.scenes?.[0])
}

/** The states a step goes through before its own; undefined when it has no acts */
export function actsOf(
  lesson: Lesson,
  section: SectionDef,
  step?: StepDef,
  sceneName?: string,
): VisualState[] | undefined {
  const name = sceneName ?? section.scene ?? section.scenes?.[0]
  return step?.acts?.flatMap((act) => {
    const state = stateOf(lesson, act, name)
    // An area in the foreground of an act has its outline: it is what is about to move
    return state ? [{ ...state, pointed: state.highlighted }] : []
  })
}

function stateOf(
  lesson: Lesson,
  source: SectionDef | StepDef | ActDef,
  name: string | undefined,
): VisualState | undefined {
  const scene = name ? lesson.def.scenes?.[name] : undefined
  if (!name || !scene || !source.show) return undefined

  const wanted = namesShown(scene, source)
  const order = [...Object.keys(scene.points), ...Object.keys(scene.objects)]

  const kinds = kindsOf(scene)
  const perKind = { tick: 0, arc: 0, pattern: 0 }
  const classes = (source.equal ?? []).map((members) => {
    const kind = MARK_OF[kinds.get(members[0]!) ?? ''] ?? 'tick'
    perKind[kind] += 1
    return { members, mark: { kind, count: perKind[kind] as 1 | 2 | 3 } }
  })

  const roles: VisualState['roles'] = {}
  for (const n of wanted)
    roles[n] = scene.objects[n]?.role ?? (n in scene.points ? 'given' : 'constructed')

  const quiet = new Set(source.quiet)
  return {
    scene: name,
    visible: order.filter((n) => wanted.has(n) && !quiet.has(n)),
    highlighted: source.highlight ?? [],
    classes,
    roles,
    labels: source.labels ?? {},
    ...(source.parts && {
      parts: Object.fromEntries(
        source.parts.flatMap((g, i) => g.map((n) => [n, (i + 1) as 1 | 2 | 3])),
      ),
    }),
    ...(source.times && { times: source.times }),
    ...(source.arrive && { arrival: arrivalOf(scene, source.arrive) }),
    ...('face' in source && source.face && { face: source.face }),
    ...('facing' in source && source.facing && { facing: source.facing }),
    ...('from-eye' in source && source['from-eye'] && { fromEye: true as const }),
  }
}

/** A segment or a polygon arrives with its ends or its corners, in the order they are written */
function arrivalOf(scene: SceneDef, arrive: Record<string, string>): Arrival {
  const kinds = kindsOf(scene)
  const arrival: Arrival = { points: {}, angles: {}, from: Object.values(arrive) }
  for (const [target, source] of Object.entries(arrive)) {
    const kind = kinds.get(target)
    if (kind === 'angle') arrival.angles[target] = source
    else if (kind === 'point') arrival.points[target] = source
    else {
      const from = pointsOf(scene, source)
      pointsOf(scene, target).forEach((p, i) => (arrival.points[p] = from[i]!))
    }
  }
  return arrival
}

export function pointsOf(scene: SceneDef, name: string): string[] {
  const def = scene.objects[name]
  if (!def) return []
  if ('segment' in def) return def.segment
  if ('line' in def) return def.line
  if ('angle' in def) return def.angle
  if ('polygon' in def) return def.polygon
  if ('lune' in def) return def.lune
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
  /** Empty for a reference without a lesson yet */
  address: string
  kind: 'entry' | 'reference'
  /** Under which heading "Consulta" lists it */
  group: LookupKind
  /** For a definition, what it is about */
  topic?: LookupTopic
  /** The card of the lesson to come that will treat it */
  card?: string
}

/** The headings of "Consulta", in order */
export const LOOKUP_GROUPS: readonly LookupKind[] = [
  'definition',
  'postulate',
  'common-notion',
  'proposition',
]

/** The topics of the definitions, in the order of schema.ts. Written again: importing a value from there would bring zod to the reader */
export const LOOKUP_TOPICS: readonly LookupTopic[] = [
  'lines',
  'angles',
  'triangles',
  'figures',
  'circle',
  'symmetry',
  'spaces',
  'reasoning',
]

/** How the definitions are sorted: by topic, by name, or in Euclid's order with the others after */
export type LookupOrder = 'topic' | 'name' | 'euclid'

/** Where a reference with a lesson opens: its own section, or the lesson's statement. */
export function addressOfReference(ref: ReferenceDef): string | undefined {
  return ref.lesson && addressOf({ lesson: ref.lesson, section: ref.section ?? 'statement' })
}

/** How well the best of some terms answers a search: 0 is the term itself, 1 starts with it, 2 holds it; none: undefined. */
function rankOf(terms: string[], q: string): number | undefined {
  const ranks = terms.flatMap((t) =>
    t === q ? [0] : t.startsWith(q) ? [1] : t.includes(q) ? [2] : [],
  )
  return ranks.length ? Math.min(...ranks) : undefined
}

interface Item {
  result: LookupResult
  terms: string[]
  /** Its place in its group: the number of a postulate, a proposition or a definition of Euclid; what he does not define comes after */
  place: number
  /** For a definition among the references, what it defines */
  name?: string
}

const ROMAN: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6 }

const AFTER_EUCLID = 1000

/** post.3 → 3; prop.III.31 → 331, after every proposition of Book I */
function placeOf(ref: string): number {
  const parts = ref.split('.')
  const n = Number(parts.at(-1))
  return parts.length === 3 ? (ROMAN[parts[1]!] ?? 99) * 100 + n : n
}

function lookupItems(content: Content, lang: Language): { entries: Item[]; references: Item[] } {
  const entries: Item[] = []
  for (const lesson of content.lessons.values())
    lesson.def.entries.forEach((entry, i) => {
      const block = lesson.texts[lang].blocks.get(`entry ${entry.id}`)
      if (!block) return
      const title = block.fields.title ?? ''
      entries.push({
        terms: [title, ...(block.fields.search ?? '').split(';')].map(normalize),
        place:
          entry.kind === 'proposition'
            ? lesson.def.order
            : entry.euclid
              ? placeOf(entry.euclid)
              : AFTER_EUCLID + lesson.def.order * 100 + i,
        result: {
          title,
          text: block.body,
          address: addressOf({ lesson: lesson.def.id, section: entry.target }),
          kind: 'entry',
          group: entry.kind,
          topic: entry.topic ?? content.references[entry.euclid ?? '']?.topic,
        },
      })
    })
  const cards = Object.entries(content.catalogue.cards)
  const references: Item[] = []
  for (const [id, ref] of Object.entries(content.references)) {
    const block = content.referenceTexts[lang].get(`ref ${id}`)
    if (!block) continue
    const full = block.fields.title ?? ref.label[lang]
    // "Definizione 17 · Diametro" is listed under D, as "Diametro (Def. 17)"
    const name = ref.kind === 'definition' ? full.split(' · ')[1] : undefined
    const title = name ? `${name} (${ref.label[lang]})` : full
    references.push({
      terms: [ref.label[lang], full, ...(name ? [name] : [])].map(normalize),
      place: placeOf(id),
      name,
      result: {
        title,
        text: block.body,
        address: addressOfReference(ref) ?? '',
        kind: 'reference',
        group: ref.kind,
        topic: ref.topic,
        card: ref.lesson ? undefined : cards.find(([, c]) => c.euclid?.includes(id))?.[0],
      },
    })
  }
  return { entries, references }
}

/**
 * What "Consulta" lists: everything when the query is empty, otherwise what has it in its name,
 * a synonym or a proposition number. When no name has it, what has it in its text. In the order
 * of the groups; in each, the closest names first, then the rest by number and the definitions as asked.
 */
export function lookup(
  content: Content,
  query: string,
  lang: Language,
  order: LookupOrder = 'topic',
): LookupResult[] {
  const q = normalize(query)
  const { entries, references } = lookupItems(content, lang)
  const exactProposition = references.find(
    (item) => item.result.group === 'proposition' && item.terms[0] === q,
  )
  const hasNumber = (term: string) => term.split(/[^\p{L}\p{N}.]+/u).includes(q)
  const canonical = (item: Item) =>
    exactProposition !== undefined &&
    (item === exactProposition ||
      (Boolean(exactProposition.result.address) &&
        item.result.address === exactProposition.result.address &&
        item.terms.some(hasNumber)))
  const collect = (rank: (item: Item) => number | undefined) => {
    const ranked = (items: Item[]) =>
      items.flatMap((item) => {
        const r = rank(item)
        return r === undefined ? [] : [{ rank: r, item }]
      })
    const found = ranked(entries)
    // A reference whose section an entry already opens would say the same thing twice, unless it
    // defines something else there: the centre, beside the circle
    const said = ({ result, name }: Item) =>
      found.some(
        ({ item: { result: entry } }) =>
          entry.address === result.address &&
          (name === undefined || normalize(entry.title).includes(normalize(name))),
      )
    return [...found, ...ranked(references).filter(({ item }) => !said(item))]
  }
  let found =
    q === ''
      ? collect(() => 0)
      : collect((item) => rankOf(exactProposition ? item.terms.filter(hasNumber) : item.terms, q))
  if (found.length === 0)
    found = collect((item) => (normalize(item.result.text).includes(q) ? 0 : undefined))
  const group = (item: Item) => LOOKUP_GROUPS.indexOf(item.result.group)
  const byName = (a: Item, b: Item) => a.result.title.localeCompare(b.result.title, lang)
  const topic = ({ result }: Item) => (result.topic ? LOOKUP_TOPICS.indexOf(result.topic) : 0)
  // While filtering, the definitions go by name within the same closeness
  const definitions = (a: Item, b: Item) =>
    q !== '' || order === 'name'
      ? byName(a, b)
      : (order === 'topic' ? topic(a) - topic(b) : 0) || a.place - b.place || byName(a, b)
  return found
    .sort(
      (a, b) =>
        Number(canonical(b.item)) - Number(canonical(a.item)) ||
        group(a.item) - group(b.item) ||
        a.rank - b.rank ||
        (a.item.result.group === 'definition'
          ? definitions(a.item, b.item)
          : a.item.place - b.item.place),
    )
    .map((f) => f.item.result)
}

export function normalize(s: string): string {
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
 * What "Fonti e verifiche" lists for a section: its own sources, those behind its entries, behind
 * the references its steps cite and the assumptions they make, and every register entry
 * involved, including those the section names itself.
 */
export function sectionSources(
  content: Content,
  lesson: Lesson,
  section: SectionDef,
  lang: Language,
): { sources: SectionSource[]; checks: SectionCheck[] } {
  const citations: Citation[] = [...(section.sources ?? [])]
  for (const e of lesson.def.entries) if (e.target === section.id) citations.push(...e.sources)
  for (const step of section.steps ?? [])
    for (const ref of step.refs) {
      const [prefix, ...rest] = ref.split('.')
      const name = rest.join('.')
      if (prefix === 'assume') citations.push(...(lesson.def.assumptions?.[name]?.sources ?? []))
      else if (ref in content.references) citations.push(...content.references[ref]!.sources)
    }

  return gather(content, citations, section.register, lang)
}

/** The same for the card of a lesson to come */
export function cardSources(content: Content, card: CardDef, lang: Language) {
  return gather(content, card.sources ?? [], card.register, lang)
}

/** Each place of each source once, and the register entries behind them and those given */
function gather(
  content: Content,
  citations: Citation[],
  register: string[] | undefined,
  lang: Language,
): { sources: SectionSource[]; checks: SectionCheck[] } {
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
      ...(register ?? []),
    ]),
  ].sort()
  const checks = ids.flatMap((id) => {
    const entry = content.register[id]
    return entry ? [{ id, status: entry.status }] : []
  })
  return { sources, checks }
}
