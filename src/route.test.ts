import { describe, expect, it } from 'vitest'
import { hrefOf, parseRoute, type Route } from './route.ts'

describe('addresses in the hash', () => {
  it('open the home, a lesson, a section, a step and a search', () => {
    expect(parseRoute('')).toEqual({ page: 'home' })
    expect(parseRoute('#/')).toEqual({ page: 'home' })
    expect(parseRoute('#/tappa/sphere')).toEqual({ page: 'stage', theme: 'sphere' })
    expect(parseRoute('#/i1')).toEqual({ page: 'lesson', address: 'i1', highlight: false })
    expect(parseRoute('#/i1/proof/circle-a/')).toEqual({
      page: 'lesson',
      address: 'i1/proof/circle-a',
      highlight: false,
    })
    expect(parseRoute('#/i1/statement?evidenzia')).toMatchObject({ highlight: true })
    expect(parseRoute('#/consulta?q=lati%20uguali')).toEqual({
      page: 'consulta',
      query: 'lati uguali',
    })
  })

  it('read back what they write', () => {
    const routes: Route[] = [
      { page: 'home' },
      { page: 'stage', theme: 'sphere' },
      { page: 'consulta', query: '' },
      { page: 'consulta', query: 'I.1 & più' },
      { page: 'lesson', address: 'i1/proof/radii-b', highlight: false },
      { page: 'lesson', address: 'i1/statement', highlight: true },
    ]
    for (const r of routes) expect(parseRoute(hrefOf(r))).toEqual(r)
  })
})
