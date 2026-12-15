import { useEffect, useId, useRef, type ReactNode } from 'react'
import { content } from '../content.ts'
import { lookup, LOOKUP_GROUPS } from '../engine/lesson/state.ts'
import { go } from '../navigation.ts'
import { hrefOf } from '../route.ts'
import { LANG, strings } from '../strings.ts'
import { Markdown } from './Markdown.tsx'

/**
 * Quick lookup: every definition, postulate, common notion and proposition, with its text at
 * once. What is typed filters the list, by term, synonym or proposition number.
 */
export function Consulta({ query, tools }: { query: string; tools?: ReactNode }) {
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const results = lookup(content, query, LANG)
  const groups = LOOKUP_GROUPS.map((group) => ({
    group,
    items: results.filter((r) => r.group === group),
  })).filter((g) => g.items.length > 0)

  useEffect(() => {
    document.title = `${strings.consulta} · ${strings.appName}`
    // Ready to type where there is a keyboard; on a phone it would cover the list
    if (matchMedia('(pointer: fine)').matches) input.current?.focus({ preventScroll: true })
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
        <h1 className="visually-hidden">{strings.consulta}</h1>
        <div className="filter">
          <label htmlFor={`${id}-filter`}>{strings.consultaLabel}</label>
          <input
            id={`${id}-filter`}
            ref={input}
            type="search"
            value={query}
            placeholder={strings.consultaPlaceholder}
            autoComplete="off"
            // Typing replaces the address instead of adding to the history
            onChange={(e) => {
              go({ page: 'consulta', query: e.target.value }, true)
              window.scrollTo({ top: 0 })
            }}
          />
          <p className="note" role="status">
            {results.length === 0 ? strings.noResults : strings.lookupCount(results.length)}
          </p>
        </div>
        {groups.map(({ group, items }) => (
          <section key={group} aria-labelledby={`${id}-${group}`}>
            <h2 className="group" id={`${id}-${group}`}>
              {strings.lookupGroups[group]}
            </h2>
            <ul className="results">
              {items.map((r) => (
                <li key={`${r.title} ${r.address}`}>
                  <h3>{r.title}</h3>
                  <Markdown text={r.text} />
                  {r.address ? (
                    <a href={hrefOf({ page: 'lesson', address: r.address, highlight: true })}>
                      {strings.openSection}
                    </a>
                  ) : (
                    r.card && (
                      <a href={hrefOf({ page: 'lesson', address: r.card, highlight: false })}>
                        {strings.openCard}
                      </a>
                    )
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </div>
  )
}
