import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Glyph } from '../art/Glyph.tsx'
import { Brand } from '../Brand.tsx'
import { content } from '../content.ts'
import type { Lesson } from '../engine/lesson/load.ts'
import {
  bending,
  countsOf,
  defaultPositions,
  evaluate,
  factorEnds,
  kindsOf,
  radiusOf,
  spaceOf,
  type Figure,
  withCounts,
} from '../engine/lesson/scene.ts'
import { restsOn, usedBy } from '../engine/lesson/graph.ts'
import { parseFormula } from '../engine/lesson/formula.ts'
import {
  aroundOf,
  claims,
  compareThreshold,
  countedOf,
  piecesOf,
  readings,
  sayings,
  valueIn,
} from '../engine/lesson/measure.ts'
import type {
  MeasureDef,
  QuestionDef,
  SceneDef,
  SectionDef,
  StepDef,
} from '../engine/lesson/schema.ts'
import { answerFor, rightTouch } from '../engine/lesson/question.ts'
import { actLinesOf, namesOf } from '../engine/lesson/textfile.ts'
import {
  namesIn,
  pointingAt,
  sceneWith,
  tintOf,
  tintsIn,
  type Tint,
} from '../engine/lesson/names.ts'
import {
  actsOf,
  addressOf,
  namesShown,
  pointsOf,
  sectionSources,
  visualState,
  type VisualState,
} from '../engine/lesson/state.ts'
import { geometryOf } from '../render/chart.ts'
import { FigureView } from '../render/FigureView.tsx'
import { useLayout } from '../layout.ts'
import { LayoutChoice } from '../LayoutChoice.tsx'
import { Level } from '../Level.tsx'
import { go } from '../navigation.ts'
import { setAnswer, toggleBookmark, visit } from '../progress.ts'
import { updateProgress, useProgress } from '../progressStore.ts'
import { hrefOf } from '../route.ts'
import { stageWith } from '../stages.ts'
import { LANG, strings } from '../strings.ts'
import { ActsBar } from './ActsBar.tsx'
import { BuildBar } from './BuildBar.tsx'
import { Citations } from './Citations.tsx'
import { SectionBar } from './SectionBar.tsx'
import { FigureNamesContext, tintClass, type FigureNames } from './figureNames.ts'
import { Markdown } from './Markdown.tsx'
import { Question } from './Question.tsx'
import { SourcesBox } from './SourcesBox.tsx'
import { useSwipe } from './useSwipe.ts'
import { useBuilding, type BuildQuestion } from './useBuilding.ts'
import { useUnrolling } from './useUnrolling.ts'

/** What a name in the text points at, and the state of the figure it belongs to */
interface Pointed {
  in: string
  objects: readonly string[]
}

interface Props {
  lesson: Lesson
  section: SectionDef
  step?: StepDef
  highlight: boolean
  /** Controls of the whole app, at the end of the bar */
  tools?: ReactNode
}

export function LessonReader({ lesson, section, step, highlight, tools }: Props) {
  const def = lesson.def
  const texts = lesson.texts[LANG]
  const block = (key: string) => texts.blocks.get(key)
  const layout = useLayout()
  // Positions of the free points of every scene, kept while the reader moves between steps
  // (points of the plane, the disk or the sphere: each scene's space knows them)
  const [positions, setPositions] = useState(() =>
    Object.fromEntries(
      Object.entries(def.scenes ?? {}).map(([name, scene]) => [
        name,
        defaultPositions(spaceOf(scene.space), scene) as Record<string, unknown>,
      ]),
    ),
  )
  // How many triangles are in a row: one number for the whole lesson, so spaces can be compared
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [message, setMessage] = useState<{ scene: string; text: string } | undefined>()
  const [exampleMessage, setExampleMessage] = useState<
    { scene: string; text: string } | undefined
  >()
  const [pickedExamples, setPickedExamples] = useState<Record<string, string | undefined>>({})
  const progress = useProgress()
  const stepBar = useRef<HTMLOListElement>(null)
  const textPane = useRef<HTMLElement>(null)

  const sections = def.sections
  const sectionIndex = sections.indexOf(section)
  const steps = section.steps
  const stepIndex = step && steps ? steps.indexOf(step) : -1
  const at = (s: SectionDef, st?: StepDef) =>
    addressOf({ lesson: def.id, section: s.id, step: st?.id })

  const here = at(section, step)
  useEffect(() => {
    updateProgress((p) => visit(p, addressOf({ lesson: def.id, section: section.id }), here))
  }, [def.id, section.id, here])
  const bookmarked = progress.bookmarks.includes(here)
  const answerTo = (q: QuestionDef) => answerFor(q, progress.answers[`${def.id}/${q.id}`])

  // Previous and next: through the steps of an open proof, otherwise through the sections
  const nextSection = sections[sectionIndex + 1]
  const previousSection = sections[sectionIndex - 1]
  const next =
    steps && step
      ? steps[stepIndex + 1]
        ? at(section, steps[stepIndex + 1])
        : nextSection && at(nextSection)
      : nextSection && at(nextSection)
  const previous =
    steps && step
      ? stepIndex > 0
        ? at(section, steps[stepIndex - 1])
        : at(section)
      : previousSection && at(previousSection)

  const stage = stageWith(def.id)!
  // After the last section, the lesson that follows in the path
  const lessons = [...content.lessons.values()]
  const nextLesson = lessons[lessons.indexOf(lesson) + 1]

  // The figure: the section's scene, in the state of this step (a closed proof shows its last step)
  // A section that compares several scenes shows one at a time, the one picked
  const [picked, setPicked] = useState<Record<string, string>>({})
  const sceneName = section.scene ?? picked[section.id] ?? section.scenes?.[0]
  const written = sceneName ? def.scenes?.[sceneName] : undefined
  const scene = useMemo(() => written && withCounts(written, counts), [written, counts])
  const geometry = scene && geometryOf(scene.space)
  const space = geometry?.space
  const shown = step ?? (steps ? steps[steps.length - 1] : undefined)
  const state = visualState(lesson, section, shown, sceneName)
  // A construction the reader makes on this figure
  const toBuild = step
    ? undefined
    : section.questions?.find((q): q is BuildQuestion => 'build' in q)
  const ground = useMemo(
    () =>
      toBuild && scene
        ? {
            scene,
            shown: [...namesShown(scene, section)].filter((n) => !section.quiet?.includes(n)),
          }
        : undefined,
    [toBuild, scene, section],
  )
  const building = useBuilding(
    `${def.id}/${section.id}`,
    toBuild,
    ground,
    toBuild && answerTo(toBuild),
    (a) => updateProgress((p) => setAnswer(p, `${def.id}/${toBuild!.id}`, a)),
  )
  const fitNames = useMemo(
    () => [
      // Room for what will be drawn: the scene has it, not shown
      ...(ground ? [...kindsOf(ground.scene).keys()] : []),
      ...new Set(
        (steps ?? [undefined]).flatMap((s) =>
          [
            visualState(lesson, section, s, sceneName),
            ...(actsOf(lesson, section, s, sceneName) ?? []),
          ].flatMap((st) => st?.visible ?? []),
        ),
      ),
    ],
    [lesson, section, steps, sceneName, ground],
  )
  // A step that unrolls: it opens complete, and the bar under the figure runs through its acts
  const acts = useMemo(
    () => actsOf(lesson, section, step, sceneName),
    [lesson, section, step, sceneName],
  )
  const unrolling = useUnrolling(here, acts?.length)
  const roaming = useMemo(() => meetingsOfLines(scene), [scene])
  /** Where the points are kept: the views of a scene share them */
  const kept = sceneName && (def.views?.[sceneName]?.of ?? sceneName)
  const scenePositions = kept ? positions[kept] : undefined
  const evaluation =
    scene && space && scenePositions ? evaluate(space, scene, scenePositions) : undefined
  const figure = evaluation?.ok ? evaluation.figure : undefined
  /** While a slider makes the figure grow the view keeps still: it holds the smallest and the largest */
  const ends = scene && scenePositions && factorEnds(scene)
  const atEnds = ends?.flatMap((s) => {
    const e = evaluate(space!, s, scenePositions!)
    return e.ok ? [e.figure] : []
  })
  const suspended = evaluation?.ok && evaluation.degenerate === 'suspend-measures'
  const figureMessage =
    message?.scene === sceneName
      ? message?.text
      : suspended
        ? evaluation.outsideOpenCircle
          ? strings.outsideOpenCircle
          : evaluation.oppositeEndpoints
            ? strings.antipodalMeasuresSuspended
            : strings.measuresSuspended
        : figure && scene?.missingPoint && !figure.has(scene.missingPoint.point)
          ? scene.missingPoint.text[LANG]
          : undefined

  const onMove = (name: string, to: unknown) => {
    if (!scene || !space || !sceneName || !kept || !scenePositions) return
    const moved = { ...scenePositions, [name]: to }
    const result = evaluate(space, scene, moved)
    if (!result.ok) return setMessage({ scene: sceneName, text: strings.cannotConstruct })
    if (result.degenerate === 'keep-last-valid')
      return setMessage({
        scene: sceneName,
        text: result.outsideOpenCircle
          ? strings.outsideOpenCircleKept
          : result.projectionUndefined
            ? strings.projectionKept
            : result.blockedSide
              ? strings.oppositeSidesKept
              : strings.degenerateKept,
      })
    if (building && !building.on(result.figure))
      return setMessage({ scene: sceneName, text: strings.cannotConstruct })
    setPositions((p) => ({ ...p, [kept]: moved }))
    if (pickedExamples[kept]) setPickedExamples((p) => ({ ...p, [kept]: undefined }))
    if (exampleMessage) setExampleMessage(undefined)
    setMessage(undefined)
  }

  const applyExample = (id?: string) => {
    if (!scene || !space || !sceneName || !kept) return
    const next = defaultPositions(space, scene, id)
    const result = evaluate(space, scene, next)
    if (!result.ok || result.degenerate === 'keep-last-valid')
      return setMessage({ scene: sceneName, text: strings.cannotConstruct })
    setPositions((p) => ({ ...p, [kept]: next }))
    setPickedExamples((p) => ({ ...p, [kept]: id }))
    const label = id && scene.examples?.[id]?.label[LANG]
    setMessage(undefined)
    setExampleMessage({
      scene: sceneName,
      text: label ? strings.figureExampleApplied(label) : strings.positionsReset,
    })
  }

  const sectionBlock = block(`section ${section.id}`)
  // Names above the figures; those a question asks about wait for its answer
  const captions = useMemo(() => {
    const all = namesOf(sectionBlock)
    const asked = new Set(
      (section.questions ?? []).flatMap((q) => ('touch' in q && !answerTo(q) ? q.touch : [])),
    )
    return Object.fromEntries(Object.entries(all).filter(([n]) => !asked.has(n)))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionBlock, section, progress.answers])
  const stepBlock = step && block(`step ${step.id}`)
  const title = stepBlock?.fields.title ?? sectionBlock?.fields.title ?? ''

  useEffect(() => {
    document.title = `${title} · ${texts.title} · ${strings.appName}`
  }, [title, texts.title])

  // The active step stays in sight; a new section starts from its top
  useEffect(() => {
    stepBar.current
      ?.querySelector('[aria-current="step"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [section.id, step?.id])
  useEffect(() => {
    textPane.current?.scrollTo({ top: 0 })
  }, [section.id])

  // Left and right arrows move through steps and sections, unless they are moving a point
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const target = e.target as Element
      if (target.closest('input, textarea, select, [data-point], dialog')) return
      const to = e.key === 'ArrowRight' ? next : e.key === 'ArrowLeft' ? previous : undefined
      if (!to) return
      e.preventDefault()
      go({ page: 'lesson', address: to, highlight: false })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, previous])

  // A horizontal swipe on the text, with a finger, does the same
  useSwipe(textPane, (way) => {
    const to = way === 'next' ? next : previous
    if (to) go({ page: 'lesson', address: to, highlight: false })
  })

  // Hold back readings while the learner predicts, works them out or compares by eye.
  const workingOut =
    !step &&
    section.questions?.some(
      (q) =>
        !answerTo(q) &&
        (q.reveal === 'measures' ||
          ('number' in q && typeof q.number.answer === 'string') ||
          ('touch' in q && q.is !== undefined)),
    )
  const measures = workingOut
    ? undefined
    : (step ?? section).measure?.filter(
        (m) => !m.scene || m.scene === sceneName || m.scene === kept,
      )
  // "Predict, then look": the figure waits for the answer
  const waiting = section.questions?.some((q) => q.reveal === 'figure' && !answerTo(q))
  const hasFigure = Boolean(figure && state && !waiting)
  // A name in the text points at its part of the figure: under the mouse, or once touched. What was
  // touched belongs to one state of the figure, and is forgotten in the next
  const stateKey = `${here} ${sceneName}`
  const [touchedName, setTouchedName] = useState<Pointed | undefined>()
  const [hovered, setHovered] = useState<Pointed | undefined>()
  const pointed = [hovered, touchedName].find((p) => p?.in === stateKey)?.objects
  const figureNames: FigureNames | undefined = hasFigure
    ? {
        find: (text, before) => namesIn(text, scene!, state!, before, (o) => figure!.has(o)),
        pointed,
        onPick: (objects) =>
          setTouchedName((t) =>
            t?.in === stateKey && t.objects.join() === objects.join()
              ? undefined
              : { in: stateKey, objects },
          ),
        onHover: (objects) => setHovered(objects && { in: stateKey, objects }),
      }
    : undefined
  // What is pointed at may have only its points in the scene: it is made for the occasion
  const pointedScene = scene && pointed ? sceneWith(scene, pointed) : scene
  const made =
    pointedScene !== scene && space && scenePositions
      ? evaluate(space, pointedScene!, scenePositions)
      : undefined
  const bare = made?.ok ? made.figure : figure
  const pointedFigure = (bare && building?.on(bare)) ?? bare
  const stateNow = state && building ? building.state(state) : state
  // An explanation that a question holds back comes after its answer, where the reader is
  const explainAfter =
    Boolean(sectionBlock?.parts.explain) && section.questions?.some((q) => q.reveal === 'figure')
  // The explanation and what goes deeper speak of the figure, and would give the answer away:
  // they wait with it
  const deeper = !waiting && (
    <>
      {sectionBlock?.parts.explain && (
        <Markdown text={sectionBlock.parts.explain} className="explain" />
      )}
      {sectionBlock?.parts.more && (
        <details className="more">
          <summary>{strings.more}</summary>
          <Markdown text={sectionBlock.parts.more} />
        </details>
      )}
    </>
  )
  // "Touch it in the figure": the first question still open, or the last one answered
  const touches = step ? [] : (section.questions ?? []).filter((q) => 'touch' in q)
  const touch = touches.find((q) => !answerTo(q)) ?? touches.at(-1)
  const touched = touch && answerTo(touch)
  // On a phone the question can be below the fold: a touch given before reading it is no answer
  const [read, setRead] = useState<ReadonlySet<string>>(new Set())
  const targets =
    touch && figure && (touched || read.has(touch.id))
      ? {
          names: touch.touch,
          picked: touched?.kind === 'touch' ? touched.object : undefined,
          right: touched ? rightTouch(touch, figure) : undefined,
          onPick: (object: string) =>
            updateProgress((p) =>
              setAnswer(p, `${def.id}/${touch.id}`, {
                kind: 'touch',
                object,
                correct: object === rightTouch(touch, figure),
              }),
            ),
        }
      : undefined

  return (
    <div className={`reader layout-${layout}`}>
      <header className="bar">
        <Brand />
        <span className="lesson-title">
          <span className="lesson-stage">
            <a href={hrefOf({ page: 'stage', theme: stage.theme })}>{stage.title}</a>
            <span aria-hidden="true"> › </span>
          </span>
          {texts.title}
        </span>
        <a className="bar-link" href={hrefOf({ page: 'consulta', query: '' })}>
          {strings.consulta}
        </a>
        <LayoutChoice />
        {tools}
      </header>

      <SectionBar
        current={sectionIndex}
        sections={sections.map((s) => ({
          address: at(s),
          title: block(`section ${s.id}`)?.fields.title ?? s.id,
          seen: progress.visited.includes(at(s)),
        }))}
      />

      <div className={hasFigure ? 'stage' : 'stage no-figure'}>
        {hasFigure && (
          <section className="figure-pane" aria-label={strings.viewControls}>
            {/* Zoom and pan belong to a scene: another one starts fitted */}
            <FigureView
              key={sceneName}
              figure={pointedFigure!}
              scene={pointedScene!}
              stateKey={stateKey}
              targets={targets}
              geometry={geometry!}
              state={pointed ? pointingAt(stateNow!, pointed) : stateNow!}
              picks={building && { names: building.points, onPick: building.pick }}
              acts={pointed ? acts?.map((a) => pointingAt(a, pointed)) : acts}
              at={unrolling.at}
              fitNames={fitNames}
              roaming={roaming}
              ends={atEnds}
              movable={Object.entries(scene!.points)
                .filter(([, p]) => p.movable)
                .map(([n]) => n)}
              onMove={onMove}
              title={title}
              description={stepBlock?.body ?? sectionBlock?.body ?? ''}
              captions={step ? undefined : captions}
            />
            <p className="figure-message" role="status">
              {figureMessage}
            </p>
            {scene?.examples && kept && (
              <div
                className="options scene-choice"
                role="group"
                aria-label={strings.figureExamples}
              >
                <span className="visually-hidden" role="status">
                  {exampleMessage?.scene === sceneName ? exampleMessage?.text : ''}
                </span>
                {Object.entries(scene.examples).map(([id, example]) => (
                  <button
                    key={id}
                    type="button"
                    className={pickedExamples[kept] === id ? 'option chosen' : 'option'}
                    aria-pressed={pickedExamples[kept] === id}
                    onClick={() => applyExample(id)}
                  >
                    {example.label[LANG]}
                  </button>
                ))}
                <button className="option" type="button" onClick={() => applyExample()}>
                  {strings.resetPositions}
                </button>
              </div>
            )}
            {building && <BuildBar building={building} />}
            {acts && (
              <ActsBar unrolling={unrolling} last={acts.length} lines={actLinesOf(stepBlock)} />
            )}
            <div className="counts">
              {countsOf(scene!, state!.visible).map((name) => {
                const count = scene!.counts![name]!
                const onChange = (n: number) => setCounts((c) => ({ ...c, [name]: n }))
                const slider =
                  name === scene!.radius ? 'radius' : name === scene!.roll?.by ? 'roll' : count.as
                return slider ? (
                  <Slider key={name} what={slider} count={count} onChange={onChange} />
                ) : (
                  <Stepper
                    key={name}
                    count={count}
                    words={ofFan(scene!, name) ? strings.faces : strings.triangles}
                    onChange={onChange}
                  />
                )
              })}
            </div>
            {measures && figure && (
              <Measures
                measures={measures}
                figure={figure}
                scene={scene!}
                state={state!}
                suspended={Boolean(suspended)}
              />
            )}
          </section>
        )}

        <FigureNamesContext value={figureNames}>
          <article className="text-pane" ref={textPane}>
            <div className="text-top">
              <p className="kicker">
                <Level level={section.level} />
              </p>
              <button
                type="button"
                className="bookmark"
                aria-pressed={bookmarked}
                aria-label={bookmarked ? strings.removeBookmark : strings.addBookmark}
                title={bookmarked ? strings.removeBookmark : strings.addBookmark}
                onClick={() => updateProgress((p) => toggleBookmark(p, here))}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M4.5 2.5h9v13L9 12l-4.5 3.5z" />
                </svg>
              </button>
            </div>
            <div className="text-title">
              <h1>{sectionBlock?.fields.title}</h1>
              {!hasFigure && <Glyph id={def.id} />}
            </div>
            {section.scenes && hasFigure && (
              <div className="scene-choice">
                <div className="options" role="group" aria-label={strings.chooseScene}>
                  {section.scenes.map((name) => (
                    <button
                      key={name}
                      type="button"
                      className={name === sceneName ? 'option chosen' : 'option'}
                      aria-pressed={name === sceneName}
                      onClick={() => setPicked((p) => ({ ...p, [section.id]: name }))}
                    >
                      {block(`scene ${name}`)?.fields.title ?? name}
                    </button>
                  ))}
                </div>
                <div aria-live="polite">
                  <Markdown text={block(`scene ${sceneName}`)?.body ?? ''} />
                </div>
              </div>
            )}
            {(!steps || !step) && sectionBlock && (
              <Markdown
                text={sectionBlock.body}
                className={[
                  'essential',
                  section.kind === 'statement' && 'statement',
                  highlight && 'highlighted',
                ]
                  .filter(Boolean)
                  .join(' ')}
              />
            )}
            {!step && !explainAfter && deeper}

            {!step &&
              section.questions?.map((q) => {
                const text = block(`question ${q.id}`)
                return (
                  text && (
                    <Question
                      key={q.id}
                      question={q}
                      text={text}
                      figure={figure}
                      suspended={Boolean(suspended)}
                      answer={answerTo(q)}
                      onSeen={() => setRead((s) => (s.has(q.id) ? s : new Set([...s, q.id])))}
                      onAnswer={(a) => updateProgress((p) => setAnswer(p, `${def.id}/${q.id}`, a))}
                    />
                  )
                )
              })}

            {!step && explainAfter && deeper}

            {steps && !step && (
              <a
                className="button primary"
                href={hrefOf({ page: 'lesson', address: at(section, steps[0]), highlight: false })}
              >
                {strings.openProof}
              </a>
            )}

            {steps && step && (
              <div className="proof">
                <ol className="step-bar" aria-label={strings.steps} ref={stepBar}>
                  {steps.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={hrefOf({ page: 'lesson', address: at(section, s), highlight: false })}
                        aria-current={s === step ? 'step' : undefined}
                        aria-label={`${strings.step(i + 1, steps.length)}: ${block(`step ${s.id}`)?.fields.title ?? ''}`}
                      >
                        {i + 1}
                      </a>
                    </li>
                  ))}
                </ol>
                <p className="kicker">{strings.step(stepIndex + 1, steps.length)}</p>
                <h2>{stepBlock?.fields.title}</h2>
                {stepBlock && <Markdown text={stepBlock.body} className="essential" />}
                <Citations
                  key={step.id}
                  refs={step.refs}
                  lesson={lesson}
                  section={section}
                  content={content}
                />
                {stepBlock?.parts.explain && (
                  <Markdown text={stepBlock.parts.explain} className="explain" />
                )}
                {stepBlock?.parts.more && (
                  <details className="more">
                    <summary>{strings.more}</summary>
                    <Markdown text={stepBlock.parts.more} />
                  </details>
                )}
              </div>
            )}

            <nav className="pager">
              {previous ? (
                <a
                  className="button"
                  href={hrefOf({ page: 'lesson', address: previous, highlight: false })}
                >
                  ← {strings.previous}
                </a>
              ) : (
                <span />
              )}
              {next && (
                <a
                  className="button primary"
                  href={hrefOf({ page: 'lesson', address: next, highlight: false })}
                >
                  {strings.next} →
                </a>
              )}
            </nav>
            {/* What the proofs rest on before they begin, and where they serve once they are over */}
            {sectionIndex === 0 && (
              <Around
                heading={strings.restsOnLessons}
                lessons={[...restsOn(content, def.id)].map(([id, refs]) => ({
                  id,
                  why: refs.map((r) => content.references[r]!.label[LANG]).join(', '),
                }))}
              />
            )}
            {!next && (
              <Around
                heading={strings.usedByLessons}
                lessons={usedBy(content, def.id).map((id) => ({ id }))}
              />
            )}
            {!next && nextLesson && (
              <p className="next-section">
                <a href={hrefOf({ page: 'lesson', address: nextLesson.def.id, highlight: false })}>
                  {strings.nextLesson(nextLesson.texts[LANG].title)}
                </a>
              </p>
            )}
            {!next && (
              <p className="next-section">
                <a href={hrefOf({ page: 'stage', theme: stage.theme })}>
                  {strings.wholeStage(stage.title)}
                </a>
              </p>
            )}

            <SourcesBox
              {...sectionSources(content, lesson, section, LANG)}
              // Values only shown to the reader claim nothing
              measured={
                [section, ...(steps ?? [])].flatMap((s) => s.measure ?? []).filter(claims).length
              }
            />
          </article>
        </FigureNamesContext>
      </div>
    </div>
  )
}

/** Other lessons this one is tied to, each with the results cited for it */
function Around({
  heading,
  lessons,
}: {
  heading: string
  lessons: { id: string; why?: string }[]
}) {
  if (lessons.length === 0) return null
  return (
    <section className="around">
      <h2>{heading}</h2>
      <ul>
        {lessons.map(({ id, why }) => (
          <li key={id}>
            <a href={hrefOf({ page: 'lesson', address: id, highlight: false })}>
              {content.lessons.get(id)!.texts[LANG].title}
            </a>
            {why && <span className="note"> ({why})</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** A section already opened: a tick, and the words for a screen reader */
/** The points of a scene where two lines, or a line and a sheet, meet, which can be as far away as you like */
function meetingsOfLines(scene: SceneDef | undefined): ReadonlySet<string> {
  if (!scene) return new Set()
  const kinds = kindsOf(scene)
  return new Set(
    Object.entries(scene.objects).flatMap(([name, def]) =>
      'pierce' in def ||
      ('intersection' in def && def.intersection.every((n) => kinds.get(n) === 'line'))
        ? [name]
        : [],
    ),
  )
}

/** How large the sphere is, how much the sheet is rolled, or an angle or a part of a wave */
function Slider({
  what,
  count,
  onChange,
}: {
  what: keyof typeof strings.sliders
  count: { at: number; from: number; to: number; by?: number }
  onChange: (n: number) => void
}) {
  const { name, value } = strings.sliders[what]
  return (
    <label className="stepper">
      <span>{name}</span>
      <input
        type="range"
        min={count.from}
        max={count.to}
        step={count.by}
        value={count.at}
        aria-valuetext={value(count.at)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <output>{value(count.at)}</output>
    </label>
  )
}

/** Whether a count says how many faces are around a corner */
const ofFan = (scene: SceneDef, count: string) =>
  Object.values(scene.objects).some((d) => 'fan' in d && d.fan.count === count)

/** Two buttons and the number between them */
function Stepper({
  count,
  words,
  onChange,
}: {
  count: { at: number; from: number; to: number }
  words: { name: string; fewer: string; more: string }
  onChange: (n: number) => void
}) {
  return (
    <div className="stepper" role="group" aria-label={words.name}>
      <span>{words.name}</span>
      <button
        type="button"
        aria-label={words.fewer}
        disabled={count.at <= count.from}
        onClick={() => onChange(count.at - 1)}
      >
        −
      </button>
      <output aria-live="polite">{count.at}</output>
      <button
        type="button"
        aria-label={words.more}
        disabled={count.at >= count.to}
        onClick={() => onChange(count.at + 1)}
      >
        +
      </button>
    </div>
  )
}

/** The mean radius of the Earth, in kilometres (NASA, Earth fact sheet: F-88) */
const EARTH_RADIUS = 6371

function Measures({
  measures,
  figure,
  scene,
  state,
  suspended,
}: {
  measures: MeasureDef[]
  figure: Figure<unknown>
  scene: SceneDef
  /** An angle or an area with something written in the figure is called by it; a part keeps its colour */
  state: VisualState
  suspended: boolean
}) {
  const { labels } = state
  const shown = readings(measures)
  const thresholds = new Map(
    measures.flatMap((m) =>
      'values' in m && m.threshold !== undefined ? [[m.values.join('+'), m.threshold]] : [],
    ),
  )
  // Two equal angles share their letter in the figure: here each needs its own name
  const letters = [...new Set(shown.flat())].map((n) => labels[n])
  const callOf = (n: string) => {
    const v = figure.get(n)
    const kind = v?.kind
    if (v?.kind === 'road') {
      const def = scene.objects[n]
      const [a, b, c] = def && 'row' in def ? def.row.triangle : []
      const piece = def && 'row' in def && def.row.next ? `${b}${def.row.next}` : `${a}${c}`
      return `${v.stops.length - 1}·${piece}`
    }
    const written = kind === 'angle' || kind === 'polygon' ? labels[n] : undefined
    // A sum written in the figure, α + β, is no name: beside the sum of α and β it would say nothing
    const letter = written?.includes(' ') ? undefined : written
    if (letter && letters.filter((l) => l === letter).length === 1) return letter
    // An area with nothing written in it is called by the corners of its figure
    return kind === 'polygon' ? strings.area(pointsOf(scene, n).join('')) : n
  }
  // On the sphere a length is the angle at the centre, in degrees; on the Earth, in kilometres
  const sphere = scene.space === 'sphere'
  // With a radius the reader changes, lengths and areas are in the unit the radius is in
  const radius = scene.radius === undefined ? undefined : radiusOf(scene)
  const lengthOf = (radians: number) =>
    radius !== undefined
      ? radians * radius
      : !sphere
        ? radians
        : scene.earth
          ? radians * EARTH_RADIUS
          : (radians * 180) / Math.PI
  // An area on the sphere is a share of the whole sphere; on the Earth, square kilometres. In the
  // hyperbolic plane it is what the angles lack (F-40), so it is read in degrees
  const hyperbolic = scene.space === 'poincare-disk'
  const areaOf = (area: number) =>
    radius !== undefined
      ? area * radius ** 2
      : hyperbolic
        ? (area * 180) / Math.PI
        : !sphere
          ? area
          : scene.earth
            ? area * EARTH_RADIUS ** 2
            : (100 * area) / (4 * Math.PI)
  type Pieces = ({ text: string } & Tint)[]
  /** A value alone wears the colour of its part, number and all; in a sum each name has its own */
  const tinted = (names: string[], write: (called: string) => string): Pieces => {
    const called = names.map(callOf)
    const all = write(called.join(' + '))
    if (names.length === 1) return [{ text: all, ...tintOf(state, names[0]!) }]
    return [
      ...names.flatMap((n, i) => [
        ...(i > 0 ? [{ text: ' + ' }] : []),
        { text: called[i]!, ...tintOf(state, n) },
      ]),
      { text: all.slice(called.join(' + ').length) },
    ]
  }
  const values: Pieces[] = shown.flatMap((names): Pieces[] => {
    let total = 0
    let unit: 'degrees' | 'length' | 'area' = 'length'
    for (const n of names) {
      const v = figure.get(n)
      if (v?.kind === 'segment' || v?.kind === 'road') {
        total += lengthOf(v.length)
        if (sphere && !scene.earth && radius === undefined) unit = 'degrees'
      } else if (v?.kind === 'polygon' && !suspended) {
        total += areaOf(v.area)
        unit = 'area'
      } else if (v?.kind === 'angle' && !suspended) {
        total += v.degrees
        unit = 'degrees'
      } else return []
    }
    // An angle whose sides have no direction, with two points in one place: there is none to show
    if (!Number.isFinite(total)) return []
    const write =
      unit === 'area' && hyperbolic
        ? strings.defect
        : unit === 'area' && sphere && radius === undefined
          ? scene.earth
            ? strings.squareKilometres
            : strings.shareOfSphere
          : unit === 'degrees'
            ? strings.degrees
            : sphere && scene.earth
              ? strings.kilometres
              : strings.length
    const reading = tinted(names, (called) => write(called, total))
    const threshold = thresholds.get(names.join('+'))
    if (threshold === undefined) return [reading]
    const relation = compareThreshold(total, threshold)
    const comparison = tinted(names, (called) =>
      strings.threshold(called, relation, threshold, unit === 'degrees'),
    )
    return strings.roundedToThreshold(total, threshold) && relation !== '='
      ? [reading, comparison, [{ text: strings.roundedThreshold }]]
      : [reading, comparison]
  })
  for (const m of measures) {
    const v = 'curvature' in m && !suspended ? figure.get(m.curvature) : undefined
    if (!('curvature' in m) || v?.kind !== 'polygon') continue
    const { area, excess } = bending(scene, v)
    // Not −0,00 for what is 0 but for rounding
    const clean = (n: number) => (Math.abs(n) < 0.005 ? 0 : n)
    values.push(
      tinted([m.curvature], (called) => strings.length(called, area)),
      [{ text: strings.excess(clean(excess)) }],
      [{ text: strings.forEachUnit(clean(excess / area)) }],
    )
  }
  for (const m of measures) {
    if (sayings(m) && !suspended)
      values.push([
        {
          text: 'aligned' in m ? strings.aligned(m.aligned) : strings.concurrent(m.concurrent),
        },
      ])
    if ('counted' in m) {
      // Each number in the colour its pieces have in the figure, in the sum too
      const counts = countedOf(scene, m.counted)
      const tints = piecesOf(scene, m.counted).map((n) => (n ? tintOf(state, n) : {}))
      values.push(...counts.map((n, i) => [{ text: strings.counted[i]!(n), ...tints[i] }]))
      values.push([
        ...counts.flatMap((n, i) => [
          ...(i ? [{ text: i === 1 ? ' − ' : ' + ' }] : []),
          { text: `${n}`, ...tints[i] },
        ]),
        { text: strings.gives(counts[0] - counts[1] + counts[2]) },
      ])
    }
    if ('coordinates' in m)
      for (const n of m.coordinates) {
        const v = figure.get(n)
        if (v?.kind === 'point')
          values.push([{ text: strings.coordinates(n, ...spaceOf(scene.space).toScene(v.at)) }])
      }
    if ('read' in m)
      for (const [name, formula] of Object.entries(m.read)) {
        const value = valueIn(parseFormula(formula), scene, figure)
        if (value === undefined) continue
        const pieces: Pieces = tintsIn(name, scene, state)
        const number = strings.read(name, value).slice(name.length)
        // One name and nothing else: the number wears its colour too
        values.push(
          pieces.length === 1
            ? [{ ...pieces[0]!, text: name + number }]
            : [...pieces, { text: number }],
        )
      }
  }
  // Said once, then the sums: each in the colour of its faces
  const arounds = measures.flatMap((m) => ('around' in m ? [m.around] : []))
  arounds.forEach((name, i) => {
    const sum = { text: strings.anglesTimes(...aroundOf(scene, name)), ...tintOf(state, name) }
    values.push(i ? [sum] : [{ text: strings.around }, sum])
  })
  if (values.length === 0) return null
  return (
    <div className="measures" aria-live="polite">
      <h2>{strings.measures}</h2>
      <p className="values">
        {values.map((v, i) => (
          <span key={i}>
            {v.map(({ text, ...tint }, j) => (
              <span key={j} className={tintClass(tint)}>
                {text}
              </span>
            ))}
          </span>
        ))}
      </p>
      <p className="note">{strings.measuresNote}</p>
    </div>
  )
}
