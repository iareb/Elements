import { useEffect, useId, useRef, type ReactNode } from 'react'
import { content } from '../content.ts'
import { lookup } from '../engine/lesson/state.ts'
import { go } from '../navigation.ts'
import { hrefOf } from '../route.ts'
import { LANG, strings } from '../strings.ts'
import { Markdown } from './Markdown.tsx'

/** Quick lookup: a term, a synonym or a proposition number, with the essential text in the result. */
export function Consulta({ query, tools }: { query: string; tools?: ReactNode }) {
  const input = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const results = lookup(content, query, LANG)

  useEffect(() => {
    document.title = `${strings.consulta} · ${strings.appName}`
    input.current?.focus()
  }, [])

  return (
    <div className="page consulta">
      <header className="bar">
        <a className="brand" href={hrefOf({ page: 'home' })}>
          {strings.appName}
        </a>
        <span className="lesson-title">{strings.consulta}</span>
        {tools}
      </header>
      <main className="page-body">
        <label htmlFor={inputId}>{strings.consultaLabel}</label>
        <input
          id={inputId}
          ref={input}
          type="search"
          value={query}
          placeholder={strings.consultaPlaceholder}
          autoComplete="off"
          // Typing replaces the address instead of adding to the history
          onChange={(e) => go({ page: 'consulta', query: e.target.value }, true)}
        />
        {query.trim() !== '' && (
          <ul className="results" aria-live="polite">
            {results.length === 0 && <li>{strings.noResults}</li>}
            {results.map((r) => (
              <li key={`${r.title} ${r.address}`}>
                <h2>{r.title}</h2>
                <Markdown text={r.text} />
                {r.address ? (
                  <a href={hrefOf({ page: 'lesson', address: r.address, highlight: true })}>
                    {strings.openSection}
                  </a>
                ) : (
                  <p className="note">{strings.noLessonYet}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
