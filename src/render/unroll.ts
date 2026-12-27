// The drawing between two acts of a step: what is new is drawn as a hand would, lines from one end
// and circles as a compass sweeps them, then areas, then what is written; what is over fades.
// It works on the shapes of the two complete states, whatever the space they come from.

import type { Shape } from './draw.ts'

const f = (n: number) => Math.round(n * 100) / 100
const part = (t: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (t - from) / (to - from)))

/** The object a shape belongs to: names have no dash, and what goes with them comes after one */
export const ownerOf = (key: string) => key.split('-')[0]!

/** The first part of a path of straight pieces, by length; undefined when it has curves or fills */
export function firstPart(d: string, t: number): string | undefined {
  if (!/^(?:[ML]-?[\d.]+ -?[\d.]+)+$/.test(d)) return undefined
  if (t >= 1) return d
  const steps = [...d.matchAll(/([ML])(-?[\d.]+) (-?[\d.]+)/g)].map((m) => ({
    draws: m[1] === 'L',
    x: Number(m[2]),
    y: Number(m[3]),
  }))
  const lengthTo = (i: number) =>
    steps[i]!.draws ? Math.hypot(steps[i]!.x - steps[i - 1]!.x, steps[i]!.y - steps[i - 1]!.y) : 0
  let left = t * steps.reduce((s, _, i) => s + lengthTo(i), 0)
  let out = ''
  for (const [i, s] of steps.entries()) {
    const length = lengthTo(i)
    if (s.draws && length > left) {
      const p = steps[i - 1]!
      const u = left / length
      return `${out}L${f(p.x + u * (s.x - p.x))} ${f(p.y + u * (s.y - p.y))}`
    }
    left -= length
    out += `${s.draws ? 'L' : 'M'}${f(s.x)} ${f(s.y)}`
  }
  return out
}

/** The arc a compass has drawn, t of the way around, from the right and counterclockwise */
export function swept(c: { cx: number; cy: number; r: number }, t: number): string {
  const at = (u: number) =>
    `${f(c.cx + c.r * Math.cos(2 * Math.PI * u))} ${f(c.cy - c.r * Math.sin(2 * Math.PI * u))}`
  const arc = (to: number, large: number) => `A${f(c.r)} ${f(c.r)} 0 ${large} 0 ${at(to)}`
  // Past the half in two arcs: one alone, near the whole turn, would have its ends together
  return t <= 0.5 ? `M${at(0)}${arc(t, 0)}` : `M${at(0)}${arc(0.5, 0)}${arc(t, 0)}`
}

const faded = (s: Shape, by: number): Shape => ({ ...s, opacity: (s.opacity ?? 1) * by })

/** A shape that was not there, t of the way in */
function entering(s: Shape, t: number, known: boolean): Shape | undefined {
  const drawn = part(t, 0.1, 0.85)
  const isLine =
    (s.type === 'path' && /\b(stroke|halo)\b/.test(s.className) && !s.pattern) ||
    s.type === 'circle'
  // The halo of a line already there lights up; that of a new one grows with it
  if (isLine && !(known && s.key.endsWith('-halo')) && !/-(tick|sector)/.test(s.key)) {
    if (drawn <= 0) return undefined
    if (s.type === 'circle' && s.width > 0 && !s.className.includes('point'))
      return drawn >= 1
        ? s
        : { type: 'path', key: s.key, d: swept(s, drawn), width: s.width, className: s.className }
    const d = s.type === 'path' ? firstPart(s.d, drawn) : undefined
    if (s.type === 'path' && d) return { ...s, d }
  }
  const opacity =
    s.type === 'point'
      ? part(t, 0, 0.25) // a point is put first, then the lines through it
      : s.type === 'label' || /-tick/.test(s.key)
        ? part(t, 0.7, 1)
        : part(t, 0.3, 0.9)
  return opacity > 0 ? faded(s, opacity) : undefined
}

/**
 * The shapes t of the way from one state to another, each given complete. `moving` are the objects
 * on their way to their place, there from the first moment; `left` those they come from, which
 * would stay behind as a ghost.
 */
export function between(
  from: readonly Shape[],
  to: readonly Shape[],
  t: number,
  moving: ReadonlySet<string> = new Set(),
  left: ReadonlySet<string> = new Set(),
): Shape[] {
  if (t >= 1) return [...to]
  const before = new Map(from.map((s) => [s.key, s]))
  const after = new Set(to.map((s) => s.key))
  const gone = part(t, 0, 0.6)
  const leaving = from.flatMap((s) =>
    after.has(s.key) || gone >= 1 || left.has(ownerOf(s.key)) ? [] : [faded(s, 1 - gone)],
  )
  const shown = to.flatMap((s): Shape[] => {
    const old = before.get(s.key)
    if (old) {
      // A text can have another place in the next state, clear of what is new: it goes there
      if (s.type === 'label' && old.type === 'label' && old.text === s.text)
        return [{ ...s, x: f(old.x + t * (s.x - old.x)), y: f(old.y + t * (s.y - old.y)) }]
      // What changes colour or weight does it halfway
      return [t < 0.5 && 'className' in old ? ({ ...s, className: old.className } as Shape) : s]
    }
    if (moving.has(ownerOf(s.key))) return [s]
    const e = entering(s, t, before.has(ownerOf(s.key)))
    return e ? [e] : []
  })
  return [...leaving, ...shown]
}
