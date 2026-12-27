// The construction the reader is making: its moves, the tool in hand and the point already picked.
// The engine works out what the moves draw; this keeps them, and says what came out.

import { useEffect, useMemo, useState } from 'react'
import {
  closedLast,
  drawingOf,
  drawOn,
  foundLast,
  judge,
  namesDrawn,
  pointsShown,
  repeats,
  type Drawing,
  type Ground,
  type Move,
} from '../engine/lesson/build.ts'
import type { Answer } from '../engine/lesson/question.ts'
import { spaceOf, type Figure } from '../engine/lesson/scene.ts'
import type { QuestionDef, ToolName } from '../engine/lesson/schema.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { strings } from '../strings.ts'

export type BuildQuestion = Extract<QuestionDef, { build: unknown }>

/** Between one move and the next, when the app shows a way, in milliseconds */
const PACE = 1100
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

interface Hand {
  key: string
  moves: readonly Move[]
  tool: ToolName
  first?: string
  /** The last move was already in the figure */
  again?: boolean
  /** The app is showing its way */
  showing?: boolean
}

export interface Building {
  tools: readonly ToolName[]
  tool: ToolName
  /** What came out of the last move, or what to do now */
  line: string
  done: boolean
  showing: boolean
  empty: boolean
  choose: (tool: ToolName) => void
  undo: () => void
  restart: () => void
  show: () => void
  /** The points that can be picked */
  points: readonly string[]
  pick: (name: string) => void
  /** The figure with the drawing on it; undefined where the drawing cannot be made */
  on: (figure: Figure<unknown>) => Figure<unknown> | undefined
  state: (state: VisualState) => VisualState
}

const NOTHING: Drawing = []

export function useBuilding(
  key: string,
  question: BuildQuestion | undefined,
  ground: Ground | undefined,
  answer: Answer | undefined,
  onAnswer: (answer: Answer | undefined) => void,
): Building | undefined {
  const saved = answer?.kind === 'build' ? answer : undefined
  const fresh: Hand = { key, moves: [], tool: question?.build[0] ?? 'segment' }
  const [kept, setHand] = useState(fresh)
  const hand = kept.key === key ? kept : fresh
  const space = ground && spaceOf(ground.scene.space)

  const result = useMemo(() => {
    if (!question || !ground || !space) return undefined
    const of = (moves: readonly Move[]) => {
      const drawing = drawingOf(space, ground, moves)
      return drawing && { moves, drawing, verdict: judge(space, ground, drawing, question.goal) }
    }
    // A saved construction the lesson no longer allows is forgotten
    const before = saved && of(saved.moves)
    if (before?.verdict.done) return before
    return of(hand.moves) ?? { moves: [], drawing: NOTHING, verdict: undefined }
  }, [question, ground, space, saved, hand.moves])

  // The app's own way, one move after the other
  const showing = Boolean(hand.showing && question && !saved)
  const shownSoFar = hand.moves.length
  useEffect(() => {
    if (!showing || !question) return
    const way = question.way
    const next = still() ? way.length : shownSoFar + 1
    const timer = setTimeout(
      () => {
        if (next < way.length) setHand((h) => ({ ...h, moves: way.slice(0, next) }))
        else {
          setHand((h) => ({ ...h, moves: way, showing: false }))
          onAnswer({ kind: 'build', moves: way, correct: false })
        }
      },
      still() ? 0 : PACE,
    )
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showing, shownSoFar, question])

  if (!question || !ground || !space || !result) return undefined
  const { moves, drawing, verdict } = result
  const done = Boolean(verdict?.done && saved)
  const closed = closedLast(space, ground, drawing)
  const names = namesDrawn(drawing)
  const kindOf = new Map(
    drawing.map((s) => ('draws' in s ? [s.draws, 'curve'] : [s.finds, 'point'])),
  )
  const points = [...pointsShown(space, ground), ...names.filter((n) => kindOf.get(n) === 'point')]
  const last = moves.at(-1)
  // Once it has come out, the points no move used and no one looked for go away
  const used = new Set([...moves.flatMap(([, a, b]) => [a, b]), ...(verdict?.names ?? [])])
  const left = done ? names.filter((n) => kindOf.get(n) === 'curve' || used.has(n)) : names

  const line = done
    ? strings.build.done(closed && { name: closed.corners.join(''), equal: closed.equal.length })
    : hand.first
      ? strings.build.second[hand.tool](hand.first)
      : hand.again
        ? strings.build.again
        : last
          ? [
              strings.build.drew[last[0]](last[1], last[2]),
              strings.build.found(foundLast(drawing)),
              closed && strings.build.closed(closed.corners.join(''), closed.equal.length),
            ]
              .filter(Boolean)
              .join(' ')
          : strings.build.first[hand.tool]

  const set = (next: Partial<Hand>) =>
    setHand({ ...hand, first: undefined, again: false, showing: false, ...next, key })

  return {
    tools: question.build,
    tool: hand.tool,
    line,
    done,
    showing,
    empty: moves.length === 0 && !hand.first,
    choose: (tool) => set({ tool }),
    // A point picked by mistake is let go first
    undo: () => (hand.first ? set({}) : set({ moves: hand.moves.slice(0, -1) })),
    restart: () => {
      set({ moves: [] })
      onAnswer(undefined)
    },
    show: () => set({ moves: [], showing: true }),
    points: done || showing ? [] : points,
    pick: (name) => {
      if (!hand.first) return set({ first: name })
      if (hand.first === name) return set({})
      const move: Move = [hand.tool, hand.first, name]
      if (repeats(space, ground, moves, move)) return set({ again: true })
      const next = [...moves, move]
      set({ moves: next })
      const after = drawingOf(space, ground, next)
      if (after && judge(space, ground, after, question.goal).done)
        onAnswer({ kind: 'build', moves: next, correct: true })
    },
    on: (figure) => drawOn(space, figure, drawing),
    state: (state) => ({
      ...state,
      visible: [...state.visible, ...left, ...(done ? (question.then ?? []) : [])],
      highlighted: hand.first && !done ? [...state.highlighted, hand.first] : state.highlighted,
      // Once it has come out, what only served to get there steps back
      roles: {
        ...state.roles,
        ...Object.fromEntries(
          names.map((n) => [
            n,
            done && kindOf.get(n) === 'curve' && !verdict!.names.includes(n)
              ? 'auxiliary'
              : 'constructed',
          ]),
        ),
      },
      classes: closed?.equal.length
        ? [...state.classes, { members: closed.equal, mark: { kind: 'tick', count: 1 } }]
        : state.classes,
    }),
  }
}
