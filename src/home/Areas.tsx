import { Glyph } from '../art/Glyph.tsx'
import { content } from '../content.ts'
import { areasOf, seenWhole, shareSeen, type TopicStage } from '../engine/lesson/topics.ts'
import { hrefOf } from '../route.ts'
import { levelsOf, stages } from '../stages.ts'
import { LANG, strings } from '../strings.ts'

const areas = areasOf(content, stages, LANG)

/** The whole path at a glance: a card for each stage, under the name of its area */
export function Areas({ next, visited }: { next?: string; visited: string[] }) {
  return areas.map(({ area, title, about, stages }) => (
    <section key={area} className="path-area" aria-labelledby={`area-${area}`}>
      <h3 id={`area-${area}`}>{title}</h3>
      <p className="note">{about}</p>
      <ul className="stage-cards">
        {stages.map((stage) => (
          <li key={stage.theme}>
            <StageCard stage={stage} next={next} visited={visited} />
          </li>
        ))}
      </ul>
    </section>
  ))
}

/** A stage: the drawings of its lessons, what it is about, and how much of it was seen */
function StageCard({
  stage,
  next,
  visited,
}: {
  stage: TopicStage
  next?: string
  visited: string[]
}) {
  const written = stage.topics.flatMap((t) => content.lessons.get(t.id) ?? [])
  const whole = written.filter((l) => seenWhole(l, visited)).length
  const here = stage.topics.some((t) => t.id === next)
  const className = ['stage-card', here && 'next', written.length === 0 && 'to-come']
  return (
    <a
      className={className.filter(Boolean).join(' ')}
      href={hrefOf({ page: 'stage', theme: stage.theme })}
    >
      <span className="stage-glyphs">
        {stage.topics.map((t) => (
          <Glyph key={t.id} id={t.id} />
        ))}
      </span>
      <span className="stage-kicker">
        {strings.stageNumber(stage.number)}
        {here && <span className="route-next">{strings.nextIsHere}</span>}
      </span>
      <span className="tile-title">{stage.title}</span>
      <span className="stage-about">
        {content.catalogueTexts[LANG].get(`theme ${stage.theme}`)?.body}
      </span>
      <span className="tile-state">
        {written.length === 0
          ? strings.lessonsToCome(stage.topics.length)
          : strings.lessonsSeen(whole, written.length)}
        {' · '}
        {strings.levelRange(levelsOf(...stage.topics.map((t) => t.id)))}
      </span>
      {written.length > 0 && (
        <span className="stage-parts" aria-hidden="true">
          {written.map((l) => (
            <span key={l.def.id} className="bar-track">
              <span className="bar-fill" style={{ width: `${100 * shareSeen(l, visited)}%` }} />
            </span>
          ))}
        </span>
      )}
    </a>
  )
}
