import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import {
  fill,
  judgeNumber,
  measure,
  parseReply,
  rounded,
  type Answer,
  type Measured,
} from '../engine/lesson/question.ts'
import type { Figure } from '../engine/lesson/scene.ts'
import type { QuestionDef } from '../engine/lesson/schema.ts'
import type { TextBlock } from '../engine/lesson/textfile.ts'
import { strings } from '../strings.ts'
import { Markdown } from './Markdown.tsx'

interface Props {
  question: QuestionDef
  text: TextBlock
  /** The section's figure as it is now: a number question reads its measures there */
  figure?: Figure<unknown>
  /** Angles and areas are not to be read off a flat triangle */
  suspended: boolean
  answer?: Answer
  onAnswer: (answer: Answer | undefined) => void
  /** The question came on screen: a touch on the figure means something only from then on */
  onSeen?: () => void
}

export function Question({ question, text, figure, suspended, answer, onAnswer, onSeen }: Props) {
  const id = useId()
  const box = useRef<HTMLElement>(null)
  const seen = useRef(onSeen)
  useEffect(() => {
    seen.current = onSeen
  })
  useEffect(() => {
    if (!box.current) return
    const observer = new IntersectionObserver(
      (entries) => entries.some((e) => e.isIntersecting) && seen.current?.(),
      { threshold: 0.6 },
    )
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])
  const [draft, setDraft] = useState('')
  const [invalid, setInvalid] = useState(false)
  const digits = 'number' in question ? (question.number.digits ?? 0) : 0

  // Measures of the figure in front of the reader, or of the moment they answered
  const live = measure(question, figure)
  const measures = answer?.kind === 'number' ? answer.measures : live
  const format = (name: string) => {
    const m = measures?.[name]
    return m && strings.questionMeasure(m.kind, rounded(m.value, digits), digits)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!('number' in question) || !live) return
    const reply = parseReply(draft)
    if (reply === undefined) return setInvalid(true)
    setInvalid(false)
    onAnswer({ kind: 'number', reply, measures: live, ...judgeNumber(question, live, reply) })
  }

  const retry = () => {
    setDraft('')
    onAnswer(undefined)
  }

  const correct =
    answer?.kind === 'choice'
      ? 'choose' in question && answer.option === question.answer
      : answer?.correct
  // Measures can be read only off a figure that exists and is not flat
  const unreadable = 'number' in question && !answer && (!live || (suspended && !onlyLengths(live)))

  return (
    <section className="question" aria-labelledby={`${id}-q`} ref={box}>
      <h2 className="kicker" id={`${id}-q`}>
        {'choose' in question
          ? strings.predict
          : 'touch' in question
            ? strings.touchIt
            : 'build' in question
              ? strings.drawIt
              : strings.workItOut}
      </h2>
      <Markdown text={fill(text.body, format)} />

      {'choose' in question && (
        <div className="options" role="group" aria-label={strings.options}>
          {question.choose.map((o) => {
            const chosen = answer?.kind === 'choice' && answer.option === o
            const right = answer && o === question.answer
            return (
              <button
                key={o}
                type="button"
                className={['option', chosen && 'chosen', right && 'right']
                  .filter(Boolean)
                  .join(' ')}
                aria-pressed={chosen}
                disabled={Boolean(answer) && !chosen}
                onClick={() => !answer && onAnswer({ kind: 'choice', option: o })}
              >
                {right && <span aria-hidden="true">✓&nbsp;</span>}
                {text.fields[o]}
              </button>
            )
          })}
        </div>
      )}

      {'touch' in question && !answer && <p className="note">{strings.touchHint}</p>}

      {'build' in question && !answer && <p className="note">{strings.drawHint}</p>}

      {'number' in question &&
        !answer &&
        (unreadable ? (
          <p className="note">{suspended ? strings.questionSuspended : strings.questionNoFigure}</p>
        ) : (
          <form className="reply" onSubmit={submit}>
            <label htmlFor={`${id}-reply`}>{strings.yourAnswer}</label>
            <input
              id={`${id}-reply`}
              inputMode="decimal"
              autoComplete="off"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-invalid={invalid}
              aria-describedby={invalid ? `${id}-invalid` : undefined}
            />
            <button type="submit" className="button primary">
              {strings.check}
            </button>
            {invalid && (
              <p className="note" id={`${id}-invalid`} role="alert">
                {strings.notANumber}
              </p>
            )}
          </form>
        ))}

      <div aria-live="polite">
        {answer && (
          <div className="answer">
            <p>
              <strong>
                {correct
                  ? strings.right
                  : answer.kind === 'build'
                    ? strings.shownWay
                    : strings.notQuite}
              </strong>{' '}
              {answer.kind === 'number' &&
                !correct &&
                strings.replyAndAnswer(
                  strings.questionMeasure(unit(question, answer.measures), answer.reply, 2),
                  strings.questionMeasure(unit(question, answer.measures), answer.expected, digits),
                )}
            </p>
            {text.parts.answer && <Markdown text={fill(text.parts.answer, format)} />}
            <button type="button" className="link" onClick={retry}>
              {strings.tryAgain}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

/** An answer measured on the figure is in degrees, or a length or an area; a plain number has no unit */
function unit(question: QuestionDef, measures: Record<string, Measured>) {
  const a = 'number' in question ? question.number.answer : undefined
  return typeof a === 'string' ? measures[a]?.kind : undefined
}

const onlyLengths = (measures: Record<string, Measured>) =>
  Object.values(measures).every((m) => m.kind === 'segment')
