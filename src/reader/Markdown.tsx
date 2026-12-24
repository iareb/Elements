import { Fragment, useContext, type ReactNode } from 'react'
import { FigureNamesContext, type FigureNames } from './figureNames.ts'

// The little Markdown the lessons use: paragraphs, *italics*, **bold** and links to other places of
// the app, [words](#/lesson/section). Rendered as React elements, never as HTML, so a text can
// never inject markup into the page; a link leads only to an address of the app. Beside a figure
// the names of its parts are tied to it (figureNames.ts).

export function Markdown({ text, className }: { text: string; className?: string }) {
  const names = useContext(FigureNamesContext)
  /** Tab stops once at each name of a text, not at every mention */
  const met = new Set<string>()
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim() !== '')
  return (
    <div className={className}>
      {paragraphs.map((p, i) => (
        <p key={i}>
          {inline(p.replace(/\s*\n\s*/g, ' '), (t) => (names ? named(t, names, met) : t))}
        </p>
      ))}
    </div>
  )
}

/** A run of plain text, with the names of the figure as small buttons */
function named(text: string, names: FigureNames, met: Set<string>): ReactNode {
  const found = names.find(text)
  if (found.length === 0) return text
  const out: ReactNode[] = []
  let last = 0
  for (const { start, end, object, colour } of found) {
    out.push(text.slice(last, start))
    out.push(
      <button
        key={start}
        type="button"
        className={colour ? `name in-class-${colour}` : 'name'}
        aria-pressed={names.pointed === object}
        tabIndex={met.has(object) ? -1 : 0}
        onClick={() => names.onPick(object)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && names.onHover(object)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && names.onHover(undefined)}
      >
        {text.slice(start, end)}
      </button>,
    )
    met.add(object)
    last = end
  }
  out.push(text.slice(last))
  return out
}

function inline(text: string, plain: (text: string) => ReactNode): ReactNode[] {
  const out: ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(#\/([^)\s]*)\)/g
  let last = 0
  let i = 0
  for (const m of text.matchAll(pattern)) {
    if (m.index > last) out.push(<Fragment key={i++}>{plain(text.slice(last, m.index))}</Fragment>)
    if (m[1] !== undefined) out.push(<strong key={i++}>{plain(m[1])}</strong>)
    else if (m[2] !== undefined) out.push(<em key={i++}>{m[2]}</em>)
    else
      out.push(
        <a key={i++} href={`#/${m[4]}`}>
          {m[3]}
        </a>,
      )
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(<Fragment key={i}>{plain(text.slice(last))}</Fragment>)
  return out
}
