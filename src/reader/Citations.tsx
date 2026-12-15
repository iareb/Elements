import { useId, useRef, useState } from 'react'
import type { Content, Lesson } from '../engine/lesson/load.ts'
import type { SectionDef } from '../engine/lesson/schema.ts'
import { addressOfReference } from '../engine/lesson/state.ts'
import { hrefOf } from '../route.ts'
import { LANG, strings } from '../strings.ts'
import { Markdown } from './Markdown.tsx'

interface Cited {
  ref: string
  label: string
  title: string
  text: string
  /** The section to open, for a reference with a lesson other than this one */
  address?: string
  /** What a proposition rests on, worth naming: other references */
  uses?: string[]
}

/** What a step rests on, as buttons; each opens its text in a box below, and focus stays on the button. */
export function Citations({
  refs,
  lesson,
  section,
  content,
}: {
  refs: string[]
  lesson: Lesson
  section: SectionDef
  content: Content
}) {
  /** The button pressed, and what its box shows: its own reference, or one that this uses */
  const [open, setOpen] = useState<{ from: string; shown: string } | undefined>(undefined)
  const boxId = useId()
  const box = useRef<HTMLDivElement>(null)
  const cited = refs.map((ref) => resolve(ref, lesson, section, content))
  const shown = open && resolve(open.shown, lesson, section, content)

  return (
    <div className="citations">
      <p>
        <span className="rests-on">{strings.restsOn}:</span>{' '}
        {cited.map((c) => (
          <button
            key={c.ref}
            type="button"
            className="citation"
            aria-expanded={open?.from === c.ref}
            aria-controls={boxId}
            onClick={() =>
              setOpen(open?.from === c.ref ? undefined : { from: c.ref, shown: c.ref })
            }
          >
            {c.label}
          </button>
        ))}
      </p>
      <div
        id={boxId}
        ref={box}
        tabIndex={-1}
        className="citation-box"
        role="region"
        aria-live="polite"
        hidden={!shown}
      >
        {shown && (
          <>
            <h3>{shown.title}</h3>
            <Markdown text={shown.text} />
            {shown.uses && (
              <p>
                <span className="rests-on">{strings.uses}:</span>{' '}
                {shown.uses.map((ref) => (
                  <button
                    key={ref}
                    type="button"
                    className="citation"
                    onClick={() => {
                      setOpen({ from: open.from, shown: ref })
                      // The button pressed goes away with the old text: the focus stays on the box
                      box.current?.focus()
                    }}
                  >
                    {resolve(ref, lesson, section, content).label}
                  </button>
                ))}
              </p>
            )}
            <p className="citation-actions">
              {shown.address && (
                <a
                  href={hrefOf({
                    page: 'lesson',
                    address: shown.address,
                    highlight: true,
                  })}
                >
                  {strings.openCitedLesson}
                </a>
              )}
              <button type="button" onClick={() => setOpen(undefined)}>
                {strings.close}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  )
}

function resolve(ref: string, lesson: Lesson, section: SectionDef, content: Content): Cited {
  const [prefix, ...rest] = ref.split('.')
  const name = rest.join('.')
  const blocks = lesson.texts[LANG].blocks
  const titled = (key: string) => blocks.get(key)
  switch (prefix) {
    case 'step': {
      const n = (section.steps ?? []).findIndex((s) => s.id === name) + 1
      const b = titled(`step ${name}`)
      return {
        ref,
        label: strings.earlierStep(n),
        title: b?.fields.title ?? '',
        text: b?.body ?? '',
      }
    }
    case 'given': {
      const b = titled(`given ${name}`)
      const title = b?.fields.title ?? name
      return { ref, label: strings.given(title), title, text: b?.body ?? '' }
    }
    case 'assume': {
      const b = titled(`assumption ${name}`)
      const title = b?.fields.title ?? name
      return { ref, label: strings.assumption(title), title, text: b?.body ?? '' }
    }
    case 'choice': {
      const b = titled(`choice ${name}`)
      const title = b?.fields.title ?? name
      return { ref, label: strings.choice(title), title, text: b?.body ?? '' }
    }
    default: {
      const r = content.references[ref]
      const b = content.referenceTexts[LANG].get(`ref ${ref}`)
      return {
        ref,
        label: r?.label[LANG] ?? ref,
        title: b?.fields.title ?? ref,
        text: b?.body ?? '',
        address: r && r.lesson !== lesson.def.id ? addressOfReference(r) : undefined,
        uses: r?.uses,
      }
    }
  }
}
