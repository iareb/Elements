// Loading the content: every file checked for shape (schema.ts), then every name and
// reference checked against the others. Nothing here reads the disk: the caller passes the
// files' text, so the same code runs in tests, in the command line check and in the browser.

import { checkScene } from './check.ts'
import { parseFormula, parseIdentity, type Formula } from './formula.ts'
import { namesIn, sayings } from './measure.ts'
import { parentsOf, ringOf } from './graph.ts'
import { drawingOf, judge } from './build.ts'
import { measuredNames } from './question.ts'
import { kindsOf, spaceOf } from './scene.ts'
import { namesShown, pointsOf, resolveAddress } from './state.ts'
import { readYaml, validate, type Path, type Problem, type YamlFile } from './problems.ts'
import {
  catalogueDef,
  LANGUAGES,
  lessonDef,
  referencesDef,
  registerDef,
  sourcesDef,
  type CatalogueDef,
  type Citation,
  type Language,
  type LessonDef,
  type MeasureDef,
  type QuestionDef,
  type ReferencesDef,
  type RegisterDef,
  type SceneDef,
  type SectionDef,
  type SourcesDef,
} from './schema.ts'
import { actLinesOf, namesOf, readTextFile, type TextBlock, type TextFile } from './textfile.ts'

export { LANGUAGES, type Language }

export interface SourceFile {
  path: string
  text: string
}

export interface ContentFiles {
  sources: SourceFile
  register: SourceFile
  references: SourceFile
  referenceTexts: Record<Language, SourceFile>
  catalogue: SourceFile
  catalogueTexts: Record<Language, SourceFile>
  lessons: { yaml: SourceFile; texts: Record<Language, SourceFile> }[]
}

export interface LessonText {
  title: string
  /** Blocks by "kind id": "step circle-a", "entry proposition" */
  blocks: Map<string, TextBlock>
}

export interface Lesson {
  def: LessonDef
  texts: Record<Language, LessonText>
}

export interface Content {
  sources: SourcesDef
  register: RegisterDef
  references: ReferencesDef
  referenceTexts: Record<Language, Map<string, TextBlock>>
  lessons: Map<string, Lesson>
  catalogue: CatalogueDef
  /** Blocks by "area id", "theme id" and "card id" */
  catalogueTexts: Record<Language, Map<string, TextBlock>>
}

/** Which fields a text block may have, and which are required. */
const TEXT_FIELDS: Record<
  string,
  { required: string[]; optional: string[]; parts: string[]; anyField?: boolean }
> = {
  entry: { required: ['title'], optional: ['search'], parts: [] },
  section: { required: ['title'], optional: [], parts: ['explain', 'more', 'names'] },
  step: { required: ['title'], optional: [], parts: ['explain', 'more', 'acts'] },
  given: { required: ['title'], optional: [], parts: [] },
  assumption: { required: ['title'], optional: [], parts: [] },
  choice: { required: ['title'], optional: [], parts: [] },
  /** A scene the reader picks among several: the name of the choice, and what to look at */
  scene: { required: ['title'], optional: [], parts: [] },
  /** One field per option of a choice, checked against lesson.yaml; the explanation in "### answer" */
  question: { required: [], optional: [], parts: ['answer'], anyField: true },
  ref: { required: ['title'], optional: [], parts: [] },
  /** The catalogue: a theme, and a lesson to come, with how it will be made under "### how" */
  area: { required: ['title'], optional: [], parts: [] },
  theme: { required: ['title'], optional: [], parts: [] },
  card: { required: ['title'], optional: [], parts: ['how'] },
}

export function loadContent(files: ContentFiles): { content?: Content; problems: Problem[] } {
  const problems: Problem[] = []

  const sourcesFile = readYaml(files.sources.path, files.sources.text, problems)
  const sources = sourcesFile && validate(sourcesFile, sourcesDef, problems)
  const registerFile = readYaml(files.register.path, files.register.text, problems)
  const register = registerFile && validate(registerFile, registerDef, problems)
  const referencesFile = readYaml(files.references.path, files.references.text, problems)
  const references = referencesFile && validate(referencesFile, referencesDef, problems)

  const referenceTexts = {} as Record<Language, Map<string, TextBlock>>
  for (const lang of LANGUAGES) {
    const f = files.referenceTexts[lang]
    referenceTexts[lang] = indexBlocks(readTextFile(f.path, f.text, problems), ['ref'], problems)
  }

  const catalogueFile = readYaml(files.catalogue.path, files.catalogue.text, problems)
  const catalogue = catalogueFile && validate(catalogueFile, catalogueDef, problems)
  const catalogueTexts = {} as Record<Language, Map<string, TextBlock>>
  for (const lang of LANGUAGES) {
    const f = files.catalogueTexts[lang]
    const text = readTextFile(f.path, f.text, problems)
    catalogueTexts[lang] = indexBlocks(text, ['area', 'theme', 'card'], problems)
  }

  const lessons = new Map<string, Lesson>()
  const lessonFiles = new Map<string, YamlFile>()
  const textPaths = new Map<string, Record<Language, string>>()
  // Ids of every lesson, valid or not, so one broken lesson does not cause problems elsewhere
  const lessonIds = new Set<string>()
  for (const lf of files.lessons) {
    const yaml = readYaml(lf.yaml.path, lf.yaml.text, problems)
    const rawId = (yaml?.data as { id?: unknown } | undefined)?.id
    if (typeof rawId === 'string') lessonIds.add(rawId)
    const def = yaml && validate(yaml, lessonDef, problems)
    if (!yaml || !def) continue
    if (lessons.has(def.id)) {
      problems.push({
        file: yaml.path,
        line: yaml.lineOf(['id']),
        message: `another lesson already has the id "${def.id}"`,
      })
      continue
    }
    expandViews(def, yaml, problems)
    const texts = {} as Record<Language, LessonText>
    for (const lang of LANGUAGES) {
      const tf = readTextFile(lf.texts[lang].path, lf.texts[lang].text, problems)
      if (tf.title === undefined)
        problems.push({ file: tf.path, line: 1, message: 'the lesson title ("# …") is missing' })
      texts[lang] = {
        title: tf.title ?? '',
        blocks: indexBlocks(
          tf,
          ['entry', 'section', 'step', 'question', 'given', 'assumption', 'choice', 'scene'],
          problems,
        ),
      }
    }
    lessons.set(def.id, { def, texts })
    lessonFiles.set(def.id, yaml)
    textPaths.set(
      def.id,
      Object.fromEntries(LANGUAGES.map((l) => [l, lf.texts[l].path])) as Record<Language, string>,
    )
  }

  if (!sources || !references || !register || !sourcesFile || !referencesFile || !registerFile)
    return { problems }

  for (const [id, entry] of Object.entries(register))
    checkCitations(entry.sources, { sources, register }, registerFile, [id, 'sources'], problems)
  const known = { sources, register }
  checkReferences(references, referencesFile, known, referenceTexts, files, lessonIds, problems)
  checkReferenceSections(references, referencesFile, lessons, problems)
  // In the order of the list of lessons, whatever the names of their folders
  const ordered = new Map([...lessons].sort(([, a], [, b]) => a.def.order - b.def.order))
  const places = new Map<number, string>()
  for (const [id, { def }] of ordered) {
    const other = places.get(def.order)
    if (other) {
      const yaml = lessonFiles.get(id)!
      const message = `lesson "${other}" already has the place ${def.order} in the list`
      problems.push({ file: yaml.path, line: yaml.lineOf(['order']), where: 'order', message })
    }
    places.set(def.order, id)
  }
  for (const [id, lesson] of lessons) {
    const ctx = { sources, register, references, lessons }
    checkLesson(lesson, lessonFiles.get(id)!, ctx, files, problems)
  }

  if (!catalogue || !catalogueFile) return { problems }
  const content: Content = {
    sources,
    register,
    references,
    referenceTexts,
    lessons: ordered,
    catalogue,
    catalogueTexts,
  }
  // Only with every lesson loaded: a broken one would look missing here too
  if (lessons.size === files.lessons.length) {
    checkCatalogue(content, catalogueFile, files, problems)
    checkLinks(content, textPaths, problems)
  }
  // The lessons cite one another: in a ring, none could come first
  const ring = problems.length === 0 && ringOf(parentsOf(content))
  if (ring)
    problems.push({
      file: files.references.path,
      message: `the proofs of these lessons rest on one another in a ring: ${[...ring, ring[0]].join(' → ')}`,
    })
  // The path is read in the order of the catalogue: nothing may come before what it rests on
  else if (problems.length === 0) {
    const place = new Map(catalogue.themes.flatMap((t) => t.items).map((id, i) => [id, i]))
    for (const [id, ps] of parentsOf(content))
      for (const p of ps)
        if (place.get(p)! > place.get(id)!)
          problems.push({
            file: catalogueFile.path,
            line: catalogueFile.lineOf(['themes']),
            message: `lesson "${id}" comes before "${p}" in the path, but its proofs rest on it: move it after`,
          })
  }
  return problems.length === 0 ? { content, problems } : { problems }
}

function indexBlocks(file: TextFile, kinds: string[], problems: Problem[]): Map<string, TextBlock> {
  const map = new Map<string, TextBlock>()
  for (const block of file.blocks) {
    const rule = TEXT_FIELDS[block.kind]
    if (!rule || !kinds.includes(block.kind)) {
      problems.push({
        file: file.path,
        line: block.line,
        message: `"${block.kind}" is not a kind of block here: use ${kinds.join(', ')}`,
      })
      continue
    }
    const key = `${block.kind} ${block.id}`
    if (map.has(key))
      problems.push({ file: file.path, line: block.line, message: `"## ${key}" appears twice` })
    for (const f of rule.required)
      if (!block.fields[f])
        problems.push({
          file: file.path,
          line: block.line,
          message: `"## ${key}" needs a "${f}:" line`,
        })
    for (const f of Object.keys(block.fields))
      if (!rule.anyField && ![...rule.required, ...rule.optional].includes(f))
        problems.push({
          file: file.path,
          line: block.line,
          message: `"## ${key}": unknown field "${f}:". If it is text, leave an empty line before it`,
        })
    for (const p of Object.keys(block.parts))
      if (!rule.parts.includes(p))
        problems.push({
          file: file.path,
          line: block.line,
          message: `"## ${key}": unknown part "### ${p}"`,
        })
    if (block.body === '')
      problems.push({ file: file.path, line: block.line, message: `"## ${key}" has no text` })
    map.set(key, block)
  }
  return map
}

/** What a citation can point to: a source of sources.yaml, an entry of register.yaml */
interface Known {
  sources: SourcesDef
  register: RegisterDef
}

function checkCitations(
  cites: Pick<Citation, 'source' | 'register'>[] | undefined,
  known: Known,
  file: YamlFile,
  path: Path,
  problems: Problem[],
) {
  const report = (p: Path, message: string) =>
    problems.push({ file: file.path, line: file.lineOf(p), where: file.describe(p), message })
  cites?.forEach((c, i) => {
    if (!(c.source in known.sources))
      report([...path, i, 'source'], `no source "${c.source}" in sources.yaml`)
    if (c.register && !(c.register in known.register))
      report(
        [...path, i, 'register'],
        `no entry ${c.register} in register.yaml: check the fact and add it`,
      )
  })
}

function checkReferences(
  references: ReferencesDef,
  file: YamlFile,
  known: Known,
  texts: Record<Language, Map<string, TextBlock>>,
  files: ContentFiles,
  lessonIds: Set<string>,
  problems: Problem[],
) {
  for (const [id, ref] of Object.entries(references)) {
    if ((ref.kind === 'definition') !== (ref.topic !== undefined))
      problems.push({
        file: file.path,
        line: file.lineOf([id]),
        message:
          ref.kind === 'definition'
            ? `${id} is a definition: say what it is about (topic)`
            : `${id} has a topic, but only definitions have one`,
      })
    const kindPrefix = {
      definition: 'def.',
      postulate: 'post.',
      'common-notion': 'cn.',
      proposition: 'prop.',
    }[ref.kind]
    // A result that is not Euclid's is a proposition too, and says so: thm.
    const later = ref.kind === 'proposition' && id.startsWith('thm.')
    if (!id.startsWith(kindPrefix) && !later)
      problems.push({
        file: file.path,
        line: file.lineOf([id, 'kind']),
        message: `${id}: a ${ref.kind} has an id starting with "${kindPrefix}"`,
      })
    ref.uses?.forEach((u, i) => {
      if (!(u in references))
        problems.push({
          file: file.path,
          line: file.lineOf([id, 'uses', i]),
          message: `${id} uses ${u}, which is not in references.yaml`,
        })
    })
    if (ref.lesson && !lessonIds.has(ref.lesson))
      problems.push({
        file: file.path,
        line: file.lineOf([id, 'lesson']),
        message: `${id} opens lesson "${ref.lesson}", which does not exist`,
      })
    checkCitations(ref.sources, known, file, [id, 'sources'], problems)
    for (const lang of LANGUAGES)
      if (!texts[lang].has(`ref ${id}`))
        problems.push({
          file: files.referenceTexts[lang].path,
          message: `no text for ${id}: add "## ref ${id}"`,
        })
  }
  for (const lang of LANGUAGES)
    for (const [key, block] of texts[lang])
      if (!(key.slice(4) in references))
        problems.push({
          file: files.referenceTexts[lang].path,
          line: block.line,
          message: `"## ${key}" is not in references.yaml`,
        })
}

/** Every lesson has its place in one theme, written or to come, and every card its text. */
function checkCatalogue(
  content: Content,
  file: YamlFile,
  files: ContentFiles,
  problems: Problem[],
) {
  const { catalogue, lessons, references } = content
  const report = (path: Path, message: string) =>
    problems.push({ file: file.path, line: file.lineOf(path), message })

  if (!lessons.has(catalogue.sample)) report(['sample'], `no lesson "${catalogue.sample}"`)
  const placed = new Set<string>()
  const expected = new Set<string>()
  catalogue.themes.forEach((theme, i) => {
    if (expected.has(`theme ${theme.id}`))
      report(['themes', i, 'id'], `two themes are called "${theme.id}"`)
    expected.add(`theme ${theme.id}`)
    // An area is one heading: its themes stand together
    if (expected.has(`area ${theme.area}`) && catalogue.themes[i - 1]?.area !== theme.area)
      report(['themes', i, 'area'], `the themes of the area "${theme.area}" are not side by side`)
    expected.add(`area ${theme.area}`)
    theme.items.forEach((item, j) => {
      const path = ['themes', i, 'items', j]
      if (placed.has(item)) report(path, `"${item}" is listed twice`)
      placed.add(item)
      if (!lessons.has(item) && !(item in catalogue.cards))
        report(path, `"${item}" is neither a lesson nor a card`)
    })
  })
  for (const id of lessons.keys())
    if (!placed.has(id)) report(['themes'], `lesson "${id}" is in no theme`)
  for (const [id, card] of Object.entries(catalogue.cards)) {
    const path = ['cards', id]
    expected.add(`card ${id}`)
    if (lessons.has(id)) report(path, `lesson "${id}" is written: remove its card`)
    else if (!placed.has(id)) report(path, `card "${id}" is in no theme`)
    card.start.forEach((a, i) => {
      if (!resolveAddress(content, a)) report([...path, 'start', i], `no lesson or section "${a}"`)
    })
    card.euclid?.forEach((r, i) => {
      if (!(r in references)) report([...path, 'euclid', i], `${r} is not in references.yaml`)
    })
    card.register?.forEach((r, i) => {
      if (!(r in content.register))
        report(
          [...path, 'register', i],
          `no entry ${r} in register.yaml: check the fact and add it`,
        )
    })
    checkCitations(card.sources, content, file, [...path, 'sources'], problems)
  }
  for (const lang of LANGUAGES) {
    const texts = content.catalogueTexts[lang]
    const path = files.catalogueTexts[lang].path
    for (const key of expected)
      if (!texts.has(key)) problems.push({ file: path, message: `no text: add "## ${key}"` })
      else if (key.startsWith('card ') && !texts.get(key)!.parts.how)
        problems.push({
          file: path,
          line: texts.get(key)!.line,
          message: `"## ${key}" says how the lesson will be made, under "### how"`,
        })
    for (const [key, block] of texts)
      if (!expected.has(key))
        problems.push({
          file: path,
          line: block.line,
          message: `"## ${key}" is not in catalogue.yaml`,
        })
  }
}

/** A reference with a lesson opens one of its sections, "statement" when it names none. */
function checkReferenceSections(
  references: ReferencesDef,
  file: YamlFile,
  lessons: Map<string, Lesson>,
  problems: Problem[],
) {
  for (const [id, ref] of Object.entries(references)) {
    const report = (key: string, message: string) =>
      problems.push({ file: file.path, line: file.lineOf([id, key]), message })
    if (!ref.lesson) {
      if (ref.section) report('section', `${id} has a section, so it needs its lesson`)
      continue
    }
    // A lesson that did not load has its own problems
    const lesson = lessons.get(ref.lesson)
    const section = ref.section ?? 'statement'
    if (lesson && !lesson.def.sections.some((s) => s.id === section))
      report(
        ref.section ? 'section' : 'lesson',
        `${id} opens the section "${section}" of lesson "${ref.lesson}", which has none`,
      )
  }
}

interface Context extends Known {
  references: ReferencesDef
  lessons: Map<string, Lesson>
}

function checkLesson(
  lesson: Lesson,
  file: YamlFile,
  ctx: Context,
  files: ContentFiles,
  problems: Problem[],
) {
  const def = lesson.def
  const report = (path: Path, message: string) =>
    problems.push({
      file: file.path,
      line: file.lineOf(path),
      where: file.describe(path) || undefined,
      message,
    })

  if (def.euclid) {
    const ref = ctx.references[def.euclid]
    if (!ref) report(['euclid'], `${def.euclid} is not in references.yaml`)
    else if (ref.lesson !== def.id)
      report(
        ['euclid'],
        `references.yaml should say that ${def.euclid} opens this lesson (lesson: ${def.id})`,
      )
  }

  const sectionIds = new Set<string>()
  def.sections.forEach((s, i) => {
    if (sectionIds.has(s.id)) report(['sections', i, 'id'], `two sections are called "${s.id}"`)
    sectionIds.add(s.id)
    checkCitations(s.sources, ctx, file, ['sections', i, 'sources'], problems)
    s.register?.forEach((r, j) => {
      if (!(r in ctx.register))
        report(
          ['sections', i, 'register', j],
          `no entry ${r} in register.yaml: check the fact and add it`,
        )
    })
  })
  def.entries.forEach((e, i) => {
    if (!sectionIds.has(e.target))
      report(['entries', i, 'target'], `no section "${e.target}" in this lesson`)
    checkCitations(e.sources, ctx, file, ['entries', i, 'sources'], problems)
    const own = e.euclid === undefined ? undefined : ctx.references[e.euclid]
    if (e.euclid !== undefined && own?.kind !== 'definition')
      report(['entries', i, 'euclid'], `${e.euclid} is not a definition in references.yaml`)
    if (e.kind === 'definition' && !e.topic && !e.euclid)
      report(
        ['entries', i],
        'a definition says what it is about: its topic, or the definition of Euclid it is (euclid)',
      )
    if (e.kind !== 'definition' && (e.topic || e.euclid))
      report(['entries', i], 'only a definition has a topic or a definition of Euclid')
  })
  for (const [name, a] of Object.entries(def.assumptions ?? {}))
    checkCitations(a.sources, ctx, file, ['assumptions', name, 'sources'], problems)

  for (const [name, scene] of Object.entries(def.scenes ?? {})) {
    // What a view takes from its scene is reported there, once
    const view = def.views?.[name]
    for (const p of checkScene(scene))
      if (!view) report(['scenes', name, ...p.path], p.message)
      else if (p.path[0]! in view) report(['views', name, ...p.path], p.message)
  }

  const allStepIds = new Set<string>()
  const questionIds = new Set<string>()
  def.sections.forEach((section, si) =>
    checkSection(section, ['sections', si], def, ctx, allStepIds, questionIds, report),
  )

  // Every part of the lesson has its text, and every text belongs to a part
  const expected = new Map<string, Path>()
  def.entries.forEach((e, i) => expected.set(`entry ${e.id}`, ['entries', i]))
  def.sections.forEach((s, i) => {
    expected.set(`section ${s.id}`, ['sections', i])
    s.steps?.forEach((st, j) => expected.set(`step ${st.id}`, ['sections', i, 'steps', j]))
    s.scenes?.forEach((name, j) => expected.set(`scene ${name}`, ['sections', i, 'scenes', j]))
    s.questions?.forEach((q, j) =>
      expected.set(`question ${q.id}`, ['sections', i, 'questions', j]),
    )
  })
  def.givens?.forEach((g, i) => expected.set(`given ${g}`, ['givens', i]))
  Object.keys(def.assumptions ?? {}).forEach((a) =>
    expected.set(`assumption ${a}`, ['assumptions', a]),
  )
  def.choices?.forEach((c, i) => expected.set(`choice ${c}`, ['choices', i]))
  const lessonFiles = files.lessons.find((l) => l.yaml.path === file.path)!
  for (const lang of LANGUAGES) {
    const blocks = lesson.texts[lang].blocks
    const textPath = lessonFiles.texts[lang].path
    for (const [key, path] of expected)
      if (!blocks.has(key)) report(path, `no ${lang} text: add "## ${key}" to ${textPath}`)
    for (const [key, block] of blocks)
      if (!expected.has(key))
        problems.push({
          file: textPath,
          line: block.line,
          message: `"## ${key}" does not match anything in lesson.yaml`,
        })
    for (const s of def.sections)
      for (const q of s.questions ?? []) {
        const block = blocks.get(`question ${q.id}`)
        if (block) checkQuestionText(q, block, textPath, problems)
      }
    // Every act has its line, and the step, which is the last, has one too
    for (const s of def.sections)
      for (const st of s.steps ?? []) {
        const block = blocks.get(`step ${st.id}`)
        if (!block) continue
        const lines = actLinesOf(block).length
        const wanted = st.acts ? st.acts.length + 1 : 0
        if (lines !== wanted)
          problems.push({
            file: textPath,
            line: block.line,
            message: wanted
              ? `step ${st.id} has ${wanted - 1} acts: "### acts" needs ${wanted} lines, "- …", the last for the step itself (found: ${lines})`
              : `"### acts" says what step ${st.id} goes through, and it has no acts in lesson.yaml`,
          })
      }
    // A name goes above an object the section shows
    for (const s of def.sections) {
      const block = blocks.get(`section ${s.id}`)
      const names = Object.keys(namesOf(block))
      if (block?.parts.names !== undefined && names.length === 0)
        problems.push({
          file: textPath,
          line: block.line,
          message: `"### names" has no "object: name" line`,
        })
      const scenes = (s.scenes ?? (s.scene ? [s.scene] : [])).flatMap((n) =>
        def.scenes?.[n] ? [def.scenes[n]] : [],
      )
      for (const n of names)
        if (!s.show || scenes.length === 0 || scenes.some((sc) => !namesShown(sc, s).has(n)))
          problems.push({
            file: textPath,
            line: block!.line,
            message: `"### names" names ${n}, which section ${s.id} does not show`,
          })
    }
  }
}

/** The text of a question: one field per option, the explanation, and only known {names}. */
function checkQuestionText(q: QuestionDef, block: TextBlock, file: string, problems: Problem[]) {
  const at = (message: string) => problems.push({ file, line: block.line, message })
  const key = `## question ${q.id}`
  const options = 'choose' in q ? q.choose : []
  for (const o of options) if (!block.fields[o]) at(`"${key}" needs a "${o}:" line, its option`)
  for (const f of Object.keys(block.fields))
    if (!options.includes(f))
      at(
        options.length
          ? `"${key}": "${f}:" is not an option (${options.join(', ')}). If it is text, leave an empty line before it`
          : `"${key}": a number question has no fields. If "${f}:" is text, leave an empty line before it`,
      )
  if (!block.parts.answer) at(`"${key}" needs its explanation, under "### answer"`)
  const known = 'number' in q ? measuredNames(q) : []
  for (const text of [block.body, block.parts.answer ?? ''])
    for (const [, name] of text.matchAll(/\{([^{}]*)\}/g))
      if (!known.includes(name!))
        at(
          known.length
            ? `"${key}": {${name}} is not a measure of this question (${known.map((n) => `{${n}}`).join(', ')})`
            : `"${key}": {${name}} shows a measure, and this question measures nothing`,
        )
}

type Report = (path: Path, message: string) => void

function checkSection(
  section: SectionDef,
  path: Path,
  lesson: LessonDef,
  ctx: Context,
  allStepIds: Set<string>,
  questionIds: Set<string>,
  report: Report,
) {
  const sceneNames = section.scenes ?? (section.scene ? [section.scene] : [])
  const scenes: [string, SceneDef][] = []
  sceneNames.forEach((name, i) => {
    const scene = lesson.scenes?.[name]
    if (!scene)
      report(
        [...path, section.scenes ? 'scenes' : 'scene', ...(section.scenes ? [i] : [])],
        `no scene "${name}" in this lesson`,
      )
    else scenes.push([name, scene])
  })
  if (scenes.length !== sceneNames.length) return
  /** One scene, or one scene and views of it: one figure to measure and to ask about */
  const oneFigure = new Set(sceneNames.map((n) => baseOf(lesson, n))).size === 1

  const checkState = (
    statePath: Path,
    state: {
      show?: string[]
      highlight?: string[]
      equal?: string[][]
      parts?: string[][]
      labels?: Record<string, string>
      times?: Record<string, string>
      quiet?: string[]
      arrive?: Record<string, string>
      face?: string
      facing?: [number, number]
      'from-eye'?: true
      measure?: MeasureDef[]
    },
  ) => {
    if (state.face) {
      checkName([...statePath, 'face'], state.face, scenes, report)
      for (const [sceneName, scene] of scenes)
        if (scene.space !== 'sphere')
          report(
            [...statePath, 'face'],
            `face turns a globe, and scene "${sceneName}" is not on the sphere`,
          )
    }
    for (const field of ['facing', 'from-eye'] as const)
      for (const [sceneName, scene] of state[field] ? scenes : [])
        if (scene.space !== 'solid' || (field === 'from-eye' && !scene.eye))
          report(
            [...statePath, field],
            field === 'facing'
              ? `facing says from where space is seen, and scene "${sceneName}" is not in space`
              : `scene "${sceneName}" has no eye`,
          )
    state.quiet?.forEach((n, i) => {
      const kind = checkName([...statePath, 'quiet', i], n, scenes, report)
      if (kind && kind !== 'point' && kind !== 'ideal')
        report([...statePath, 'quiet', i], `${n} is a ${kind}: only points can be left out`)
    })
    for (const [target, source] of Object.entries(state.arrive ?? {})) {
      const p = [...statePath, 'arrive', target]
      const a = checkName(p, target, scenes, report, ['point', 'segment', 'polygon', 'angle'])
      const b = checkName(p, source, scenes, report)
      if (!a || !b) continue
      if (a !== b) report(p, `${target} is a ${a} and ${source} a ${b}: they must be of one kind`)
      else if (a === 'polygon' || a === 'segment')
        for (const [, scene] of scenes) {
          const [m, n] = [pointsOf(scene, target).length, pointsOf(scene, source).length]
          if (m !== n) report(p, `${target} has ${m} corners and ${source} ${n}`)
        }
      for (const [, scene] of scenes)
        if (!namesShown(scene, state).has(target))
          report(p, `${target} arrives but is not shown: add it to show`)
    }
    for (const field of ['show', 'highlight'] as const)
      state[field]?.forEach((n, i) => checkName([...statePath, field, i], n, scenes, report))
    // An angle or an area only measured can have a label too: the measures call it by that
    const measured = new Set((state.measure ?? []).flatMap(namesIn))
    for (const n of Object.keys(state.labels ?? {}))
      for (const [sceneName, scene] of scenes) {
        const kind = kindsOf(scene).get(n)
        const message = !kind
          ? `${n} is not in scene "${sceneName}"`
          : ['circle', 'cycle', 'row', 'road', 'graph', 'net', 'conic', 'solid'].includes(kind)
            ? `${n} is a ${kind}: only segments, lines, angles, polygons and points take a label`
            : !namesShown(scene, state).has(n) &&
                (kind === 'segment' || kind === 'line' || !measured.has(n))
              ? `${n} has a label but is not shown: add it to show`
              : undefined
        if (message) report([...statePath, 'labels', n], message)
      }
    for (const [n, other] of Object.entries(state.times ?? {})) {
      const p = [...statePath, 'times', n]
      const kind = checkName(p, n, scenes, report, ['segment', 'polygon'])
      const than = checkName(p, other, scenes, report, ['segment', 'polygon'])
      if (!kind || !than) continue
      if (kind !== than)
        report(p, `${n} is a ${kind} and ${other} a ${than}: a ratio is of two of one kind`)
      if (state.labels?.[n]) report(p, `${n} has a label already: there is room for one text`)
      if (scenes.some(([, scene]) => !namesShown(scene, state).has(n)))
        report(p, `${n} is not shown: add it to show`)
    }
    const told = new Set<string>()
    state.parts?.forEach((group, gi) =>
      group.forEach((n, i) => {
        const p = [...statePath, 'parts', gi, i]
        if (checkName(p, n, scenes, report) === 'point')
          report(p, `${n} is a point: a part is a line, an angle or an area`)
        if (told.has(n)) report(p, `${n} is in two parts`)
        if (state.equal?.flat().includes(n))
          report(p, `${n} is among the equal things: it has their colour already`)
        told.add(n)
      }),
    )
    const seen = new Set<string>()
    const perKind = new Map<string, number>()
    state.equal?.forEach((cls, ci) => {
      const kinds = new Set<string>()
      cls.forEach((n, i) => {
        const kind = checkName([...statePath, 'equal', ci, i], n, scenes, report, [...LONG])
        if (kind) kinds.add(asLong(kind))
        if (seen.has(n))
          report([...statePath, 'equal', ci, i], `${n} is in two classes of equal objects`)
        seen.add(n)
      })
      if (kinds.size > 1)
        report(
          [...statePath, 'equal', ci],
          `a class of equal objects mixes ${[...kinds].map(plural).join(' and ')}`,
        )
      const kind = [...kinds][0]
      if (kind) {
        const count = (perKind.get(kind) ?? 0) + 1
        perKind.set(kind, count)
        if (count > 3)
          report(
            [...statePath, 'equal', ci],
            `at most three classes of equal ${plural(kind)} per step: ${MARKS[kind as keyof typeof MARKS]}`,
          )
      }
    })
  }
  const checkMeasures = (measurePath: Path, measures: MeasureDef[] | undefined) =>
    measures?.forEach((m, i) => {
      const p = [...measurePath, i]
      let target = scenes
      if (m.scene) {
        const found = scenes.filter(([n]) => n === m.scene)
        if (found.length === 0)
          return report([...p, 'scene'], `this section has no scene "${m.scene}"`)
        target = found
      } else if (scenes.length > 1 && !oneFigure)
        return report(p, 'this section has several scenes: say which one the measure is on (scene)')
      if ('curvature' in m)
        return void checkName([...p, 'curvature'], m.curvature, target, report, ['polygon'])
      if ('counted' in m || 'around' in m) {
        const [field, n, made] =
          'counted' in m
            ? (['counted', m.counted, 'solid'] as const)
            : (['around', m.around, 'fan'] as const)
        checkName([...p, field], n, target, report, ['solid'])
        for (const [, scene] of target)
          if (n in scene.objects && !(made in scene.objects[n]!))
            report([...p, field], `${n} is not a ${made}`)
        return
      }
      if ('coordinates' in m)
        return m.coordinates.forEach((n, j) => {
          const kind = checkName([...p, 'coordinates', j], n, target, report)
          if (kind && kind !== 'point')
            report([...p, 'coordinates', j], `${n} is a ${kind}: only points have coordinates`)
        })
      if (sayings(m)) {
        const [field, names, kinds] =
          'aligned' in m
            ? (['aligned', m.aligned, ['point']] as const)
            : (['concurrent', m.concurrent, ['line', 'segment']] as const)
        return names.forEach((n, j) => {
          const kind = checkName([...p, field, j], n, target, report)
          if (kind && !(kinds as readonly string[]).includes(kind))
            report(
              [...p, field, j],
              `${n} is a ${kind}: ${field} is for ${kinds.map(plural).join(' and ')}`,
            )
        })
      }
      if ('read' in m || 'identity' in m) {
        const at = [...p, 'read' in m ? 'read' : 'identity']
        let formulas: Formula[] = []
        try {
          formulas =
            'read' in m ? Object.values(m.read).map(parseFormula) : parseIdentity(m.identity)
        } catch (e) {
          report(at, (e as Error).message)
        }
        for (const { name, coordinate } of formulas.flatMap((f) => f.names)) {
          if (!coordinate && target.every(([, scene]) => name in (scene.counts ?? {}))) continue
          const kind = checkName(at, name, target, report, coordinate ? undefined : [...LONG])
          if (coordinate && kind && kind !== 'point')
            report(at, `${name} is a ${kind}: only points have coordinates`)
        }
        return
      }
      const field = (['values', 'equal', 'greater'] as const).find((f) => f in m) ?? 'sum'
      const kinds = new Set(
        namesIn(m).map((n, j) => {
          const kind = checkName([...p, field, j], n, target, report, [...LONG])
          return kind && asLong(kind)
        }),
      )
      // Separate values can have different units, but a total cannot.
      if (kinds.size > 1 && (!('values' in m) || m.total))
        report(p, `a measure compares ${[...kinds].map((k) => plural(k ?? '')).join(' with ')}`)
    })

  checkState(path, section)
  checkMeasures([...path, 'measure'], section.measure)
  section.questions?.forEach((q, i) => {
    const qp = [...path, 'questions', i]
    if (questionIds.has(q.id)) report([...qp, 'id'], `two questions are called "${q.id}"`)
    questionIds.add(q.id)
    if ('touch' in q) {
      if (!oneFigure)
        return report([...qp, 'touch'], 'a question to touch needs the section to show one scene')
      const shown = namesShown(scenes[0]![1], section)
      q.touch.forEach((n, j) => {
        const p = [...qp, 'touch', j]
        const kind = checkName(p, n, scenes, report)
        if (!kind) return
        if (['line', 'cycle', 'ideal', 'net', 'conic', 'solid'].includes(kind))
          report(p, `${n} is a ${kind}: it has no place to touch`)
        else if (!shown.has(n)) report(p, `${n} is not shown: add it to show`)
        const measured =
          {
            longest: 'segment',
            shortest: 'segment',
            largest: 'polygon',
            smallest: 'polygon',
          }[q.is as string] ?? 'angle'
        if (q.is && kind !== measured)
          report(p, `${n} is a ${kind}: "${q.is}" compares ${measured}s`)
      })
      return
    }
    if ('build' in q) {
      const bp: Path = [...qp, 'build']
      if (!oneFigure || !section.show)
        return report(bp, 'a construction needs the section to show one scene to start from')
      if (section.questions!.filter((o) => 'build' in o).length > 1)
        report(bp, 'a section has one construction to make')
      const scene = scenes[0]![1]
      if (scene.space !== 'euclidean')
        return report(bp, 'a construction to make is in the plane, for now')
      // A point that is quiet is there, and the reader cannot pick it: it can be what has to be found
      const quiet = new Set(section.quiet)
      const shown = new Set([...namesShown(scene, section)].filter((n) => !quiet.has(n)))
      q.then?.forEach((n, j) => checkName([...qp, 'then', j], n, scenes, report))
      let known = true
      q.goal.forEach((goal, j) =>
        goal.forEach((n, k) => {
          const p = [...qp, 'goal', j, k]
          const kind = checkName(p, n, scenes, report)
          if (!kind) known = false
          else if (!['point', 'segment', 'line', 'circle'].includes(kind))
            report(p, `${n} is a ${kind}: straightedge and compass do not draw one`)
          else if (shown.has(n)) report(p, `${n} is shown: the reader has it from the start`)
        }),
      )
      q.way.forEach(([tool], j) => {
        if (!q.build.includes(tool))
          report([...qp, 'way', j], `the reader does not have this tool: add ${tool} to build`)
      })
      if (!known) return
      const space = spaceOf(scene.space)
      const ground = { scene, shown: [...shown] }
      const drawing = drawingOf(space, ground, q.way)
      if (!drawing) report([...qp, 'way'], 'a move uses a point that is not in the figure yet')
      else if (!judge(space, ground, drawing, q.goal).done)
        report([...qp, 'way'], 'these moves do not draw any of the goals')
      return
    }
    if (!('number' in q)) return
    const names = measuredNames(q)
    if (names.length === 0) return
    if (!oneFigure)
      return report(
        [...qp, 'number'],
        scenes.length
          ? 'a question measures one figure: this section has several scenes'
          : 'a question that measures needs the section to have its scene',
      )
    const kinds = new Set<string>()
    const check = (p: Path, n: string) => {
      const kind = checkName(p, n, scenes, report, [...MEASURED])
      if (kind) kinds.add(kind)
    }
    if (typeof q.number.answer === 'string') check([...qp, 'number', 'answer'], q.number.answer)
    q.number.given?.forEach((n, j) => check([...qp, 'number', 'given', j], n))
    if (kinds.size > 1)
      report([...qp, 'number'], `a question mixes ${[...kinds].map(plural).join(' with ')}`)
  })

  const stepIds: string[] = []
  section.steps?.forEach((step, i) => {
    const sp = [...path, 'steps', i]
    if (allStepIds.has(step.id)) report([...sp, 'id'], `two steps are called "${step.id}"`)
    allStepIds.add(step.id)
    step.acts?.forEach((act, j) => checkState([...sp, 'acts', j], act))
    checkState(sp, step)
    checkMeasures([...sp, 'measure'], step.measure)
    step.refs.forEach((ref, j) => {
      const message = resolveRef(ref, lesson, ctx, stepIds, step.id)
      if (message) report([...sp, 'refs', j], message)
    })
    stepIds.push(step.id)
  })
}

/** What has a measure: a length, an opening, an area */
const MEASURED = ['segment', 'angle', 'polygon'] as const
/** A road is made of equal segments, and has a length as they do */
const LONG = [...MEASURED, 'road'] as const
const asLong = (kind: string) => (kind === 'road' ? 'segment' : kind)
const MARKS = {
  segment: 'marks go from one to three ticks',
  angle: 'marks go from one to three arcs',
  polygon: 'there are three patterns for areas',
}
const plural = (kind: string) => `${kind}s`

/** The scene whose points a scene has: the one a view is of, or itself */
export const baseOf = (def: Pick<LessonDef, 'views'>, scene: string): string =>
  def.views?.[scene]?.of ?? scene

/** Every view becomes a scene like the others, with its own map */
function expandViews(def: LessonDef, file: YamlFile, problems: Problem[]) {
  const scenes = { ...def.scenes }
  for (const [name, { of, ...own }] of Object.entries(def.views ?? {})) {
    const report = (path: Path, message: string) =>
      problems.push({ file: file.path, line: file.lineOf(path), message })
    const base = def.scenes?.[of]
    if (name in scenes) report(['views', name], `"${name}" is already the name of a scene`)
    else if (!base) report(['views', name, 'of'], `no scene "${of}" in this lesson`)
    else scenes[name] = { ...base, ...own }
  }
  if (def.views) def.scenes = scenes
}

/** A link in a text: [words](#/lesson/section/step) */
export const LINK = /\[([^\]]+)\]\(#\/([^)\s]*)\)/g

/** Every link in the texts of the lessons leads to a lesson, a section, a step or a card that exists */
function checkLinks(
  content: Content,
  textPaths: Map<string, Record<Language, string>>,
  problems: Problem[],
) {
  const exists = (address: string) => {
    const [lessonId, sectionId, stepId, ...extra] = address.split('/')
    if (extra.length > 0 || !lessonId) return false
    if (!sectionId) return content.lessons.has(lessonId) || lessonId in content.catalogue.cards
    const section = content.lessons.get(lessonId)?.def.sections.find((s) => s.id === sectionId)
    if (!section) return false
    return !stepId || Boolean(section.steps?.some((s) => s.id === stepId))
  }
  for (const [id, lesson] of content.lessons)
    for (const lang of LANGUAGES) {
      const path = textPaths.get(id)?.[lang] ?? ''
      for (const block of lesson.texts[lang].blocks.values())
        for (const text of [
          block.body,
          ...Object.values(block.parts),
          ...Object.values(block.fields),
        ])
          for (const m of text.matchAll(LINK))
            if (!exists(m[2]!))
              problems.push({
                file: path,
                line: block.line,
                where: `${block.kind} ${block.id}`,
                message: `the link to "#/${m[2]}" leads nowhere: no lesson, section, step or card has that address`,
              })
    }
}

function checkName(
  path: Path,
  name: string,
  scenes: [string, SceneDef][],
  report: Report,
  allowed?: string[],
): string | undefined {
  let kind: string | undefined
  for (const [sceneName, scene] of scenes) {
    const k = kindsOf(scene).get(name)
    if (!k) {
      report(path, `${name} is not in scene "${sceneName}"`)
      return undefined
    }
    if (allowed && !allowed.includes(k)) {
      report(
        path,
        `${name} is a ${k}: only ${allowed
          .map(plural)
          .join(', ')
          .replace(/, ([^,]*)$/, ' and $1')} can be measured or marked equal`,
      )
      return undefined
    }
    const def = scene.objects[name]
    if (allowed && def && 'segment' in def)
      if (def.segment.some((n) => kindsOf(scene).get(n) === 'ideal')) {
        report(path, `${name} goes on to infinity: it has no length`)
        return undefined
      }
    kind = k
  }
  return kind
}

/** Why a reference does not resolve, or undefined when it does. */
function resolveRef(
  ref: string,
  lesson: LessonDef,
  ctx: Context,
  earlierSteps: string[],
  current: string,
): string | undefined {
  const [prefix, ...rest] = ref.split('.')
  const name = rest.join('.')
  switch (prefix) {
    case 'def':
    case 'post':
    case 'cn':
    case 'prop':
    case 'thm':
      return ref in ctx.references
        ? undefined
        : `${ref} is not in references.yaml: add it, with its source and its text`
    case 'step':
      if (name === current) return 'a step cannot rest on itself'
      return earlierSteps.includes(name) ? undefined : `no earlier step "${name}" in this proof`
    case 'given':
      return lesson.givens?.includes(name) ? undefined : `no given "${name}": list it under givens`
    case 'assume':
      return lesson.assumptions && name in lesson.assumptions
        ? undefined
        : `no assumption "${name}": list it under assumptions`
    case 'choice':
      return lesson.choices?.includes(name)
        ? undefined
        : `no choice "${name}": list it under choices`
    default:
      return `unknown kind of reference "${prefix}"`
  }
}
