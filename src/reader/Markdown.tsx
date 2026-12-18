import { Fragment, type ReactNode } from 'react'

// The little Markdown the lessons use: paragraphs, *italics*, **bold** and links to other places of
// the app, [words](#/lesson/section). Rendered as React elements, never as HTML, so a text can
// never inject markup into the page; a link leads only to an address of the app.

export function Markdown({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim() !== '')
  return (
    <div className={className}>
      {paragraphs.map((p, i) => (
        <p key={i}>{inline(p.replace(/\s*\n\s*/g, ' '))}</p>
      ))}
    </div>
  )
}

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  const pattern = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(#\/([^)\s]*)\)/g
  let last = 0
  let i = 0
  for (const m of text.matchAll(pattern)) {
    if (m.index > last) out.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>)
    if (m[1] !== undefined) out.push(<strong key={i++}>{m[1]}</strong>)
    else if (m[2] !== undefined) out.push(<em key={i++}>{m[2]}</em>)
    else
      out.push(
        <a key={i++} href={`#/${m[4]}`}>
          {m[3]}
        </a>,
      )
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(<Fragment key={i}>{text.slice(last)}</Fragment>)
  return out
}
