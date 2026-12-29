import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readContentFiles } from '../../../scripts/content-files.ts'
import { ancestors, mapOf, nearest, parentsOf, pathOf, restsOn, ringOf, usedBy } from './graph.ts'
import { loadContent } from './load.ts'

const ROOT = join(import.meta.dirname, '../../../content')
const content = loadContent(readContentFiles(ROOT, join(ROOT, '..'))).content!
const parents = parentsOf(content)

describe('what a lesson rests on', () => {
  it('is read off the citations of its steps, in the order of the path', () => {
    expect([...restsOn(content, 'i5').keys()]).toEqual(['foundations', 'i4'])
    expect(restsOn(content, 'i5').get('i4')).toEqual(['prop.I.4'])
    expect(restsOn(content, 'figures').size).toBe(0)
  })

  it('goes through a result with no lesson of its own to those it rests on', () => {
    const i47 = restsOn(content, 'i47')
    expect(i47.get('measuring')).toEqual(['prop.I.41'])
    expect(i47.get('i27')?.sort()).toEqual(['prop.I.29', 'prop.I.31', 'prop.I.46'])
    expect(i47.get('i32')).toEqual(['prop.I.32'])
  })

  it('is never the lesson itself, though its steps cite its own results', () => {
    expect(parents.get('i27')).not.toContain('i27')
  })

  it('says the other way round where a lesson is used', () => {
    expect(usedBy(content, 'i4')).toEqual([
      'i5',
      'i16',
      'i47',
      'angle-sum',
      'diagonal',
      'vi4',
      'pentagon',
      'cosines',
      'hyperbolic-parallels',
      'at-most-180',
      'consistency',
      'two-mirrors',
    ])
    expect(usedBy(content, 'iii31')).toEqual(['sines'])
    expect(usedBy(content, 'sines')).toEqual(['pascal'])
    expect(usedBy(content, 'pascal')).toEqual([])
    for (const [id, ps] of parents) for (const p of ps) expect(usedBy(content, p)).toContain(id)
  })

  it('reaches all that comes before, near and far', () => {
    expect([...ancestors(parents, 'iii31')].sort()).toEqual(
      ['foundations', 'i4', 'i5', 'i15', 'i16', 'i27', 'i32'].sort(),
    )
  })

  it('never goes round in a ring', () => {
    expect(ringOf(parents)).toBeUndefined()
    const ring = new Map([
      ['a', ['b']],
      ['b', ['c']],
      ['c', ['b']],
    ])
    expect(ringOf(ring)).toEqual(['b', 'c'])
  })
})

describe('the map of the lessons', () => {
  const map = mapOf(parents)
  const at = new Map(map.nodes.map((n) => [n.id, n]))

  it('puts every lesson under all those it rests on', () => {
    for (const n of map.nodes)
      for (const p of parents.get(n.id)!) expect(at.get(p)!.row).toBeLessThan(n.row)
  })

  it('leaves out the lessons tied to no other, and none of the rest', () => {
    expect(at.has('symmetries')).toBe(false)
    const tied = [...parents].flatMap(([id, ps]) => (ps.length ? [id, ...ps] : []))
    expect([...at.keys()].sort()).toEqual([...new Set(tied)].sort())
  })

  it('draws no line that other lines already imply, and loses no tie', () => {
    const lines = new Map<string, string[]>(map.nodes.map((n) => [n.id, []]))
    for (const e of map.edges) lines.get(e.to)!.push(e.from)
    expect(lines.get('i47')!.sort()).toEqual(['i32', 'measuring'])
    for (const n of map.nodes) expect(ancestors(lines, n.id)).toEqual(ancestors(parents, n.id))
  })

  it('crosses six lines at most, and gives each place of a row to one lesson or line', () => {
    // I.47 and VI.2 rest on the same two lessons, and other lessons rest on both: no order of the
    // rows found keeps all the lines apart, and three cross. The pentagon rests on I.5, I.47 and
    // VI.4, far from one another, and brings them to six: 2,000 shuffles find nothing under that
    const pieces = map.edges.flatMap((e) => e.way.slice(1).map((b, i) => ({ a: e.way[i]!, b })))
    const crossings = pieces.flatMap((p, i) =>
      pieces
        .slice(i + 1)
        .filter((q) => p.a.row === q.a.row && (p.a.x - q.a.x) * (p.b.x - q.b.x) < 0),
    )
    expect(crossings.length).toBeLessThanOrEqual(6)
    const places = [
      ...map.nodes.map((n) => `${n.row} ${n.x}`),
      ...map.edges.flatMap((e) => e.way.slice(1, -1).map((w) => `${w.row} ${w.x}`)),
    ]
    expect(new Set(places).size).toBe(places.length)
  })

  it('covers no card with another', () => {
    for (const a of map.nodes)
      for (const b of map.nodes)
        if (a !== b && a.row === b.row)
          expect(Math.abs(a.x - b.x)).toBeGreaterThan((a.width + b.width) / 2)
  })
})

describe('the path', () => {
  const stages = pathOf(content)
  const items = stages.flatMap((s) => s.items)

  it('numbers every lesson and card from 1, in the order of the catalogue', () => {
    expect(items.map((i) => i.number)).toEqual(items.map((_, i) => i + 1))
    expect(items[0]).toMatchObject({ id: 'figures', number: 1, written: true, after: [] })
    expect(items.filter((i) => !i.written).map((i) => i.id)).toContain('tilings')
  })

  it('names only the nearest lessons a lesson comes after, all of them earlier', () => {
    const at = new Map(items.map((i) => [i.id, i.number]))
    const i47 = items.find((i) => i.id === 'i47')!
    expect(i47.after).toEqual([at.get('measuring'), at.get('i32')].sort((a, b) => a! - b!))
    for (const i of items) for (const n of i.after) expect(n).toBeLessThan(i.number)
    // What is named leads to all the rest
    const near = nearest(parents)
    for (const id of near.keys()) expect(ancestors(near, id)).toEqual(ancestors(parents, id))
  })
})
