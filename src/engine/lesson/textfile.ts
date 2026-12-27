// The text of a lesson in one language: a Markdown file split into blocks.
//
//   # Lesson title
//
//   ## step circle-a          ← kind and id, as in lesson.yaml
//   title: Cerchio di centro A ← optional fields, one per line, up to the first empty line
//
//   Markdown text…            ← the body
//
//   ### more                  ← optional named parts of the body
//   More text…
//
// HTML comments (<!-- … -->) are ignored, so a file can open with a note for its writers.

import type { Problem } from './problems.ts'

export interface TextBlock {
  kind: string
  id: string
  line: number
  fields: Record<string, string>
  body: string
  parts: Record<string, string>
}

export interface TextFile {
  path: string
  title?: string
  blocks: TextBlock[]
}

const BLOCK_HEADING = /^## +([a-z]+) +(\S+)\s*$/
const PART_HEADING = /^### +([a-z][a-z-]*)\s*$/
const FIELD = /^([a-z][a-z-]*): *(.*)$/

export function readTextFile(path: string, text: string, problems: Problem[]): TextFile {
  const lines = text
    .replace(/\r\n?/g, '\n')
    .replace(/<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, ''))
    .split('\n')
  const file: TextFile = { path, blocks: [] }
  let block: TextBlock | undefined
  let part: string | undefined
  let inFields = false
  let buffer: string[] = []

  const flush = () => {
    if (!block) return
    const content = buffer.join('\n').trim()
    if (part) block.parts[part] = content
    else block.body = content
    buffer = []
  }

  lines.forEach((raw, index) => {
    const line = index + 1
    const heading = BLOCK_HEADING.exec(raw)
    if (heading) {
      flush()
      block = { kind: heading[1]!, id: heading[2]!, line, fields: {}, body: '', parts: {} }
      file.blocks.push(block)
      part = undefined
      inFields = true
      return
    }
    if (raw.startsWith('## ')) {
      problems.push({
        file: path,
        line,
        message: `a block heading is "## <kind> <id>", like "## step circle-a"`,
      })
      return
    }
    if (/^# /.test(raw)) {
      if (file.title !== undefined || block)
        problems.push({
          file: path,
          line,
          message: 'the lesson title ("# …") comes once, before the first block',
        })
      else file.title = raw.slice(2).trim()
      return
    }
    if (!block) {
      if (raw.trim() !== '')
        problems.push({
          file: path,
          line,
          message: 'text before the first block: start a block with "## <kind> <id>"',
        })
      return
    }
    const partHeading = PART_HEADING.exec(raw)
    if (partHeading) {
      flush()
      part = partHeading[1]!
      inFields = false
      if (part in block.parts)
        problems.push({ file: path, line, message: `"### ${part}" appears twice in this block` })
      return
    }
    if (inFields) {
      if (raw.trim() === '') {
        inFields = false
        return
      }
      const field = FIELD.exec(raw)
      if (field) {
        block.fields[field[1]!] = field[2]!.trim()
        return
      }
      // A block with no fields: the body starts at once
      inFields = false
    }
    buffer.push(raw)
  })
  flush()
  return file
}

/**
 * The names a section writes above its figures, under "### names": one line each, the object
 * of the scene and its name, "AOB: acuto". Words of the language, unlike labels.
 */
export function namesOf(block: TextBlock | undefined): Record<string, string> {
  const out: Record<string, string> = {}
  for (const line of (block?.parts.names ?? '').split('\n')) {
    const m = line.match(/^\s*([A-Za-z][A-Za-z0-9′]*)\s*:\s*(.+?)\s*$/)
    if (m) out[m[1]!] = m[2]!
  }
  return out
}

/** What each act of a step shows, one line each, under "### acts" */
export function actLinesOf(block: TextBlock | undefined): string[] {
  return (block?.parts.acts ?? '').split('\n').flatMap((line) => {
    const m = line.match(/^- (.+?)\s*$/)
    return m ? [m[1]!] : []
  })
}
