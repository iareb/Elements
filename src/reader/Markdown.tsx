import { Fragment, useContext, type ReactNode } from 'react'
import { FigureNamesContext, tintClass, type FigureNames } from './figureNames.ts'

// The little Markdown the lessons use: paragraphs, lists (- ), *italics*, **bold** and links to other places of
// the app, [words](#/lesson/section). Rendered as React elements, never as HTML, so a text can
// never inject markup into the page; a link leads only to an address of the app. Beside a figure
// the names of its parts are tied to it (figureNames.ts).

export function Markdown({ text, className }: { text: string; className?: string }) {
  const names = useContext(FigureNamesContext)
  /** Tab stops once at each name of a text, not at every mention */
  const met = new Set<string>()
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim() !== '')
  const written = (p: string) =>
    inline(p.replace(/\s*\n\s*/g, ' '), (t, before) => (names ? named(t, before, names, met) : t))
  return (
    <div className={className}>
      {paragraphs.map((p, i) => {
        const items = p.trim().split(/\n(?=- )/)
        return items.every((item) => item.startsWith('- ')) ? (
          <ul key={i} className="written">
            {items.map((item, j) => (
              <li key={j}>{written(item.slice(2))}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{written(p)}</p>
        )
      })}
    </div>
  )
}

/** A run of plain text, with the names of the figure as small buttons */
function named(text: string, before: string, names: FigureNames, met: Set<string>): ReactNode {
  const found = names.find(text, before)
  const pointed = names.pointed?.join()
  if (found.length === 0) return text
  const out: ReactNode[] = []
  let last = 0
  for (const { start, end, objects, ...tint } of found) {
    const key = objects.join()
    const coloured = tintClass(tint)
    out.push(text.slice(last, start))
    out.push(
      <button
        key={start}
        type="button"
        className={coloured ? `name ${coloured}` : 'name'}
        aria-pressed={pointed === key}
        tabIndex={met.has(key) ? -1 : 0}
        onClick={() => names.onPick(objects)}
        onPointerEnter={(e) => e.pointerType === 'mouse' && names.onHover(objects)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && names.onHover(undefined)}
      >
        {text.slice(start, end)}
      </button>,
    )
    met.add(key)
    last = end
  }
  out.push(text.slice(last))
  return out
}

function inline(text: string, plain: (text: string, before: string) => ReactNode): ReactNode[] {
  const out: ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(#\/([^)\s]*)\)/g
  let last = 0
  let i = 0
  for (const m of text.matchAll(pattern)) {
    if (m.index > last)
      out.push(
        <Fragment key={i++}>{plain(text.slice(last, m.index), text.slice(0, last))}</Fragment>,
      )
    if (m[1] !== undefined)
      out.push(<strong key={i++}>{plain(m[1], text.slice(0, m.index))}</strong>)
    else if (m[2] !== undefined) out.push(<em key={i++}>{m[2]}</em>)
    else
      out.push(
        <a key={i++} href={`#/${m[4]}`}>
          {m[3]}
        </a>,
      )
    last = m.index + m[0].length
  }
  if (last < text.length)
    out.push(<Fragment key={i}>{plain(text.slice(last), text.slice(0, last))}</Fragment>)
  return out
}
