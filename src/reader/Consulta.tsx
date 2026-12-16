import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Brand } from '../Brand.tsx'
import { content } from '../content.ts'
import {
  lookup,
  LOOKUP_GROUPS,
  LOOKUP_TOPICS,
  type LookupOrder,
  type LookupResult,
} from '../engine/lesson/state.ts'
import { go } from '../navigation.ts'
import { hrefOf } from '../route.ts'
import { LANG, strings } from '../strings.ts'
import { Markdown } from './Markdown.tsx'

const ORDERS = Object.keys(strings.sorts) as LookupOrder[]
const ORDER_KEY = 'elements.definitions'

function savedOrder(): LookupOrder {
  const saved = localStorage.getItem(ORDER_KEY)
  return ORDERS.find((o) => o === saved) ?? 'topic'
}

/**
 * Quick lookup: every definition, postulate, common notion and proposition, with its text at
 * once. What is typed filters the list, by term, synonym or proposition number. The definitions
 * are under their topics, unless the reader sorts them otherwise.
 */
export function Consulta({ query, tools }: { query: string; tools?: ReactNode }) {
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const [order, setOrder] = useState(savedOrder)
  const filtering = query.trim() !== ''
  const results = lookup(content, query, LANG, order)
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
        <Brand />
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
            {group === 'definition' && !filtering && (
              <div className="sort" role="group" aria-label={strings.sortBy}>
                {ORDERS.map((o) => (
                  <button
                    key={o}
                    type="button"
                    className={o === order ? 'option chosen' : 'option'}
                    aria-pressed={o === order}
                    onClick={() => {
                      setOrder(o)
                      localStorage.setItem(ORDER_KEY, o)
                    }}
                  >
                    {strings.sorts[o]}
                  </button>
                ))}
              </div>
            )}
            {group === 'definition' && !filtering && order === 'topic' ? (
              LOOKUP_TOPICS.map((topic) => {
                const own = items.filter((r) => r.topic === topic)
                return (
                  own.length > 0 && (
                    <section key={topic} aria-labelledby={`${id}-${topic}`}>
                      <h3 className="topic" id={`${id}-${topic}`}>
                        {strings.topics[topic]}
                      </h3>
                      <Results items={own} under="topic" />
                    </section>
                  )
                )
              })
            ) : (
              <Results items={items} />
            )}
          </section>
        ))}
      </main>
    </div>
  )
}

/** Entries with their text at once; under a topic their names are one heading lower */
function Results({ items, under }: { items: LookupResult[]; under?: 'topic' }) {
  const Name = under ? 'h4' : 'h3'
  return (
    <ul className="results">
      {items.map((r) => (
        <li key={`${r.title} ${r.address}`}>
          <Name>{r.title}</Name>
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
  )
}
