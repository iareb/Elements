import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readContentFiles } from '../../../scripts/content-files.ts'
import { loadContent } from './load.ts'
import { checkMeasures } from './measure.ts'

const ROOT = join(import.meta.dirname, '../../../content')
const { content } = loadContent(readContentFiles(ROOT, join(ROOT, '..')))

// A file of its own, so it runs beside the others, and a test for each lesson: they only grow
describe('every measurable claim, on 1,000 figures', () => {
  it.each([...content!.lessons])('holds in %s', (_, lesson) => {
    for (const r of checkMeasures(lesson))
      // A scene with nothing to move, or a question to touch, is checked on its one figure
      expect([r.where, r.claim, r.status, [1, 1000].includes(r.figures)]).toEqual([
        r.where,
        r.claim,
        'passed',
        true,
      ])
  })
})
