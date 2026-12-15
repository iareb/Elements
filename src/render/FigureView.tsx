import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import type { Point } from '../engine/plane.ts'
import type { Figure } from '../engine/lesson/scene.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { strings } from '../strings.ts'
import type { Geometry } from './chart.ts'
import { backdrop, draw } from './draw.ts'
import {
  boundsOf,
  fit,
  FIT_MARGIN,
  FIT_SIDE_LABELS,
  FIT_TOP,
  gridLines,
  pan,
  toScene,
  zoom,
  ZOOM_STEP,
  type Size,
  type View,
} from './view.ts'

export interface FigureViewProps<P> {
  figure: Figure<P>
  /** The space of the figure and where it is drawn: the plane, the disk, the hemisphere */
  geometry: Geometry<P>
  state: VisualState
  /** What the view fits: everything the section shows in any of its steps, so it does not jump between steps */
  fitNames: readonly string[]
  /** Points where two lines meet, which can run far away: the view follows them only while they are near */
  roaming: ReadonlySet<string>
  /** Free points the reader may move */
  movable: readonly string[]
  /** Asks to move a point; the caller recomputes the figure, or refuses and says why */
  onMove: (name: string, to: P) => void
  title: string
  description: string
}

/** A disk or a sphere is fitted whole, edge included: its drawing is the unit disk */
const MODEL_BOUNDS = { minX: -1, minY: -1, maxX: 1, maxY: 1 }

/** Keyboard step for moving a point, in screen pixels; with Shift, a fine step */
const KEY_STEP = 8
const FINE_STEP = 1
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

type Drag =
  | { kind: 'pan'; id: number; x: number; y: number }
  /** view: frozen while a point is dragged, so the point stays under the pointer */
  | { kind: 'point'; id: number; name: string; dx: number; dy: number; view: View }

export function FigureView<P>({
  figure,
  geometry,
  state,
  fitNames,
  roaming,
  movable,
  onMove,
  title,
  description,
}: FigureViewProps<P>) {
  const { chart } = geometry
  const model = chart.kind !== 'plane'
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<Size>({ width: 0, height: 0 })
  /** Fitting is on until the reader zooms or pans; "fit" turns it on again */
  const [fitting, setFitting] = useState(true)
  const [manual, setManual] = useState<View | undefined>(undefined)
  const [drag, setDrag] = useState<Drag | undefined>(undefined)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => setSize({ width: el.clientWidth, height: el.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Texts beside the figure need room at its sides; a letter, or what is inside an angle, does not
  const written = Object.entries(state.labels).some(
    ([name, text]) => text.length > 2 && figure.get(name)?.kind !== 'angle',
  )
  const fitted = useMemo(
    () =>
      fit(
        model
          ? MODEL_BOUNDS
          : boundsOf(figure as Figure<unknown> as Figure<Point>, fitNames, roaming),
        size,
        // A disk or a sphere is round: it leaves the corner with the buttons free by itself
        model ? FIT_MARGIN : FIT_TOP,
        written ? FIT_SIDE_LABELS : FIT_MARGIN,
      ),
    [model, figure, fitNames, roaming, size, written],
  )
  const view = drag?.kind === 'point' ? drag.view : fitting ? fitted : (manual ?? fitted)
  const shapes = useMemo(
    () => draw(figure, state, view, size, geometry),
    [figure, state, view, size, geometry],
  )
  const behind = useMemo(() => backdrop(chart.kind, view, size), [chart.kind, view, size])
  // The grid of the plane only: in a model it would suggest Euclidean measures
  const grid = useMemo(
    () => (model ? { xs: [], ys: [] } : gridLines(view, size)),
    [model, view, size],
  )
  const movableSet = useMemo(() => new Set(movable), [movable])

  const change = (next: View) => {
    setFitting(false)
    setManual(next)
  }

  const local = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    if (drag || e.button !== 0) return
    const target = (e.target as Element).closest('[data-point]')
    const name = target?.getAttribute('data-point')
    const at = local(e)
    e.currentTarget.setPointerCapture(e.pointerId)
    if (name && movableSet.has(name)) {
      const p = figure.get(name)
      if (p?.kind !== 'point') return
      const c = chart.toChart(p.at)
      const s = toScene(view, size, at)
      setDrag({ kind: 'point', id: e.pointerId, name, dx: c.x - s.x, dy: c.y - s.y, view })
      ;(target as SVGGElement).focus()
    } else setDrag({ kind: 'pan', id: e.pointerId, ...at })
  }

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!drag || drag.id !== e.pointerId) return
    const at = local(e)
    if (drag.kind === 'pan') {
      change(pan(view, at.x - drag.x, at.y - drag.y))
      setDrag({ ...drag, ...at })
    } else {
      const s = toScene(view, size, at)
      onMove(drag.name, chart.fromChart({ x: s.x + drag.dx, y: s.y + drag.dy }))
    }
  }

  const endDrag = (e: PointerEvent<SVGSVGElement>) => {
    if (drag?.id !== e.pointerId) return
    setDrag(undefined)
  }

  const onPointKey = (name: string) => (e: KeyboardEvent) => {
    const dir = ARROWS[e.key]
    const p = figure.get(name)
    if (!dir || p?.kind !== 'point') return
    e.preventDefault()
    const step = (e.shiftKey ? FINE_STEP : KEY_STEP) / view.scale
    const c = chart.toChart(p.at)
    onMove(name, chart.fromChart({ x: c.x + dir[0] * step, y: c.y - dir[1] * step }))
  }

  return (
    <div className="figure">
      <div className="figure-canvas" ref={box}>
        {size.width > 0 && (
          <svg
            width={size.width}
            height={size.height}
            viewBox={`0 0 ${size.width} ${size.height}`}
            role="group"
            aria-labelledby="figure-title figure-desc"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={drag?.kind === 'pan' ? 'panning' : undefined}
          >
            <title id="figure-title">{title}</title>
            <desc id="figure-desc">{description}</desc>
            <g className="grid" aria-hidden="true">
              {grid.xs.map((x) => (
                <line key={`x${x}`} x1={x} y1={0} x2={x} y2={size.height} />
              ))}
              {grid.ys.map((y) => (
                <line key={`y${y}`} x1={0} y1={y} x2={size.width} y2={y} />
              ))}
            </g>
            <g aria-hidden="true">
              {[...behind, ...shapes].map((s) => {
                switch (s.type) {
                  case 'path':
                    return (
                      <path key={s.key} d={s.d} strokeWidth={s.width} className={s.className} />
                    )
                  case 'circle':
                    return (
                      <circle
                        key={s.key}
                        cx={s.cx}
                        cy={s.cy}
                        r={s.r}
                        strokeWidth={s.width}
                        className={s.className}
                      />
                    )
                  case 'label':
                    return (
                      <text key={s.key} x={s.x} y={s.y} className={s.className}>
                        {s.text}
                      </text>
                    )
                  default:
                    return null
                }
              })}
            </g>
            {shapes.map((s) =>
              s.type === 'point' ? (
                movableSet.has(s.name) ? (
                  <g
                    key={s.key}
                    data-point={s.name}
                    tabIndex={0}
                    role="button"
                    aria-label={strings.movablePoint(s.name)}
                    className="movable"
                    onKeyDown={onPointKey(s.name)}
                  >
                    {/* A target of 44 px for fingers, larger than the 24 px of WCAG 2.5.8 */}
                    <circle cx={s.cx} cy={s.cy} r={22} className="hit" />
                    <circle cx={s.cx} cy={s.cy} r={s.r + 3} className="focus-ring" />
                    <circle cx={s.cx} cy={s.cy} r={s.r} className={s.className} />
                  </g>
                ) : (
                  <circle
                    key={s.key}
                    cx={s.cx}
                    cy={s.cy}
                    r={s.r}
                    className={s.className}
                    aria-hidden="true"
                  />
                )
              ) : null,
            )}
          </svg>
        )}
      </div>
      <div className="view-controls" role="toolbar" aria-label={strings.viewControls}>
        <button
          type="button"
          onClick={() => change(zoom(view, size, 1 / ZOOM_STEP))}
          aria-label={strings.zoomOut}
        >
          −
        </button>
        <button
          type="button"
          onClick={() => change(zoom(view, size, ZOOM_STEP))}
          aria-label={strings.zoomIn}
        >
          +
        </button>
        <button type="button" onClick={() => setFitting(true)} aria-pressed={fitting}>
          {strings.fit}
        </button>
      </div>
    </div>
  )
}
