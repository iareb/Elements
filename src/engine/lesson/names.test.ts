import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readContentFiles } from '../../../scripts/content-files.ts'
import { loadContent } from './load.ts'
import { namesIn, pointingAt, sceneWith, tintsIn } from './names.ts'
import { defaultPositions, evaluate, spaceOf } from './scene.ts'
import { visualState } from './state.ts'

const ROOT = join(import.meta.dirname, '../../../content')
const { lessons } = loadContent(readContentFiles(ROOT, join(ROOT, '..'))).content!
const lesson = lessons.get('i47')!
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
    (n) =>
      `${text.slice(n.start, n.end)} → ${n.objects.join(' ')}${n.colour ? ` ${n.colour}` : ''}`,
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

  it('colours the names of a formula under the figure as their parts are', () => {
    const right = lessons.get('right-triangle')!
    const at = (id: string) => {
      const section = right.def.sections.find((s) => s.id === id)!
      return { scene: right.def.scenes![section.scene!]!, state: visualState(right, section)! }
    }
    const ratios = at('why-ratios')
    expect(tintsIn('BC² : AB', ratios.scene, ratios.state)).toEqual([
      { text: 'BC²', part: 1 },
      { text: ' : AB' },
    ])
    const tangent = at('tangent')
    expect(tintsIn('tan α', tangent.scene, tangent.state)).toEqual([{ text: 'tan α', part: 3 }])
  })

  it('gives equal sides one colour', () => {
    expect(found('Infatti BA = BF, BD = BC.', 'two-triangles')).toEqual([
      'BA → AB 2',
      'BF → BF 2',
      'BD → BD 1',
      'BC → BC 1',
    ])
  })

  it('gives a part its colour, apart from those of the equal things', () => {
    const vi2 = lessons.get('vi2')!
    const section = vi2.def.sections.find((s) => s.id === 'statement')!
    const names = namesIn(
      'AD sta a DB, e BC',
      vi2.def.scenes![section.scene!]!,
      visualState(vi2, section)!,
    )
    expect(names.map((n) => [n.objects[0], n.part, n.colour])).toEqual([
      ['AD', 1, undefined],
      ['DB', 2, undefined],
      ['BC', undefined, undefined],
    ])
  })

  it('knows a figure by its corners, an angle by its vertex, an area by what is written in it', () => {
    expect(found('Il rettangolo CELM', 'right-side')).toEqual(['CELM → partC 2'])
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
    expect(names.flatMap((n) => n.objects)).toEqual(['onAB', 'onAC', 'onBC'])
  })

  it('leaves alone words, numbers of propositions and what is not drawn', () => {
    expect(found('A che cosa serve? E quale lato? È la I.4. C’è un caso.', 'together')).toEqual([])
    expect(found('Per la III.31, come nei libri V e VI.', 'together')).toEqual([])
    // K is not drawn while the proof is on the side of B
    expect(found('KCB', 'two-halves')).toEqual([])
  })

  it('points at one thing at a time, in the colour it has', () => {
    const state = stateOf('one-line')
    const pointed = pointingAt(state, ['BD'])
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

  it('lights both angles where the same Greek letter is written', () => {
    const i15 = lessons.get('i15')!
    const section = i15.def.sections.find((s) => s.id === 'statement')!
    const names = namesIn('i due α', i15.def.scenes!.crossing!, visualState(i15, section)!)
    expect(names.map((n) => [n.objects, n.colour])).toEqual([[['AEC', 'DEB'], 1]])
  })

  it('tells the triangle from the angle by the word before it, and makes what is not there', () => {
    const { def } = lessons.get('iii31')!
    const section = def.sections.find((s) => s.id === 'proof')!
    const scene = def.scenes![section.scene!]!
    const step = section.steps!.find((s) => s.id === 'whole-angle')!
    const state = visualState(lessons.get('iii31')!, section, step)!
    const objects = (text: string) => namesIn(text, scene, state).flatMap((n) => n.objects)
    expect(objects('L’angolo BAC')).toEqual(['BAC'])
    expect(objects('nel triangolo EAB')).toEqual(['polygon:EAB'])
    expect(sceneWith(scene, ['polygon:EAB']).objects['polygon:EAB']).toEqual({
      polygon: ['E', 'A', 'B'],
    })
    expect(sceneWith(scene, ['BAC'])).toBe(scene)
  })

  it('finds a segment drawn in two pieces, which have a colour that the whole has not', () => {
    const i16 = lessons.get('i16')!
    const section = i16.def.sections.find((s) => s.id === 'proof')!
    const step = section.steps!.find((s) => s.id === 'beyond')!
    const names = (text: string) =>
      namesIn(text, i16.def.scenes!.plane!, visualState(i16, section, step)!)
    expect(names('BF')).toEqual([{ start: 0, end: 2, objects: ['BE', 'EF'] }])
    expect(names('BE')).toEqual([{ start: 0, end: 2, objects: ['BE'], colour: 2 }])
  })

  it('takes a letter that opens a sentence for a name when others follow', () => {
    expect(found('A e B sono dati.', 'one-line')).toEqual(['A → A', 'B → B'])
    expect(found('E poi? A che cosa serve?', 'one-line')).toEqual([])
  })

  // Every lesson: what a text can point at is in its figure
  it.each([...lessons.keys()])('points only at what the figure of %s has', (id) => {
    const lesson = lessons.get(id)!
    const { blocks } = lesson.texts.it
    const textOf = (key: string) => {
      const b = blocks.get(key)
      return b ? [b.body, ...Object.values(b.parts)] : []
    }
    const absent: string[] = []
    for (const section of lesson.def.sections)
      for (const sceneId of section.scenes ?? (section.scene ? [section.scene] : [])) {
        const scene = lesson.def.scenes![sceneId]!
        const space = spaceOf(scene.space)
        const positions = defaultPositions(space, scene)
        const now = evaluate(space, scene, positions)
        const has = (o: string) => now.ok && now.figure.has(o)
        for (const step of section.steps ?? [undefined]) {
          const state = visualState(lesson, section, step, sceneId)!
          const texts = [
            ...textOf(`section ${section.id}`),
            ...textOf(`scene ${sceneId}`),
            ...(step ? textOf(`step ${step.id}`) : []),
          ]
          const objects = new Set(
            texts.flatMap((t) => namesIn(t ?? '', scene, state, '', has)).flatMap((n) => n.objects),
          )
          const result = evaluate(space, sceneWith(scene, [...objects]), positions)
          for (const o of objects)
            if (!result.ok || !result.figure.has(o)) absent.push(`${section.id}: ${o}`)
        }
      }
    expect(absent).toEqual([])
  })
})
