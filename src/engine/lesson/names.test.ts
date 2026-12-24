import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readContentFiles } from '../../../scripts/content-files.ts'
import { loadContent } from './load.ts'
import { namesIn, pointingAt } from './names.ts'
import { visualState } from './state.ts'

const ROOT = join(import.meta.dirname, '../../../content')
const lesson = loadContent(readContentFiles(ROOT, join(ROOT, '..'))).content!.lessons.get('i47')!
const scene = lesson.def.scenes!.euclid!
const proof = lesson.def.sections.find((s) => s.id === 'proof')!
const stateOf = (step: string) =>
  visualState(
    lesson,
    proof,
    proof.steps!.find((s) => s.id === step),
  )!
/** What is found in a text: "written → object", with the class if it has one */
const found = (text: string, step: string) =>
  namesIn(text, scene, stateOf(step)).map(
    (n) => `${text.slice(n.start, n.end)} → ${n.object}${n.colour ? ` ${n.colour}` : ''}`,
  )

describe('names of the figure in a text', () => {
  it('finds triangles, segments and points, each with the colour it has in the figure', () => {
    expect(found('ABD ha la base BD, e il vertice A sta su AL.', 'two-halves')).toEqual([
      'ABD → ABD 1',
      'BD → BD',
      'A → A',
      'AL → AL',
    ])
  })

  it('gives equal sides one colour', () => {
    expect(found('Infatti BA = BF, BD = BC.', 'two-triangles')).toEqual([
      'BA → AB 2',
      'BF → BF 2',
      'BD → BD 1',
      'BC → BC 1',
    ])
  })

  it('knows a figure by its corners, an angle by its vertex, an area by what is written in it', () => {
    expect(found('Il rettangolo CELM', 'right-side')).toEqual(['CELM → partC'])
    expect(found('un angolo retto più ABC', 'two-triangles')).toEqual(['ABC → ABC'])
    expect(found('a² e b²', 'together')).toEqual(['a² → onAB 1', 'b² → onAC 2'])
  })

  it('takes the square on a side for the square, not for the side', () => {
    expect(found('il quadrato su AB è grande quanto BDLM', 'left-side')).toEqual([
      'quadrato su AB → onAB 1',
      'BDLM → partB 1',
    ])
  })

  it('finds an area whose corners have no letters in the figure', () => {
    const statement = lesson.def.sections.find((s) => s.id === 'statement')!
    const names = namesIn(
      'a² + b² = c²',
      lesson.def.scenes!.squares!,
      visualState(lesson, statement)!,
    )
    expect(names.map((n) => n.object)).toEqual(['onAB', 'onAC', 'onBC'])
  })

  it('leaves alone words, numbers of propositions and what is not drawn', () => {
    expect(found('A che cosa serve? E quale lato? È la I.4. C’è un caso.', 'together')).toEqual([])
    expect(found('Per la III.31, come nei libri V e VI.', 'together')).toEqual([])
    // K is not drawn while the proof is on the side of B
    expect(found('KCB', 'two-halves')).toEqual([])
  })

  it('points at one thing at a time, in the colour it has', () => {
    const state = stateOf('one-line')
    const pointed = pointingAt(state, 'BD')
    expect(state.highlighted).toEqual(['GC'])
    expect(pointed.highlighted).toEqual(['BD'])
    expect(pointed.classes).toEqual(state.classes)
  })

  it('recognises every name in the steps of the proof', () => {
    // What looks like a name of two or more letters and is not found would be a dead word
    const missed = proof.steps!.flatMap((s) => {
      const block = lesson.texts.it.blocks.get(`step ${s.id}`)!
      const text = [block.body, block.parts.explain ?? ''].join('\n')
      const names = new Set(
        namesIn(text, scene, visualState(lesson, proof, s)!).map((n) =>
          text.slice(n.start, n.end).split(' ').at(-1),
        ),
      )
      return [...text.matchAll(/(?<![\p{L}.])[A-Z]{2,}(?![\p{L}.])/gu)]
        .map((m) => m[0])
        .filter((n) => !names.has(n))
        .map((n) => `${s.id}: ${n}`)
    })
    expect(missed).toEqual([])
  })
})
