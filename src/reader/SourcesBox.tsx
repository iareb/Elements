import type { Content, Lesson } from '../engine/lesson/load.ts'
import type { SectionDef } from '../engine/lesson/schema.ts'
import { sectionSources } from '../engine/lesson/state.ts'
import { LANG, strings } from '../strings.ts'

const REGISTER = 'https://github.com/iareb/Elements/blob/main/content/register.yaml'

/** "Fonti e verifiche": where every fact of the section comes from, and how it was checked. */
export function SourcesBox({
  content,
  lesson,
  section,
}: {
  content: Content
  lesson: Lesson
  section: SectionDef
}) {
  const { sources, checks } = sectionSources(content, lesson, section, LANG)
  // Values only shown to the reader claim nothing
  const measured = [section, ...(section.steps ?? [])]
    .flatMap((s) => s.measure ?? [])
    .filter((m) => !('values' in m)).length
  const empty = sources.length === 0 && checks.length === 0 && measured === 0

  return (
    <details className="sources">
      <summary>{strings.sourcesAndChecks}</summary>
      {empty && <p>{strings.noFacts}</p>}
      {sources.length > 0 && (
        <ul>
          {sources.map((s) => (
            <li key={`${s.source} ${s.at}`}>
              {s.author}, <cite>{s.title}</cite> ({s.year}), {s.at}
              {s.url && (
                <>
                  {' · '}
                  <a href={s.url}>{strings.openSource}</a>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {checks.length > 0 && (
        <p>
          {strings.checksIntro}{' '}
          {checks.map((c, i) => (
            <span key={c.id}>
              {i > 0 && ', '}
              <a href={REGISTER}>{c.id}</a> ({strings.checkStatus[c.status]})
            </span>
          ))}
          .
        </p>
      )}
      {measured > 0 && <p>{strings.measuredClaims(measured)}</p>}
    </details>
  )
}
