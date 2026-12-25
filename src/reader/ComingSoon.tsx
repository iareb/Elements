import { useEffect, type ReactNode } from 'react'
import { Brand } from '../Brand.tsx'
import { content } from '../content.ts'
import { Glyph } from '../art/Glyph.tsx'
import { cardSources } from '../engine/lesson/state.ts'
import { hrefOf } from '../route.ts'
import { stageWith } from '../stages.ts'
import { LANG, strings } from '../strings.ts'
import { titleOf } from '../titles.ts'
import { Markdown } from './Markdown.tsx'
import { SourcesBox } from './SourcesBox.tsx'

/** The card of a lesson not written yet: what it is about, how it will be made, where to start meanwhile. */
export function ComingSoon({ id, tools }: { id: string; tools?: ReactNode }) {
  const card = content.catalogue.cards[id]!
  const text = content.catalogueTexts[LANG].get(`card ${id}`)
  const title = text?.fields.title ?? id
  const stage = stageWith(id)!

  useEffect(() => {
    document.title = `${title} · ${strings.appName}`
  }, [title])

  return (
    <div className="page">
      <header className="bar">
        <Brand />
        <span className="lesson-title">
          <a href={hrefOf({ page: 'stage', theme: stage.theme })}>{stage.title}</a>
        </span>
        <a className="bar-link" href={hrefOf({ page: 'consulta', query: '' })}>
          {strings.consulta}
        </a>
        {tools}
      </header>
      <main className="page-body card-page">
        <p className="kicker">
          <span className="badge">{strings.comingSoon}</span> {strings.cardLevels(card.levels)}
        </p>
        <div className="card-top">
          <h1>{title}</h1>
          <Glyph id={id} />
        </div>
        <Markdown className="lead" text={text?.body ?? ''} />
        <h2>{strings.cardHow}</h2>
        <Markdown text={text?.parts.how ?? ''} />
        <h2>{strings.cardStart}</h2>
        <ul>
          {card.start.map((address) => (
            <li key={address}>
              <a href={hrefOf({ page: 'lesson', address, highlight: false })}>{titleOf(address)}</a>
            </li>
          ))}
        </ul>
        <SourcesBox {...cardSources(content, card, LANG)} />
      </main>
    </div>
  )
}
