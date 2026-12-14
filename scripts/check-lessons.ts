// pnpm lessons: checks every content file, then the measurable claims of every lesson on
// 1,000 random figures. Prints what is wrong, with file and line, or a summary.

import { loadContent } from '../src/engine/lesson/load.ts'
import { checkMeasures } from '../src/engine/lesson/measure.ts'
import { readContentFiles } from './content-files.ts'

const { content, problems } = loadContent(readContentFiles('content'))

if (!content) {
  console.log(`✗ ${problems.length} problem${problems.length === 1 ? '' : 's'} in the content:\n`)
  for (const p of problems) {
    const at = p.line ? `${p.file}:${p.line}` : p.file
    console.log(`  ${at}${p.where ? `  (${p.where})` : ''}\n    ${p.message}\n`)
  }
  process.exit(1)
}

let failed = 0
for (const lesson of content.lessons.values()) {
  const steps = lesson.def.sections.reduce((n, s) => n + (s.steps?.length ?? 0), 0)
  console.log(
    `✓ ${lesson.def.id} · ${lesson.texts.it.title}: ${lesson.def.sections.length} sections, ${steps} proof steps, ${lesson.def.entries.length} entries to look up`,
  )
  for (const r of checkMeasures(lesson)) {
    if (r.status === 'passed')
      console.log(
        `    ✓ ${r.claim}  (${r.where}; ${r.figures} figures, ${r.skipped} degenerate skipped)`,
      )
    else if (r.status === 'not-computable')
      console.log(
        `    · ${r.claim}  (${r.where}; scene "${r.scene}": this space is not computed yet)`,
      )
    else {
      failed++
      console.log(`    ✗ ${r.claim}  (${r.where})\n      fails: ${r.counterexample}`)
    }
  }
}
console.log(
  `\n${content.lessons.size} lessons, ${Object.keys(content.references).length} references, ${Object.keys(content.sources).length} sources`,
)
if (failed > 0) process.exit(1)
