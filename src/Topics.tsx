import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { content } from './content.ts'
import { filterTopics, nextOnPath, seenWhole, type Topic } from './engine/lesson/topics.ts'
import { LayoutChoice } from './LayoutChoice.tsx'
import { useProgress } from './progressStore.ts'
import { hrefOf } from './route.ts'
import { stages } from './stages.ts'
import { strings } from './strings.ts'
import { ThemeButton } from './ThemeButton.tsx'

/**
 * Every lesson under its stage, with a field that filters them by name. The stage of the lesson
 * open now is unfolded, or that of the next one to read; while filtering, all those left are.
 */
function TopicList({ current }: { current?: string }) {
  const id = useId()
  const { visited } = useProgress()
  const [query, setQuery] = useState('')
  const filtering = query.trim() !== ''
  const next = nextOnPath(content, stages, visited)
  const shown = useMemo(() => filterTopics(stages, query), [query])
  const count = shown.reduce((n, s) => n + s.topics.length, 0)
  const here = current ?? next

  return (
    <>
      <div className="topics-filter">
        <label className="visually-hidden" htmlFor={id}>
          {strings.topicsFilter}
        </label>
        <input
          id={id}
          type="search"
          value={query}
          placeholder={strings.topicsFilter}
          autoComplete="off"
          onChange={(e) => setQuery(e.target.value)}
        />
        <p className={filtering ? 'note' : 'visually-hidden'} role="status">
          {filtering && strings.topicsFound(count)}
        </p>
      </div>
      {shown.map((stage) => (
        <details
          // Folded or not by hand until the filter changes what is shown
          key={`${stage.theme} ${filtering}`}
          className="topics-stage"
          open={filtering || stage.topics.some((t) => t.id === here)}
        >
          <summary>
            {strings.stage(stage.number, stage.title)}
            <SeenCount topics={stage.topics} visited={visited} />
          </summary>
          <ol>
            {stage.topics.map((t) => {
              const lesson = content.lessons.get(t.id)
              return (
                <li key={t.id}>
                  <a
                    href={hrefOf({ page: 'lesson', address: t.id, highlight: false })}
                    aria-current={t.id === current ? 'page' : undefined}
                    className={lesson ? undefined : 'to-come'}
                  >
                    <span className="topic-number" aria-hidden="true">
                      {t.number}
                    </span>
                    <span>
                      {t.title}
                      {lesson && seenWhole(lesson, visited) && (
                        <>
                          <span className="seen" aria-hidden="true">
                            ✓
                          </span>
                          <span className="visually-hidden">, {strings.lessonSeen}</span>
                        </>
                      )}
                      {!lesson && <span className="topic-note">{strings.comingSoon}</span>}
                      {t.id === next && t.id !== current && (
                        <span className="topic-note next">{strings.nextOnPath}</span>
                      )}
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </details>
      ))}
      {filtering && (
        <p>
          <a href={hrefOf({ page: 'consulta', query: query.trim() })}>
            {strings.searchInConsulta(query.trim())}
          </a>
        </p>
      )}
    </>
  )
}

/** How many lessons of a stage were seen whole, once there is one */
function SeenCount({ topics, visited }: { topics: Topic[]; visited: string[] }) {
  const written = topics.flatMap((t) => content.lessons.get(t.id) ?? [])
  const whole = written.filter((l) => seenWhole(l, visited)).length
  if (whole === 0) return null
  return (
    <span className="topics-count">
      <span aria-hidden="true">
        {whole}/{written.length}
      </span>
      <span className="visually-hidden">, {strings.lessonsSeen(whole, written.length)}</span>
    </span>
  )
}

/** The list beside the home page, where the screen is wide enough */
export function TopicsAside() {
  return (
    <aside className="topics topics-aside" aria-labelledby="topics-aside">
      <h2 id="topics-aside">{strings.topicsHeading}</h2>
      <TopicList />
    </aside>
  )
}

/** The same list on every other page, in a panel that opens from the right */
export function TopicsButton({ current, reading }: { current?: string; reading?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  // The list is made when the panel opens, so it starts from the lesson open now
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const panel = dialog.current
    if (!open || !panel) return
    panel.showModal()
    panel.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' })
    // Ready to type where there is a keyboard; on a phone it would cover the list
    if (matchMedia('(pointer: fine)').matches)
      panel.querySelector('input')?.focus({ preventScroll: true })
  }, [open])

  // The dialog gives the focus back to the button; its own event may come later, so it is not waited for
  const close = () => {
    dialog.current?.close()
    setOpen(false)
  }

  return (
    <>
      <button
        type="button"
        className="topics-button"
        aria-haspopup="dialog"
        title={strings.topicsHeading}
        onClick={() => setOpen(true)}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M7 5h10M7 10h10M7 15h10M3 5h.01M3 10h.01M3 15h.01" />
        </svg>
        <span className="topics-label">{strings.topicsHeading}</span>
      </button>
      {open && (
        <dialog
          ref={dialog}
          className="topics topics-panel"
          aria-labelledby="topics-panel"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            // A press outside the list, or on one of its links, closes it
            const target = e.target as Element
            if (target === e.currentTarget || target.closest('a')) close()
          }}
        >
          <div className="topics-body">
            <div className="topics-top">
              <h2 id="topics-panel">{strings.topicsHeading}</h2>
              <ThemeButton />
              <button type="button" onClick={close}>
                {strings.close}
              </button>
            </div>
            {/* On a phone the bar leaves its room to the title of the lesson */}
            {reading && <LayoutChoice narrow />}
            <TopicList current={current} />
          </div>
        </dialog>
      )}
    </>
  )
}
