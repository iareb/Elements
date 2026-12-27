import { describe, expect, it } from 'vitest'
import { answerFor, type Answer } from './engine/lesson/question.ts'
import type { QuestionDef } from './engine/lesson/schema.ts'
import {
  EMPTY,
  mergeProgress,
  parseProgress,
  setAnswer,
  toggleBookmark,
  visit,
  writeProgress,
} from './progress.ts'

const number: Answer = {
  kind: 'number',
  reply: 40,
  correct: true,
  expected: 40,
  measures: { ACB: { kind: 'angle', value: 40.4 } },
}

describe('progress', () => {
  it('reads back what it writes', () => {
    let p = visit(EMPTY, 'i32/proof', 'i32/proof/sum')
    p = toggleBookmark(p, 'i32/proof/sum')
    p = setAnswer(p, 'i32/third-angle', number)
    expect(parseProgress(writeProgress(p))).toEqual(p)
  })

  it('counts a section once, remembers the last place, and changes nothing when nothing changes', () => {
    const once = visit(EMPTY, 'i1/proof', 'i1/proof')
    const step = visit(once, 'i1/proof', 'i1/proof/circle-a')
    expect(step.visited).toEqual(['i1/proof'])
    expect(step.last).toBe('i1/proof/circle-a')
    expect(visit(step, 'i1/proof', 'i1/proof/circle-a')).toBe(step)
  })

  it('puts a bookmark and takes it away', () => {
    const on = toggleBookmark(EMPTY, 'i1/statement')
    expect(on.bookmarks).toEqual(['i1/statement'])
    expect(toggleBookmark(on, 'i1/statement').bookmarks).toEqual([])
  })

  it('refuses what is not progress of Elements', () => {
    for (const text of ['', 'ciao', '[]', '{}', '{"version": 2}', 'null'])
      expect(parseProgress(text)).toBeUndefined()
  })

  it('drops the parts that make no sense and keeps the rest', () => {
    const text = JSON.stringify({
      version: 1,
      visited: ['i1/proof', 'i1/proof', 3, '<script>', 'a/b/c/d'],
      bookmarks: 'i1',
      answers: { 'i1/q': { kind: 'choice', option: 'two' }, 'i1/r': { kind: 'number' }, 'i1/s': 1 },
      last: { not: 'an address' },
    })
    expect(parseProgress(text)).toEqual({
      version: 1,
      visited: ['i1/proof'],
      bookmarks: [],
      answers: { 'i1/q': { kind: 'choice', option: 'two' } },
    })
  })

  it('keeps a construction only when every move is one', () => {
    const answers = (moves: unknown) =>
      parseProgress(
        JSON.stringify({
          version: 1,
          answers: { 'i1/q': { kind: 'build', moves, correct: true } },
        }),
      )?.answers
    const moves = [['circle', 'A', 'B']]
    expect(answers(moves)).toEqual({ 'i1/q': { kind: 'build', moves, correct: true } })
    expect(answers([['ruler', 'A', 'B']])).toEqual({})
    expect(answers([['circle', 'A']])).toEqual({})
    expect(answers('circle')).toEqual({})
  })

  it('adds imported progress without losing or replacing what is here', () => {
    const here = setAnswer(visit(EMPTY, 'i1/proof', 'i1/proof'), 'i1/q', {
      kind: 'choice',
      option: 'two',
    })
    const other = {
      ...setAnswer(visit(EMPTY, 'space/plane', 'space/plane'), 'i1/q', {
        kind: 'choice',
        option: 'one',
      } as const),
      bookmarks: ['i1/statement'],
    }
    expect(mergeProgress(here, other)).toEqual({
      version: 1,
      visited: ['i1/proof', 'space/plane'],
      bookmarks: ['i1/statement'],
      answers: { 'i1/q': { kind: 'choice', option: 'two' } },
      last: 'i1/proof',
    })
    expect(mergeProgress(EMPTY, other)).toEqual(other)
  })
})

describe('a saved answer', () => {
  const choice: QuestionDef = { id: 'q', choose: ['one', 'two'], answer: 'two' }
  const measured: QuestionDef = { id: 'r', number: { given: ['BAC'], answer: 'ACB' } }

  it('is used only while it fits its question', () => {
    expect(answerFor(choice, { kind: 'choice', option: 'one' })).toBeDefined()
    expect(answerFor(choice, { kind: 'choice', option: 'gone' })).toBeUndefined()
    expect(answerFor(choice, number)).toBeUndefined()
    // It lacks the measure of BAC, which the text shows
    expect(answerFor(measured, number)).toBeUndefined()
    expect(answerFor(choice, undefined)).toBeUndefined()
  })
})
