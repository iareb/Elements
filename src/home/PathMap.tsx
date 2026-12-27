import { useState } from 'react'
import { content } from '../content.ts'
import { ancestors, mapOf, parentsOf, type MapEdge } from '../engine/lesson/graph.ts'
import { useProgress } from '../progressStore.ts'
import { hrefOf } from '../route.ts'
import { LANG, strings } from '../strings.ts'

const parents = parentsOf(content)
const map = mapOf(parents)
const titleOf = (id: string) => content.lessons.get(id)!.texts[LANG].title

/** The lessons that rest on one another, drawn from the citations of their steps: each under those it needs */
export function PathMap() {
  const { visited } = useProgress()
  /** The lesson under the pointer, or with the focus: what it needs stands out */
  const [active, setActive] = useState<string | undefined>()
  const lit = active === undefined ? undefined : ancestors(parents, active).add(active)
  const on = (shown: boolean) => (lit === undefined ? '' : shown ? ' on' : ' off')

  return (
    <div className="path-scroll">
      <div className="path-map" style={{ height: `${map.rows * ROW}rem` }}>
        <svg
          viewBox={`0 0 100 ${map.rows * 100}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          {map.edges.map((e) => (
            <path
              key={`${e.from} ${e.to}`}
              className={`path-line${on(Boolean(lit?.has(e.to)))}`}
              d={lineOf(e)}
            />
          ))}
        </svg>
        <ul>
          {map.nodes.map((n) => {
            const lesson = content.lessons.get(n.id)!
            const label = lesson.def.euclid && content.references[lesson.def.euclid]?.label[LANG]
            const needs = parents.get(n.id)!
            const done = lesson.def.sections.every((s) => visited.includes(`${n.id}/${s.id}`))
            return (
              <li
                key={n.id}
                style={{
                  left: `${n.x * 100}%`,
                  top: `${((n.row + 0.5) / map.rows) * 100}%`,
                  width: `min(${n.width * 100}%, 13.5rem)`,
                }}
              >
                <a
                  className={`path-node${on(Boolean(lit?.has(n.id)))}`}
                  href={hrefOf({ page: 'lesson', address: n.id, highlight: false })}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(n.id)}
                  onPointerLeave={() => setActive(undefined)}
                  onFocus={() => setActive(n.id)}
                  onBlur={() => setActive(undefined)}
                >
                  {label && <span className="path-number">{label}</span>}
                  <span className="path-title">{titleOf(n.id)}</span>
                  {done && (
                    <>
                      <span className="seen" aria-hidden="true">
                        ✓
                      </span>
                      <span className="visually-hidden">, {strings.lessonSeen}</span>
                    </>
                  )}
                  {needs.length > 0 && (
                    <span className="visually-hidden">
                      . {strings.restsOnLessons}: {needs.map(titleOf).join(', ')}
                    </span>
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

/** Height of a row, in rem: a title of four lines on a phone */
const ROW = 8

/** From the middle of a lesson to the middle of the other, upright at each row: the boxes cover its ends */
function lineOf({ way }: MapEdge): string {
  const at = (p: { x: number; row: number }) => ({ x: p.x * 100, y: (p.row + 0.5) * 100 })
  return way
    .map(at)
    .map((p, i, all) => {
      const q = all[i - 1]
      if (!q) return `M${p.x} ${p.y}`
      const middle = (p.y + q.y) / 2
      return `C${q.x} ${middle} ${p.x} ${middle} ${p.x} ${p.y}`
    })
    .join('')
}
