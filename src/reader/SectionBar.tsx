import { useEffect, useId, useRef } from 'react'
import { hrefOf } from '../route.ts'
import { strings } from '../strings.ts'

export interface SectionLink {
  address: string
  title: string
  seen: boolean
}

/**
 * Where the reader is in the lesson. One row that never scrolls, however many the sections: the one
 * open now, whose name unfolds the whole list, the ones beside it, and a strip with those seen.
 */
export function SectionBar({ sections, current }: { sections: SectionLink[]; current: number }) {
  const id = useId()
  const bar = useRef<HTMLElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const close = () => list.current?.hidePopover()

  // Another section by any way, the arrow keys too, folds the list
  useEffect(() => close(), [current])

  const beside = (index: number, name: (title: string) => string, sign: string) => {
    const to = sections[index]
    return to ? (
      <a
        className="section-beside"
        href={hrefOf({ page: 'lesson', address: to.address, highlight: false })}
        aria-label={name(to.title)}
        title={to.title}
      >
        <span aria-hidden="true">{sign}</span>
      </a>
    ) : (
      <span className="section-beside" />
    )
  }

  return (
    <nav className="section-bar" aria-label={strings.sections} ref={bar}>
      <div className="section-row">
        {beside(current - 1, strings.previousSection, '‹')}
        <button type="button" className="section-now" popoverTarget={id}>
          <span className="section-place">{strings.place(current + 1, sections.length)}</span>
          <span className="section-title">{sections[current]?.title}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2 4l4 4 4-4" />
          </svg>
        </button>
        {beside(current + 1, strings.nextSection, '›')}
      </div>
      <div className="section-strip" aria-hidden="true">
        {sections.map((s, i) => (
          <span key={s.address} className={i === current ? 'now' : s.seen ? 'seen-part' : ''} />
        ))}
      </div>
      <div
        id={id}
        popover="auto"
        className="section-list"
        ref={list}
        onBeforeToggle={(e) => {
          // Just under the bar, whose height depends on the size of the text
          const bottom = bar.current?.getBoundingClientRect().bottom ?? 0
          e.currentTarget.style.setProperty('--top', `${bottom}px`)
        }}
        onToggle={(e) => {
          if (e.newState === 'open')
            e.currentTarget.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' })
        }}
      >
        <ol>
          {sections.map((s, i) => (
            <li key={s.address}>
              <a
                href={hrefOf({ page: 'lesson', address: s.address, highlight: false })}
                aria-current={i === current ? 'page' : undefined}
                onClick={close}
              >
                <span className="topic-number" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  {s.title}
                  {s.seen && i !== current && (
                    <>
                      <span className="seen" aria-hidden="true">
                        ✓
                      </span>
                      <span className="visually-hidden">, {strings.seen}</span>
                    </>
                  )}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
