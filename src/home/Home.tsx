import { useEffect, type ReactNode } from 'react'
import { Emblem } from '../art/Emblem.tsx'
import { content } from '../content.ts'
import { nextOnPath } from '../engine/lesson/topics.ts'
import { hrefOf } from '../route.ts'
import { LANG, strings } from '../strings.ts'
import { titleOf } from '../titles.ts'
import { useProgress } from '../progressStore.ts'
import { TopicsAside } from '../Topics.tsx'
import { stages } from '../stages.ts'
import { Areas } from './Areas.tsx'
import { PathMap } from './PathMap.tsx'
import { ProgressPanel } from './ProgressPanel.tsx'

const REPO = 'https://github.com/iareb/Elements'
const LEVELS = [1, 2, 3, 4] as const
const open = (address: string) => hrefOf({ page: 'lesson', address, highlight: false })

/** Where to begin or resume, the stages of the path as cards under their areas, the map of what rests on what folded under them, then one way into each level of the sample lesson. */
export function Home({ tools }: { tools?: ReactNode }) {
  const progress = useProgress()
  const sample = content.lessons.get(content.catalogue.sample)!
  const sampleTitle = sample.texts[LANG].title
  const first = [...content.lessons.keys()][0]!
  const last = progress.last && titleOf(progress.last) ? progress.last : undefined
  const bookmarks = progress.bookmarks.filter((b) => titleOf(b)).reverse()
  const next = nextOnPath(content, stages, progress.visited)

  useEffect(() => {
    document.title = strings.appName
  }, [])

  return (
    <div className="home-page">
      <main className="home">
        <div className="home-tools">{tools}</div>
        <header className="home-top">
          <div>
            <h1>{strings.appName}</h1>
            <p className="tagline">{strings.tagline}</p>
            <p className="home-actions">
              {last && (
                <a className="button primary" href={open(last)}>
                  {strings.resume}
                </a>
              )}
              <a className={last ? 'button' : 'button primary'} href={open(first)}>
                {strings.beginFromZero}
              </a>
              <a className="button" href={hrefOf({ page: 'consulta', query: '' })}>
                {strings.consulta}
              </a>
            </p>
            <p className="note">{last ? strings.resumeAt(titleOf(last)!) : strings.beginNote}</p>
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

        <section aria-labelledby="home-path">
          <h2 id="home-path">{strings.pathHeading}</h2>
          <p>{strings.pathIntro}</p>
          <Areas next={next} visited={progress.visited} />
          <details className="path-details">
            <summary>{strings.mapOpen}</summary>
            <p>{strings.mapExplain}</p>
            <PathMap />
          </details>
        </section>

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
      <TopicsAside />
    </div>
  )
}
