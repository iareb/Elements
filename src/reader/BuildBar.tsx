import type { ReactNode } from 'react'
import type { ToolName } from '../engine/lesson/schema.ts'
import { strings } from '../strings.ts'
import type { Building } from './useBuilding.ts'

const ICONS: Record<ToolName, ReactNode> = {
  segment: <path d="M3 13L13 3M3 13h.01M13 3h.01" />,
  line: <path d="M1.5 14.5L14.5 1.5M5.5 10.5h.01M10.5 5.5h.01" />,
  circle: <path d="M8 2a6 6 0 1 0 0 12A6 6 0 1 0 8 2M8 8h.01" />,
}

/** Under the figure of a construction to make: what came out, the tools, and a way back */
export function BuildBar({ building: b }: { building: Building }) {
  return (
    <div className="building">
      <p className="build-line" aria-live="polite">
        {b.line}
      </p>
      <div className="build-tools" role="toolbar" aria-label={strings.build.tools}>
        {!b.done &&
          b.tools.map((tool) => (
            <button
              key={tool}
              type="button"
              className={tool === b.tool ? 'option chosen' : 'option'}
              aria-pressed={tool === b.tool}
              disabled={b.showing}
              onClick={() => b.choose(tool)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                {ICONS[tool]}
              </svg>
              {strings.build.tool[tool]}
            </button>
          ))}
        <span className="build-gap" />
        {!b.done && !b.empty && !b.showing && (
          <button
            type="button"
            className="option"
            aria-label={strings.build.undo}
            title={strings.build.undo}
            onClick={b.undo}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 3L2.5 6.5L6 10M2.5 6.5H10a3.5 3.5 0 0 1 0 7H7" />
            </svg>
          </button>
        )}
        {b.done || b.showing ? (
          <button type="button" className="option" onClick={b.restart}>
            {strings.build.restart}
          </button>
        ) : (
          <button type="button" className="option" onClick={b.show}>
            {strings.build.show}
          </button>
        )}
      </div>
    </div>
  )
}
