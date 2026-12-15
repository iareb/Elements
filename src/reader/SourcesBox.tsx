import type { SectionCheck, SectionSource } from '../engine/lesson/state.ts'
import { strings } from '../strings.ts'

const REGISTER = 'https://github.com/iareb/Elements/blob/main/content/register.yaml'

/** "Fonti e verifiche": where every fact of a section, or of a card, comes from, and how it was checked. */
export function SourcesBox({
  sources,
  checks,
  measured = 0,
}: {
  sources: SectionSource[]
  checks: SectionCheck[]
  /** How many claims are checked on random figures */
  measured?: number
}) {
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
