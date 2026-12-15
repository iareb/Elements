import { useEffect, type ReactNode } from 'react'
import { Emblem } from '../art/Emblem.tsx'
import { Glyph } from '../art/Glyph.tsx'
import { content } from '../content.ts'
import type { Lesson } from '../engine/lesson/load.ts'
import { hrefOf } from '../route.ts'
import { LANG, strings } from '../strings.ts'
import { titleOf } from '../titles.ts'
import { useProgress } from '../progressStore.ts'
import { ProgressPanel } from './ProgressPanel.tsx'

const REPO = 'https://github.com/iareb/Elements'
const LEVELS = [1, 2, 3, 4] as const
const open = (address: string) => hrefOf({ page: 'lesson', address, highlight: false })

/** Where to begin or resume, the sample lesson by level, then the whole map, written or to come. */
export function Home({ tools }: { tools?: ReactNode }) {
  const progress = useProgress()
  const sample = content.lessons.get(content.catalogue.sample)!
  const sampleTitle = sample.texts[LANG].title
  const last = progress.last && titleOf(progress.last) ? progress.last : undefined
  const bookmarks = progress.bookmarks.filter((b) => titleOf(b)).reverse()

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
            <a className="button primary" href={open(sample.def.id)}>
              {strings.begin(sampleTitle)}
            </a>
            <a className="button" href={hrefOf({ page: 'consulta', query: '' })}>
              {strings.consulta}
            </a>
          </p>
          {last && (
            <p>
              {strings.resume}: <a href={open(last)}>{titleOf(last)}</a>
            </p>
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
          {LEVELS.map((level) => (
            <li key={level}>
              <p className="numeral" aria-hidden="true">
                {level}
              </p>
              <h3>
                <span className="visually-hidden">{strings.level(level)}: </span>
                {strings.levels[level].name}
              </h3>
              <p>{strings.levels[level].what}</p>
              <ul className="plain">
                {sectionsAt(sample, level).map((s) => {
                  const address = `${sample.def.id}/${s.id}`
                  return (
                    <li key={s.id}>
                      <a href={open(address)}>
                        {sample.texts[LANG].blocks.get(`section ${s.id}`)?.fields.title}
                      </a>
                      {progress.visited.includes(address) && (
                        <>
                          <span className="seen" aria-hidden="true">
                            ✓
                          </span>
                          <span className="visually-hidden">, {strings.seen}</span>
                        </>
                      )}
                    </li>
                  )
                })}
              </ul>
              <Also level={level} except={sample} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="home-map">
        <h2 id="home-map">{strings.mapHeading}</h2>
        <p>{strings.mapIntro}</p>
        {content.catalogue.themes.map((theme) => {
          const text = content.catalogueTexts[LANG].get(`theme ${theme.id}`)
          return (
            <section key={theme.id} aria-labelledby={`theme-${theme.id}`}>
              <h3 id={`theme-${theme.id}`}>{text?.fields.title}</h3>
              <p className="note">{text?.body}</p>
              <ul className="map">
                {theme.items.map((id) => {
                  const lesson = content.lessons.get(id)
                  return (
                    <li key={id}>
                      <a className={lesson ? 'tile' : 'tile to-come'} href={open(id)}>
                        <Glyph id={id} />
                        <span className="tile-text">
                          <span className="tile-title">
                            {lesson
                              ? lesson.texts[LANG].title
                              : content.catalogueTexts[LANG].get(`card ${id}`)?.fields.title}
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
              </ul>
            </section>
          )
        })}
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

const sectionsAt = (lesson: Lesson, level: number) =>
  lesson.def.sections.filter((s) => s.level === level)

/** The other lessons that have something at a level, each opened at its first section there */
function Also({ level, except }: { level: number; except: Lesson }) {
  const others = [...content.lessons.values()].flatMap((lesson) => {
    const first = lesson === except ? undefined : sectionsAt(lesson, level)[0]
    return first ? [{ lesson, address: `${lesson.def.id}/${first.id}` }] : []
  })
  if (others.length === 0) return null
  return (
    <div className="also">
      <p className="note">{strings.alsoAtLevel}</p>
      <ul className="plain">
        {others.map(({ lesson, address }) => (
          <li key={address}>
            <a href={open(address)}>{lesson.texts[LANG].title}</a>
          </li>
        ))}
      </ul>
    </div>
  )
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
