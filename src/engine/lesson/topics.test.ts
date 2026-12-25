import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readContentFiles } from '../../../scripts/content-files.ts'
import { loadContent } from './load.ts'
import { areasOf, filterTopics, nextOnPath, shareSeen, topicsOf } from './topics.ts'

const ROOT = join(import.meta.dirname, '../../../content')
const content = loadContent(readContentFiles(ROOT, join(ROOT, '..'))).content!
const stages = topicsOf(content, 'it')
const found = (query: string) =>
  filterTopics(stages, query).flatMap((s) => s.topics.map((t) => t.id))

describe('the list of topics', () => {
  it('has every lesson of the path once, written or to come, each with a title', () => {
    const ids = stages.flatMap((s) => s.topics.map((t) => t.id))
    expect(ids.toSorted()).toEqual(
      [...content.lessons.keys(), ...Object.keys(content.catalogue.cards)].toSorted(),
    )
    for (const s of stages) {
      expect(s.title).not.toBe('')
      for (const t of s.topics) expect(t.title).not.toBe(t.id)
    }
  })

  it('finds a lesson by a part of its title, without minding capitals and accents', () => {
    expect(found('TEOREMA di pit')).toEqual(['i47'])
    expect(found('piu di 180')).toEqual(['at-most-180'])
  })

  it('finds a lesson by the number of its proposition, from its beginning', () => {
    expect(found('I.47')).toEqual(['i47'])
    expect(found('III.31')).toEqual(['iii31'])
    expect(found('i.3')).toEqual(['i32'])
  })

  it('keeps a whole stage when its name matches', () => {
    expect(found('sulla sfera')).toEqual(
      expect.arrayContaining(['great-circles', 'spherical-triangles', 'euclid-on-the-sphere']),
    )
  })

  it('gives everything back without a query, and nothing for a word nobody uses', () => {
    expect(filterTopics(stages, '  ')).toBe(stages)
    expect(found('zzz')).toEqual([])
  })

  it('says where to go on: the first lesson with a section not opened', () => {
    const first = [...content.lessons.values()][0]!
    const all = first.def.sections.map((s) => `${first.def.id}/${s.id}`)
    expect(nextOnPath(content, stages, all.slice(1))).toBe(first.def.id)
    expect(nextOnPath(content, stages, all)).toBe([...content.lessons.keys()][1])
  })

  it('puts every stage under one area with a name, in the order of the path', () => {
    const areas = areasOf(content, stages, 'it')
    expect(areas.flatMap((a) => a.stages)).toEqual(stages)
    expect(new Set(areas.map((a) => a.area)).size).toBe(areas.length)
    for (const a of areas) expect(a.title).not.toBe('')
    expect(stages.map((s) => s.number)).toEqual(stages.map((_, i) => i + 1))
  })

  it('measures how much of a lesson was opened', () => {
    const lesson = content.lessons.get('i47')!
    const all = lesson.def.sections.map((s) => `i47/${s.id}`)
    expect(shareSeen(lesson, ['i4/proof'])).toBe(0)
    expect(shareSeen(lesson, all.slice(1))).toBeCloseTo(1 - 1 / all.length)
    expect(shareSeen(lesson, all)).toBe(1)
  })
})
