import { useId, useState } from 'react'
import type { Content, Lesson } from '../engine/lesson/load.ts'
import type { SectionDef } from '../engine/lesson/schema.ts'
import { addressOf } from '../engine/lesson/state.ts'
import { hrefOf } from '../route.ts'
import { strings } from '../strings.ts'
import { Markdown } from './Markdown.tsx'

const LANG = 'it'

interface Cited {
  ref: string
  label: string
  title: string
  text: string
  /** The lesson to open, for a proposition that has one (other than this lesson) */
  lesson?: string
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
  const [open, setOpen] = useState<string | undefined>(undefined)
  const boxId = useId()
  const cited = refs.map((ref) => resolve(ref, lesson, section, content))
  const shown = cited.find((c) => c.ref === open)

  return (
    <div className="citations">
      <p>
        <span className="rests-on">{strings.restsOn}:</span>{' '}
        {cited.map((c) => (
          <button
            key={c.ref}
            type="button"
            className="citation"
            aria-expanded={open === c.ref}
            aria-controls={boxId}
            onClick={() => setOpen(open === c.ref ? undefined : c.ref)}
          >
            {c.label}
          </button>
        ))}
      </p>
      <div id={boxId} className="citation-box" role="region" aria-live="polite" hidden={!shown}>
        {shown && (
          <>
            <h3>{shown.title}</h3>
            <Markdown text={shown.text} />
            <p className="citation-actions">
              {shown.lesson && (
                <a
                  href={hrefOf({
                    page: 'lesson',
                    address: addressOf({ lesson: shown.lesson, section: 'statement' }),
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
        label: r?.label ?? ref,
        title: b?.fields.title ?? ref,
        text: b?.body ?? '',
        lesson: r?.lesson && r.lesson !== lesson.def.id ? r.lesson : undefined,
      }
    }
  }
}
