import type { KeyboardEvent } from 'react'
import { nextAct } from '../engine/lesson/acts.ts'
import { strings } from '../strings.ts'
import type { Unrolling } from './useUnrolling.ts'

interface Props {
  unrolling: Unrolling
  /** The number of the last act, which is the step itself */
  last: number
  /** What each act shows, in words */
  lines: readonly string[]
}

/** Under the figure of a step that unrolls: what is happening, a button that plays it, and a bar to run through it */
export function ActsBar({ unrolling: { at, playing, goTo, toggle }, last, lines }: Props) {
  // On the way to an act, its line already says what is moving
  const act = Math.ceil(at)
  const line = lines[act] ?? ''
  const onKeyDown = (e: KeyboardEvent) => {
    const way =
      e.key === 'ArrowRight' || e.key === 'ArrowUp'
        ? 1
        : e.key === 'ArrowLeft' || e.key === 'ArrowDown'
          ? -1
          : undefined
    if (!way || e.altKey || e.ctrlKey || e.metaKey) return
    // From act to act: the hundredths of the bar are for the finger
    e.preventDefault()
    goTo(nextAct(at, way, last))
  }
  return (
    <div className="acts">
      <p className="act-line" aria-live={playing ? 'polite' : 'off'}>
        <span className="act-number">
          {act + 1}/{last + 1}
        </span>{' '}
        {line}
      </p>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? strings.pauseActs : strings.playActs}
        title={playing ? strings.pauseActs : strings.playActs}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d={playing ? 'M3.5 2h3v12h-3zM9.5 2h3v12h-3z' : 'M4 1.5L14 8L4 14.5z'} />
        </svg>
      </button>
      <div className="act-track">
        <span className="act-stops" aria-hidden="true">
          {Array.from({ length: last + 1 }, (_, i) => (
            <span key={i} className={i <= at ? 'passed' : undefined} />
          ))}
        </span>
        <input
          type="range"
          min={0}
          max={last}
          step={0.01}
          value={at}
          aria-label={strings.acts}
          aria-valuetext={strings.act(act + 1, last + 1, line)}
          onChange={(e) => goTo(Number(e.target.value))}
          onKeyDown={onKeyDown}
        />
      </div>
    </div>
  )
}
