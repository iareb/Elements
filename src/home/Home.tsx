import { useEffect, type ReactNode } from 'react'
import { Emblem } from '../art/Emblem.tsx'
import { Glyph } from '../art/Glyph.tsx'
import { content } from '../content.ts'
import { pathOf } from '../engine/lesson/graph.ts'
import type { Lesson } from '../engine/lesson/load.ts'
import { hrefOf } from '../route.ts'
import { LANG, strings } from '../strings.ts'
import { titleOf } from '../titles.ts'
import { useProgress } from '../progressStore.ts'
import { PathMap } from './PathMap.tsx'
import { ProgressPanel } from './ProgressPanel.tsx'

const REPO = 'https://github.com/iareb/Elements'
const stages = pathOf(content)
const LEVELS = [1, 2, 3, 4] as const
const open = (address: string) => hrefOf({ page: 'lesson', address, highlight: false })

/** Where to begin or resume, one way into each level of the sample lesson, then the whole path in stages, written or to come, with the map of what rests on what folded under it. */
export function Home({ tools }: { tools?: ReactNode }) {
  const progress = useProgress()
  const sample = content.lessons.get(content.catalogue.sample)!
  const sampleTitle = sample.texts[LANG].title
  const first = [...content.lessons.keys()][0]!
  const last = progress.last && titleOf(progress.last) ? progress.last : undefined
  const bookmarks = progress.bookmarks.filter((b) => titleOf(b)).reverse()
  const done = (lesson: Lesson) =>
    lesson.def.sections.every((s) => progress.visited.includes(`${lesson.def.id}/${s.id}`))
  /** The first lesson on the path not seen whole: where to go on */
  const next = stages
    .flatMap((s) => s.items)
    .find((i) => i.written && !done(content.lessons.get(i.id)!))?.id

  useEffect(() => {
    document.title = strings.appName
  }, [])

  return (
    <main className="home">
      <div className="home-tools">{tools}</div>
      <header className="home-top">
        <div>
          <h1>{strings.appName}</h1>
          <p className="tagline">{strings.tagline}</p>
          <p className="home-actions">
            <a className="button primary" href={open(first)}>
              {strings.beginFromZero}
            </a>
            <a className="button" href={hrefOf({ page: 'consulta', query: '' })}>
              {strings.consulta}
            </a>
          </p>
          {last ? (
            <p>
              {strings.resume}: <a href={open(last)}>{titleOf(last)}</a>
            </p>
          ) : (
            <p className="note">{strings.beginNote}</p>
          )}
        </div>
        <Emblem label={strings.emblem} />
      </header>

      {bookmarks.length > 0 && (
        <section aria-labelledby="home-bookmarks">
          <h2 id="home-bookmarks">{strings.bookmarks}</h2>
          <ul className="plain">
            {bookmarks.map((b) => (
              <li key={b}>
                <a href={open(b)}>{titleOf(b)}</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="home-levels">
        <h2 id="home-levels">{strings.levelsHeading}</h2>
        <p>{strings.levelsIntro(sampleTitle)}</p>
        <ol className="levels">
          {LEVELS.map((level) => {
            const first = sample.def.sections.find((s) => s.level === level)!
            const title = sample.texts[LANG].blocks.get(`section ${first.id}`)?.fields.title ?? ''
            return (
              <li key={level}>
                <p className="numeral" aria-hidden="true">
                  {level}
                </p>
                <h3>
                  <span className="visually-hidden">{strings.level(level)}: </span>
                  {strings.levels[level].name}
                </h3>
                <p>{strings.levels[level].what}</p>
                <p className="enter">
                  <a href={open(`${sample.def.id}/${first.id}`)}>{strings.enterLevel(title)}</a>
                </p>
              </li>
            )
          })}
        </ol>
      </section>

      <section aria-labelledby="home-path">
        <h2 id="home-path">{strings.pathHeading}</h2>
        <p>{strings.pathIntro}</p>
        {stages.map((stage, s) => {
          const text = content.catalogueTexts[LANG].get(`theme ${stage.theme}`)
          return (
            <section key={stage.theme} aria-labelledby={`theme-${stage.theme}`}>
              <h3 id={`theme-${stage.theme}`}>{strings.stage(s + 1, text?.fields.title ?? '')}</h3>
              <p className="note">{text?.body}</p>
              <ol className="route" start={stage.items[0]?.number}>
                {stage.items.map((item) => {
                  const lesson = content.lessons.get(item.id)
                  const isNext = item.id === next
                  return (
                    <li key={item.id} className={isNext ? 'next' : undefined}>
                      <span
                        className={lesson && done(lesson) ? 'route-number done' : 'route-number'}
                        aria-hidden="true"
                      >
                        {item.number}
                      </span>
                      <a className={lesson ? 'tile' : 'tile to-come'} href={open(item.id)}>
                        <Glyph id={item.id} />
                        <span className="tile-text">
                          {isNext && <span className="route-next">{strings.nextOnPath}</span>}
                          <span className="tile-title">
                            {lesson
                              ? lesson.texts[LANG].title
                              : content.catalogueTexts[LANG].get(`card ${item.id}`)?.fields.title}
                          </span>
                          <span className="tile-state">
                            {[
                              euclidOf(item.id),
                              strings.levelRange(levelsOf(item.id)),
                              item.after.length > 0 ? strings.after(item.after) : '',
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                          {lesson ? (
                            <Seen lesson={lesson} visited={progress.visited} />
                          ) : (
                            <span className="tile-state">{strings.comingSoon}</span>
                          )}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ol>
            </section>
          )
        })}
        <details className="path-details">
          <summary>{strings.mapOpen}</summary>
          <p>{strings.mapExplain}</p>
          <PathMap />
        </details>
      </section>

      <ProgressPanel />

      <footer>
        <p className="note">
          {strings.version(__APP_VERSION__)}. {strings.status}
        </p>
        <nav className="links">
          <a href={`${REPO}/issues/new?template=content_error.yml`}>{strings.reportError}</a>
          <a href={REPO}>{strings.sourceLink}</a>
          <a href={`${REPO}/blob/main/docs/roadmap.md`}>{strings.roadmapLink}</a>
        </nav>
      </footer>
    </main>
  )
}

/** The proposition a lesson treats, as a step names it: I.47 */
const euclidOf = (id: string) => {
  const ref = content.lessons.get(id)?.def.euclid
  return ref ? (content.references[ref]?.label[LANG] ?? '') : ''
}

/** The levels a lesson touches, in order: its sections' own, or those its card promises */
const levelsOf = (id: string) => {
  const lesson = content.lessons.get(id)
  const levels = lesson
    ? lesson.def.sections.map((s) => s.level)
    : (content.catalogue.cards[id]?.levels ?? [])
  return LEVELS.filter((l) => levels.includes(l))
}

/** How much of a lesson was opened, in words and as a bar */
function Seen({ lesson, visited }: { lesson: Lesson; visited: string[] }) {
  const total = lesson.def.sections.length
  const seen = lesson.def.sections.filter((s) =>
    visited.includes(`${lesson.def.id}/${s.id}`),
  ).length
  return (
    <span className="tile-state">
      {strings.sectionsSeen(seen, total)}
      <span className="bar-track" aria-hidden="true">
        <span className="bar-fill" style={{ width: `${(100 * seen) / total}%` }} />
      </span>
    </span>
  )
}
