import { useEffect, type ReactNode } from 'react'
import { Glyph } from '../art/Glyph.tsx'
import { Brand } from '../Brand.tsx'
import { content } from '../content.ts'
import type { Lesson } from '../engine/lesson/load.ts'
import { nextOnPath, seenWhole, shareSeen, type TopicStage } from '../engine/lesson/topics.ts'
import { useProgress } from '../progressStore.ts'
import { hrefOf } from '../route.ts'
import { levelsOf, stageOf, stages } from '../stages.ts'
import { LANG, strings } from '../strings.ts'

/** A stage of the path: its lessons in order, and the way to the stages beside it */
export function StagePage({ theme, tools }: { theme: string; tools?: ReactNode }) {
  const { visited } = useProgress()
  const stage = stageOf(theme)!
  const next = nextOnPath(content, stages, visited)
  // Stages count from 1, so these are the places before and after it
  const [before, after] = [stages[stage.number - 2], stages[stage.number]]

  useEffect(() => {
    document.title = `${stage.title} · ${strings.appName}`
  }, [stage.title])

  return (
    <div className="page">
      <header className="bar">
        <Brand />
        <span className="lesson-title" />
        <a className="bar-link" href={hrefOf({ page: 'consulta', query: '' })}>
          {strings.consulta}
        </a>
        {tools}
      </header>
      <main className="page-body stage-page">
        <p className="kicker">
          {content.catalogueTexts[LANG].get(`area ${stage.area}`)?.fields.title}
          {' · '}
          {strings.stageOf(stage.number, stages.length)}
        </p>
        <h1>{stage.title}</h1>
        <p className="lead">{content.catalogueTexts[LANG].get(`theme ${theme}`)?.body}</p>
        <ol className="route" start={stage.topics[0]?.number}>
          {stage.topics.map((item) => {
            const lesson = content.lessons.get(item.id)
            const isNext = item.id === next
            return (
              <li key={item.id} className={isNext ? 'next' : undefined}>
                <span
                  className={
                    lesson && seenWhole(lesson, visited) ? 'route-number done' : 'route-number'
                  }
                  aria-hidden="true"
                >
                  {item.number}
                </span>
                <a
                  className={lesson ? 'tile' : 'tile to-come'}
                  href={hrefOf({ page: 'lesson', address: item.id, highlight: false })}
                >
                  <Glyph id={item.id} />
                  <span className="tile-text">
                    {isNext && <span className="route-next">{strings.nextOnPath}</span>}
                    <span className="tile-title">{item.title}</span>
                    <span className="tile-state">
                      {[
                        item.euclid,
                        strings.levelRange(levelsOf(item.id)),
                        item.after.length > 0 ? strings.after(item.after) : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                    {lesson ? (
                      <Seen lesson={lesson} visited={visited} />
                    ) : (
                      <span className="tile-state">{strings.comingSoon}</span>
                    )}
                  </span>
                </a>
              </li>
            )
          })}
        </ol>
        <nav className="stage-pager" aria-label={strings.stagesBeside}>
          {before ? <Beside stage={before} label={strings.stageBefore} /> : <span />}
          {after && <Beside stage={after} label={strings.stageAfter} />}
        </nav>
      </main>
    </div>
  )
}

function Beside({ stage, label }: { stage: TopicStage; label: string }) {
  return (
    <a href={hrefOf({ page: 'stage', theme: stage.theme })}>
      <span className="tile-state">{label}</span>
      <span className="tile-title">{stage.title}</span>
    </a>
  )
}

/** How much of a lesson was opened, in words and as a bar */
function Seen({ lesson, visited }: { lesson: Lesson; visited: string[] }) {
  const total = lesson.def.sections.length
  const share = shareSeen(lesson, visited)
  return (
    <span className="tile-state">
      {strings.sectionsSeen(Math.round(share * total), total)}
      <span className="bar-track" aria-hidden="true">
        <span className="bar-fill" style={{ width: `${100 * share}%` }} />
      </span>
    </span>
  )
}
