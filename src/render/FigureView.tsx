import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import type { Point } from '../engine/plane.ts'
import { placeAmong } from '../engine/lesson/acts.ts'
import { arriving } from '../engine/lesson/motion.ts'
import { degreesOf, radiusOf, segmentAt, type Figure, type Value } from '../engine/lesson/scene.ts'
import { hyperbolic, sphere } from '../engine/space/curved.ts'
import { cycleAt } from '../engine/space/ideal.ts'
import { sightedOnRing } from '../engine/space/conic.ts'
import { sighted } from '../engine/space/solid.ts'
import type { Mat3, Vec3 } from '../engine/space/vec3.ts'
import type { SceneDef } from '../engine/lesson/schema.ts'
import type { VisualState } from '../engine/lesson/state.ts'
import { strings } from '../strings.ts'
import {
  bowlBounds,
  bowlReach,
  chartOf,
  halfPlaneChart,
  sheetBounds,
  facingTurn,
  hemisphereChart,
  startTurn,
  type Chart,
  type Geometry,
} from './chart.ts'
import { charted, glassOn, lookAt, solidChart, type SolidChart } from './solid.ts'
import { dragged, keyed, turning, wheeled } from './turn.ts'
import { axes, backdrop, draw, type Shape } from './draw.ts'
import { between, ownerOf } from './unroll.ts'
import { useArrival } from './useArrival.ts'
import {
  axisTicks,
  boundsOf,
  fit,
  FIT_MARGIN,
  FIT_SIDE_LABELS,
  FIT_TOP,
  gridLines,
  including,
  nearest,
  pan,
  pinch,
  toScene,
  zoom,
  ZOOM_STEP,
  type Size,
  type View,
} from './view.ts'

/** Objects the reader is asked to touch, until one is picked */
export interface Targets {
  names: readonly string[]
  /** What was picked, and what was right: shown once there is an answer */
  picked?: string
  right?: string
  onPick: (name: string) => void
}

/** Points the reader picks to draw with */
export interface Picks {
  names: readonly string[]
  onPick: (name: string) => void
}

export interface FigureViewProps<P> {
  figure: Figure<P>
  /** The scene the figure comes from: a movement recomputes part of it */
  scene: SceneDef
  /** Names the section or step shown: a new one plays its movement */
  stateKey: string
  targets?: Targets
  picks?: Picks
  /** The space of the figure; the scene says where it is drawn: the plane, the disk, the globe, a map */
  geometry: Geometry<P>
  state: VisualState
  /** What a step that unrolls shows before its state, and the place along them: `state` is the last */
  acts?: readonly VisualState[]
  at?: number
  /** What the view fits: everything the section shows in any of its steps, so it does not jump between steps */
  fitNames: readonly string[]
  /** Points where two lines meet, which can run far away: the view follows them only while they are near */
  roaming: ReadonlySet<string>
  /** Free points the reader may move */
  movable: readonly string[]
  /** The figure at its smallest and at its largest, when a slider makes it grow: the view holds both, and keeps still */
  ends?: readonly Figure<P>[]
  /** Asks to move a point; the caller recomputes the figure, or refuses and says why */
  onMove: (name: string, to: P) => void
  title: string
  description: string
  /** Names above whole figures, from the language file */
  captions?: Readonly<Record<string, string>>
}

/** A disk or a globe is fitted whole, edge included: its drawing is the unit disk */
const MODEL_BOUNDS = { minX: -1, minY: -1, maxX: 1, maxY: 1 }
/** A larger sphere, drawn with its figure at the same size: the screen holds a smaller part of it */
const boxOfRadius = (r: number) =>
  r === 1 ? MODEL_BOUNDS : { minX: -1 / r, minY: -1 / r, maxX: 1 / r, maxY: 1 / r }
/**
 * Room around a figure, in pixels, where it is low, as on a phone: its height is all there is to
 * use, so the buttons stand in a column beside it. The bowl needs less: the names on it are inside
 * its rim; on a globe a pole has its name above it.
 */
const LOW = 360
const COLUMN = 86
/** The height of a button of the column, with the space below it */
const BUTTON = 44
const ROOM = {
  round: { top: 30, bottom: 18, side: 14 },
  bowl: { top: 14, bottom: 14, side: 14 },
  /** With axes: their numbers are below and at the left */
  axes: { top: 24, bottom: 24, side: 24 },
  /** With a ratio beside its sides, or growing: the names, and "× 2,5" at the left */
  ratios: { top: 24, bottom: 24, side: 44 },
  /** Any other: the names of the points stand outside it */
  plain: { top: 30, bottom: 34, side: 36 },
}
/** Room above a figure for the names over its parts, in pixels */
const FIT_CAPTION = 22
/** A flat map of the whole sphere: longitude and latitude in radians */
const MAP_BOUNDS = { minX: -Math.PI, minY: -Math.PI / 2, maxX: Math.PI, maxY: Math.PI / 2 }

/** A touch that goes less far than this is a touch, not a drag, in pixels */
const TAP = 8
/** Each press of an arrow on the globe, in degrees; with Shift, a fine step */
const KEY_TURN = 10
const FINE_TURN = 2
/** In space the figure is seen from anywhere above, down to level with it */
const LEVEL = 0
/** How long the globe takes to turn to what a step shows, in milliseconds */
const TURN_TIME = 900
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/** The coastlines, downloaded only by a figure of the Earth */
type Coast = readonly (readonly Vec3[])[]
let coastLoaded: Promise<Coast> | undefined
function useCoast(wanted: boolean): Coast | undefined {
  const [coast, setCoast] = useState<Coast | undefined>(undefined)
  useEffect(() => {
    if (!wanted) return
    let live = true
    coastLoaded ??= import('./coast.ts').then((m) => m.COAST)
    coastLoaded.then((c) => live && setCoast(c))
    return () => {
      live = false
    }
  }, [wanted])
  return wanted ? coast : undefined
}

/** Where an object of the sphere is, to turn the globe to it: a point, the middle of a segment, a vertex, a centre */
function placeOf(figure: Figure<unknown>, name: string): Vec3 | undefined {
  const v = (figure as Figure<Vec3>).get(name)
  switch (v?.kind) {
    case 'point':
      return v.at
    case 'segment':
      return segmentAt(sphere, v)(0.5)
    case 'angle':
      return v.vertex
    case 'circle':
      return v.center
    case 'line':
      return v.a
    case 'polygon': {
      const s = v.vertices.reduce<Vec3>(
        (a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]],
        [0, 0, 0],
      )
      const n = Math.hypot(...s)
      return n > 1e-9 ? [s[0] / n, s[1] / n, s[2] / n] : v.vertices[0]
    }
    default:
      return undefined
  }
}

/** The turn that shows an object in front, north up */
function facing(figure: Figure<unknown>, name: string | undefined): Mat3 | undefined {
  const p = name === undefined ? undefined : placeOf(figure, name)
  if (!p) return undefined
  const [lat, lon] = sphere.toScene(p)
  return facingTurn(lat, lon)
}

/**
 * The box of a figure on the half-plane: its points, the tops of the arcs between them, and the
 * edge under them. Where two lines meet can be as high as you like, and is left out.
 */
function halfPlaneBounds(
  figure: Figure<unknown>,
  names: readonly string[],
  roaming: ReadonlySet<string>,
) {
  const b = { minX: Infinity, minY: 0, maxX: -Infinity, maxY: 0 }
  const add = (p: Vec3) => {
    const c = halfPlaneChart.toChart(p)
    b.minX = Math.min(b.minX, c.x)
    b.maxX = Math.max(b.maxX, c.x)
    b.maxY = Math.max(b.maxY, c.y)
  }
  for (const n of names) {
    if (roaming.has(n)) continue
    const v = (figure as Figure<Vec3>).get(n)
    if (v?.kind === 'point') add(v.at)
    // At infinity on the edge, or, at the top, nowhere on the map
    else if (v?.kind === 'ideal' && halfPlaneChart.toChart(v.at).y < 1) add(v.at)
    else if (v?.kind === 'segment' && v.length === Infinity)
      for (let i = 0; i <= 4; i++) add(hyperbolic.along(v.from, v.to, i / 4 / 10))
    else if (v?.kind === 'segment')
      for (let i = 0; i <= 8; i++) add(hyperbolic.along(v.from, v.to, i / 8))
    else if (v?.kind === 'polygon') (v.sides ? [] : v.vertices).forEach(add)
    else if (v?.kind === 'cycle') for (let s = -1; s <= 1; s += 0.25) add(cycleAt(v.cycle)(s))
    else if (v?.kind === 'circle') {
      // A circle there is one for the eye too, its centre a little higher
      const c = halfPlaneChart.toChart(v.center)
      const [y, r] = [c.y * Math.cosh(v.radius), c.y * Math.sinh(v.radius)]
      b.minX = Math.min(b.minX, c.x - r)
      b.maxX = Math.max(b.maxX, c.x + r)
      b.maxY = Math.max(b.maxY, y + r)
    }
  }
  if (b.minX > b.maxX) return { minX: -2, minY: 0, maxX: 2, maxY: 2.5 }
  return b
}

/** The box a central map fits: where the points of the objects shown fall on it */
function chartedBounds(chart: Chart<unknown>, figure: Figure<unknown>, names: readonly string[]) {
  const xs: number[] = []
  const ys: number[] = []
  for (const n of names) {
    const v = figure.get(n)
    const ps =
      v?.kind === 'point'
        ? [v.at]
        : v?.kind === 'segment'
          ? [v.from, v.to]
          : v?.kind === 'polygon'
            ? v.vertices
            : v?.kind === 'angle'
              ? [v.vertex]
              : []
    for (const p of ps) {
      const c = chart.toChart(p)
      if (c.visible) {
        xs.push(c.x)
        ys.push(c.y)
      }
    }
  }
  if (xs.length === 0) return MODEL_BOUNDS
  // Room for the names of the points, which can be words on the Earth: a quarter of the width
  const pad =
    0.1 + 0.25 * Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
  return {
    minX: Math.min(...xs) - pad,
    minY: Math.min(...ys) - pad,
    maxX: Math.max(...xs) + pad,
    maxY: Math.max(...ys) + pad,
  }
}

/** Degrees a figure in space turns for each pixel of a drag, and how long a drag comes out of the eye */
const SOLID_DRAG = 0.45
const LEAVES = 12

/** The box of a figure in space: from outside all of it, from the eye the glass, on the way between the two */
function solidBounds(
  chart: SolidChart,
  scene: SceneDef,
  figure: Figure<Vec3>,
  names: readonly string[],
  roaming: ReadonlySet<string>,
  part: number,
) {
  // Always as from far away: what the eye comes close to would fill any box
  const afar = solidChart({ ...chart.look, w: 0 })
  const whole = boundsOf(charted(afar, figure, names), undefined, roaming)
  const glass = part > 0 ? including(undefined, ...glassOn(chart, scene, figure)) : undefined
  if (!glass || !whole) return whole ?? glass
  const mix = (a: number, b: number) => a + (b - a) * part
  return {
    minX: mix(whole.minX, glass.minX),
    minY: mix(whole.minY, glass.minY),
    maxX: mix(whole.maxX, glass.maxX),
    maxY: mix(whole.maxY, glass.maxY),
  }
}

/** What the view holds at least, when the scene has axes: where they cross, and what they ask for */
function cornersOf({ axes }: SceneDef): Point[] {
  if (!axes) return []
  const [left, bottom, right, top] = (axes !== true && axes.shows) || [0, 0, 0, 0]
  return [
    { x: 0, y: 0 },
    { x: left, y: bottom },
    { x: right, y: top },
  ]
}

/** The corners of the room a figure takes while a slider makes it grow */
function endsOf(ends: readonly Figure<unknown>[] | undefined, names: readonly string[]): Point[] {
  return (ends ?? []).flatMap((figure) => {
    const b = boundsOf(figure as Figure<Point>, names)
    return b
      ? [
          { x: b.minX, y: b.minY },
          { x: b.maxX, y: b.maxY },
        ]
      : []
  })
}

/** How far from a point a finger still takes it: a target of 44 px, more than the 24 of WCAG 2.5.8 */
const TOUCH = 22

/** Keyboard step for moving a point, in screen pixels; with Shift, a fine step */
const KEY_STEP = 8
const FINE_STEP = 1
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

/** A point of a circle of the plane one jump further, the way that goes more in a direction */
function jumped<P>(
  circle: { center: P; radius: number },
  at: P,
  degrees: number,
  [right, down]: [number, number],
): P {
  const [c, p] = [circle.center, at] as unknown as [Point, Point]
  const now = Math.atan2(p.y - c.y, p.x - c.x)
  // The way to the left goes toward (−sin, cos); straight out or in, either is as good
  const left = -Math.sin(now) * right - Math.cos(now) * down > -1e-9
  const t = now + ((left ? 1 : -1) * degrees * Math.PI) / 180
  return {
    x: c.x + circle.radius * Math.cos(t),
    y: c.y + circle.radius * Math.sin(t),
  } as unknown as P
}

type Drag =
  | { kind: 'pan'; id: number; x: number; y: number }
  /** The globe turning under the finger */
  | { kind: 'turn'; id: number; x: number; y: number }
  /** Two fingers: where they began, and the view they began with */
  | { kind: 'pinch'; ids: [number, number]; from: [Point, Point]; view: View }
  /** view: frozen while a point is dragged, so the point stays under the pointer */
  | {
      kind: 'point'
      id: number
      name: string
      dx: number
      dy: number
      view: View
      reach: number
    }

export function FigureView<P>({
  figure,
  scene,
  stateKey,
  targets,
  picks,
  geometry: given,
  state,
  acts,
  at,
  fitNames,
  roaming,
  movable,
  ends,
  onMove,
  title,
  description,
  captions,
}: FigureViewProps<P>) {
  // On the sphere the globe turns: with the finger, the arrows, and to what each step shows
  // In space the figure turns too, to where each state is seen from
  const solid = scene.space === 'solid'
  const aim = (st: VisualState): Mat3 =>
    solid
      ? st.facing
        ? facingTurn(...st.facing)
        : startTurn(scene)
      : (facing(figure as Figure<unknown>, st.face) ?? startTurn(scene))
  const [turn, setTurn] = useState<Mat3>(() => aim(state))
  /** In space: 0 from outside, 1 from the eye of the scene */
  const [part, setPart] = useState(state.fromEye ? 1 : 0)
  const animation = useRef(0)
  const stopTurning = () => cancelAnimationFrame(animation.current)
  const turnTo = (target: Mat3, into = 0) => {
    stopTurning()
    // Always from a frame: a step that opens is drawn first, then the globe turns
    if (still()) {
      animation.current = requestAnimationFrame(() => {
        setTurn(target)
        setPart(into)
      })
      return
    }
    const from = turn
    const path = turning(from, target)
    let start: number | undefined
    const frame = (now: number) => {
      start ??= now
      const t = Math.min(1, (now - start) / TURN_TIME)
      setTurn(path(ease(t)))
      setPart(part + (into - part) * ease(t))
      if (t < 1) animation.current = requestAnimationFrame(frame)
    }
    animation.current = requestAnimationFrame(frame)
  }
  const faced = useRef(stateKey)
  /** From where the last state asked to be seen: the next turns the figure only if it asks for another place */
  const asked = useRef('')
  const askedBy = (st: VisualState) => `${st.facing?.join()} ${st.fromEye}`
  useEffect(() => {
    asked.current = askedBy(state)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (faced.current === stateKey) return
    faced.current = stateKey
    if (solid) {
      const wanted = askedBy(state)
      if (wanted !== asked.current || part !== (state.fromEye ? 1 : 0))
        turnTo(aim(state), state.fromEye ? 1 : 0)
      asked.current = wanted
      return
    }
    const target = facing(figure as Figure<unknown>, state.face)
    if (target) turnTo(target)
    // Only a new step turns the globe: moving a point does not
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateKey])
  useEffect(() => stopTurning, [])

  const [drag, setDrag] = useState<Drag | undefined>(undefined)
  // The bowl is as high as its figure asks, but keeps its rim while a point is dragged on it
  const reach = useMemo(() => {
    if (scene.projection !== 'hyperboloid') return 2
    if (drag?.kind === 'point') return drag.reach
    return bowlReach(
      fitNames.flatMap((n) => {
        const v = (figure as Figure<unknown> as Figure<Vec3>).get(n)
        return v?.kind === 'point' ? [v.at] : []
      }),
    )
  }, [scene.projection, drag, figure, fitNames])
  const chart = useMemo(
    () =>
      chartOf(
        scene,
        turn,
        reach,
        solid ? lookAt(scene, figure as Figure<unknown>, turn, part) : undefined,
      ) as Chart<P>,
    [scene, turn, reach, solid, figure, part],
  )
  const geometry = useMemo(() => ({ space: given.space, chart }), [given.space, chart])
  const globe = chart.kind === 'hemisphere'
  const bowl = chart.kind === 'bowl'
  const turns = globe || bowl || solid
  const coast = useCoast(Boolean(scene.earth))
  const model = chart.kind === 'disk' || chart.kind === 'klein' || globe
  const box = useRef<HTMLDivElement>(null)
  /** The patterns are named in the whole page: each figure has its own */
  const patterns = `pattern-${useId().replace(/\W/g, '')}`
  const [size, setSize] = useState<Size>({ width: 0, height: 0 })
  /** Fitting is on until the reader zooms or pans; "fit" turns it on again */
  const [fitting, setFitting] = useState(true)
  const [manual, setManual] = useState<View | undefined>(undefined)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => setSize({ width: el.clientWidth, height: el.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // A step that unrolls is one figure: its view holds what any act needs, and keeps still
  const states = [...(acts ?? []), state]
  // Texts beside the figure need room at its sides; a letter, or what is inside an angle, does not
  const written = states.some(
    (st) =>
      Object.entries(st.labels).some(
        ([name, text]) =>
          text.length > 2 && !['angle', 'polygon'].includes(figure.get(name)?.kind ?? ''),
      ) || Object.keys(st.times ?? {}).some((name) => figure.get(name)?.kind === 'segment'),
  )
  const sheet = chart.kind === 'sheet'
  const ratios = Boolean(ends || states.some((st) => st.times))
  /** What the view has to hold */
  const bounds = useMemo(
    () =>
      model
        ? boxOfRadius(radiusOf(scene))
        : scene.roll
          ? sheetBounds(scene.roll.sheet)
          : bowl
            ? bowlBounds(turn, reach)
            : chart.kind === 'flat'
              ? MAP_BOUNDS
              : chart.kind === 'central'
                ? chartedBounds(chart as Chart<unknown>, figure as Figure<unknown>, fitNames)
                : chart.kind === 'half-plane'
                  ? halfPlaneBounds(figure as Figure<unknown>, fitNames, roaming)
                  : solid
                    ? solidBounds(
                        chart as unknown as SolidChart,
                        scene,
                        figure as Figure<unknown> as Figure<Vec3>,
                        fitNames,
                        roaming,
                        part,
                      )
                    : including(
                        boundsOf(figure as Figure<unknown> as Figure<Point>, fitNames, roaming),
                        ...cornersOf(scene),
                        ...endsOf(ends as readonly Figure<unknown>[] | undefined, fitNames),
                      ),
    // A central map turns only toward what a step shows, and is fitted again on its way
    [model, scene, bowl, solid, part, turn, reach, chart, figure, ends, fitNames, roaming],
  )
  const isLow = size.height < LOW
  /** Nothing round, no axes and no ratios: the buttons go wherever they leave it larger */
  const plain = !(model || bowl || sheet || scene.axes || ratios)
  const plainKey = `${stateKey} ${size.width} ${size.height}`
  // Chosen when the step opens, and kept: while a point is dragged the buttons must not jump
  const [choice, setChoice] = useState({ key: '', column: false })
  if (isLow && plain && choice.key !== plainKey) {
    const { top, side, bottom } = ROOM.plain
    const sides = written ? FIT_SIDE_LABELS : undefined
    setChoice({
      key: plainKey,
      column:
        fit(bounds, size, top, sides ?? side, bottom, COLUMN).scale >
        fit(bounds, size, FIT_TOP, sides ?? FIT_MARGIN).scale,
    })
  }
  /** Low: the buttons go beside it */
  const low = isLow && (!plain || choice.column)
  // The names on a sheet are inside its edge, as those on the bowl
  const room =
    bowl || (sheet && low)
      ? ROOM.bowl
      : low
        ? scene.axes
          ? ROOM.axes
          : model
            ? ROOM.round
            : ratios
              ? ROOM.ratios
              : ROOM.plain
        : undefined
  const fitted = useMemo(
    () =>
      fit(
        bounds,
        size,
        // A disk or a globe is round: it leaves the corner with the buttons free by itself;
        // names above the figures need a line more
        (room ? room.top : model ? FIT_MARGIN : FIT_TOP) +
          (captions && Object.keys(captions).length ? FIT_CAPTION : 0),
        room && !(written && room === ROOM.plain)
          ? room.side
          : written
            ? FIT_SIDE_LABELS
            : FIT_MARGIN,
        room ? room.bottom : FIT_MARGIN,
        // The name of a point at the right edge keeps off the buttons
        low ? (room === ROOM.ratios ? COLUMN + 18 : COLUMN) : undefined,
      ),
    [bounds, model, low, room, size, written, captions],
  )
  const view = drag?.kind === 'point' ? drag.view : fitting ? fitted : (manual ?? fitted)
  // With acts the bar under the figure moves it, not the clock of one arrival
  const play = useArrival(acts ? undefined : state.arrival && stateKey)
  const place = placeAmong(acts ? (at ?? acts.length) : 0, acts?.length ?? 0)
  const now = acts?.[place.to] ?? state
  const before = place.t < 1 ? acts?.[place.to - 1] : undefined
  const onTheWay = useMemo(
    () => now.arrival && arriving(geometry.space, scene, figure, now.arrival),
    [geometry, scene, figure, now.arrival],
  )
  const time = acts ? place.t : play.t
  const drawn = time < 1 && onTheWay ? onTheWay(time) : figure
  const ticks = useMemo(
    () => (scene.axes ? axisTicks(view, size, degreesOf(scene), scene.grid === 'unit') : undefined),
    [scene, view, size],
  )
  // The lines behind the figure, the numbers over it: a line through one would hide it
  const axesDrawn = useMemo(() => {
    const all = ticks ? axes(view, size, ticks, degreesOf(scene)) : []
    return {
      lines: all.filter((s) => s.type !== 'label'),
      numbers: all.filter((s) => s.type === 'label'),
      all,
    }
  }, [ticks, view, size, scene])
  const drawing = useMemo(() => {
    const buttons = low
      ? {
          left: size.width - COLUMN,
          bottom: 8 + BUTTON * (3 + (play.replay ? 1 : 0) + (scene.eye ? 1 : 0)),
        }
      : undefined
    return (f: Figure<P>, st: VisualState) =>
      draw(f, st, view, size, geometry, captions, buttons, axesDrawn.all, scene.eye?.glass)
  }, [view, size, geometry, captions, low, play.replay, axesDrawn, scene.eye])
  const complete = useMemo(() => drawing(drawn, now), [drawing, drawn, now])
  const earlier = useMemo(() => before && drawing(figure, before), [drawing, figure, before])
  const rested = useMemo(() => before && drawing(figure, now), [drawing, figure, before, now])
  const shapes = useMemo(() => {
    if (!earlier) return complete
    const moving = new Set([...drawn].flatMap(([n, v]) => (figure.get(n) === v ? [] : [n])))
    // Names are placed for the figure at rest: what passes by would make them jump at every moment
    const placed = new Map((rested ?? []).map((s) => [s.key, s]))
    const to = complete.flatMap((s) =>
      s.type !== 'label' || moving.has(ownerOf(s.key)) ? [s] : (placed.get(s.key) ?? []),
    )
    return between(earlier, to, time, moving, new Set(now.arrival?.from))
  }, [earlier, complete, rested, time, drawn, figure, now.arrival])
  const press = useRef<{ name: string; x: number; y: number } | undefined>(undefined)
  /** The fingers on the figure now, and where each is */
  const fingers = useRef(new Map<number, Point>())
  const behind = useMemo(
    () => backdrop(chart, view, size, coast, scene.grid === 'unit'),
    [chart, view, size, coast, scene.grid],
  )
  // The grid of the plane only: in a model or a map it would suggest Euclidean measures
  const grid = useMemo(
    () =>
      chart.kind !== 'plane' || scene.grid === 'none'
        ? { xs: [], ys: [] }
        : // With numbers on the axes, a line of the grid for each of them
          ticks && scene.grid !== 'unit'
          ? { xs: ticks.across.map((t) => t.at), ys: ticks.up.map((t) => t.at) }
          : gridLines(view, size, scene.grid === 'unit' ? 1 : undefined),
    [chart.kind, scene.grid, view, size, ticks],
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
    if (e.pointerType === 'touch') {
      // The first finger of a gesture: any other left here was lifted unseen
      if (e.isPrimary) fingers.current.clear()
      fingers.current.set(e.pointerId, local(e))
      const [a, b] = [...fingers.current]
      if (a && b && drag?.kind !== 'pinch') {
        // A second finger: whatever the first was doing, the two now hold the figure
        stopTurning()
        press.current = undefined
        e.currentTarget.setPointerCapture(e.pointerId)
        setDrag({ kind: 'pinch', ids: [a[0], b[0]], from: [a[1], b[1]], view })
        return
      }
    }
    if (drag || e.button !== 0) return
    play.stop()
    stopTurning()
    const pick = (e.target as Element).closest('[data-target]')?.getAttribute('data-target')
    const at = local(e)
    const meant =
      pick ??
      (picks &&
        nearest(
          shapes.flatMap((s) =>
            s.type === 'point' && picks.names.includes(s.name)
              ? [{ name: s.name, x: s.cx, y: s.cy }]
              : [],
          ),
          at,
          TOUCH + 1,
        )?.name)
    press.current = meant ? { name: meant, x: e.clientX, y: e.clientY } : undefined
    // Where the targets of two points overlap, the point meant is the nearer, not the one above
    const name =
      (e.target as Element).closest('[data-point]') &&
      nearest(
        shapes.flatMap((s) =>
          s.type === 'point' && movableSet.has(s.name) ? [{ name: s.name, x: s.cx, y: s.cy }] : [],
        ),
        at,
        // The target has a rim, and a finger can be on it
        TOUCH + 1,
      )?.name
    e.currentTarget.setPointerCapture(e.pointerId)
    if (name) {
      const p = figure.get(name)
      if (p?.kind !== 'point') return
      const c = chart.toChart(p.at)
      const s = toScene(view, size, at)
      setDrag({ kind: 'point', id: e.pointerId, name, dx: c.x - s.x, dy: c.y - s.y, view, reach })
      for (const el of e.currentTarget.querySelectorAll<SVGGElement>('[data-point]'))
        if (el.dataset.point === name) el.focus()
    } else setDrag({ kind: turns ? 'turn' : 'pan', id: e.pointerId, ...at })
  }

  /** A point put at a place of the drawing: in space, where the line of sight meets what it is bound to */
  const moveTo = (name: string, c: Point) => {
    if (!solid) return onMove(name, chart.fromChart(c))
    const on = (figure as Figure<unknown> as Figure<Vec3>).get(scene.points[name]?.on ?? '')
    const ray = (chart as unknown as SolidChart).ray(c)
    const to =
      on?.kind === 'conic'
        ? on.ring && sightedOnRing(on.ring, ray)
        : on?.kind === 'polygon' || on?.kind === 'segment' || on?.kind === 'line'
          ? sighted(on, ray)
          : undefined
    if (to) onMove(name, to as P)
  }

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const at = local(e)
    if (fingers.current.has(e.pointerId)) fingers.current.set(e.pointerId, at)
    if (drag?.kind === 'pinch') {
      const [a, b] = drag.ids.map((id) => fingers.current.get(id))
      if (a && b) change(pinch(drag.view, size, drag.from, [a, b]))
      return
    }
    if (!drag || drag.id !== e.pointerId) return
    // A finger that picks a point trembles: until it goes away from it, nothing moves
    if (picks && press.current) {
      if (Math.hypot(e.clientX - press.current.x, e.clientY - press.current.y) < TAP) return
      press.current = undefined
    }
    if (drag.kind === 'pan') {
      change(pan(view, at.x - drag.x, at.y - drag.y))
      setDrag({ ...drag, ...at })
    } else if (drag.kind === 'turn' && bowl) {
      // As on a potter's wheel: the side toward the reader goes with the finger
      const degrees = 180 / Math.PI / (view.scale * Math.sinh(reach))
      setTurn((m) => wheeled(m, (at.x - drag.x) * degrees, (at.y - drag.y) * degrees))
      setDrag({ ...drag, ...at })
    } else if (drag.kind === 'turn' && solid) {
      // From the eye the figure does not turn: a drag comes out of it first
      if (part > 0) {
        if (Math.hypot(at.x - drag.x, at.y - drag.y) < LEAVES) return
        setDrag(undefined)
        turnTo(state.fromEye ? startTurn(scene) : aim(state))
        return
      }
      setTurn((m) => wheeled(m, (at.x - drag.x) * SOLID_DRAG, (at.y - drag.y) * SOLID_DRAG, LEVEL))
      setDrag({ ...drag, ...at })
    } else if (drag.kind === 'turn') {
      // What was under the finger stays under it, as on a globe held in the hand
      const from = hemisphereChart.fromChart(toScene(view, size, drag))
      const to = hemisphereChart.fromChart(toScene(view, size, at))
      setTurn((m) => dragged(m, from, to))
      setDrag({ ...drag, ...at })
    } else {
      const s = toScene(view, size, at)
      moveTo(drag.name, { x: s.x + drag.dx, y: s.y + drag.dy })
    }
  }

  const endDrag = (e: PointerEvent<SVGSVGElement>) => {
    fingers.current.delete(e.pointerId)
    if (drag?.kind === 'pinch') {
      // With one finger lifted the other holds nothing, or the figure would jump under it
      if (drag.ids.includes(e.pointerId)) setDrag(undefined)
      return
    }
    if (drag?.id !== e.pointerId) return
    setDrag(undefined)
    // A touch, not a drag of the view that began there
    const p = press.current
    press.current = undefined
    if (e.type === 'pointerup' && p && Math.hypot(e.clientX - p.x, e.clientY - p.y) < TAP) {
      if (picks) picks.onPick(p.name)
      else targets?.onPick(p.name)
    }
  }

  const onPointKey = (name: string) => (e: KeyboardEvent) => {
    if (picks?.names.includes(name) && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      return picks.onPick(name)
    }
    const dir = ARROWS[e.key]
    const p = figure.get(name)
    if (!dir || p?.kind !== 'point') return
    e.preventDefault()
    const jump = scene.points[name]?.step ?? 0
    const circle = figure.get(scene.points[name]?.on ?? '')
    if (jump && circle?.kind === 'circle') return onMove(name, jumped(circle, p.at, jump, dir))
    const step = Math.max((e.shiftKey ? FINE_STEP : KEY_STEP) / view.scale, jump)
    const c = chart.toChart(p.at)
    moveTo(name, { x: c.x + dir[0] * step, y: c.y - dir[1] * step })
  }

  const onGlobeKey = (e: KeyboardEvent<SVGSVGElement>) => {
    const dir = ARROWS[e.key]
    if (!turns || !dir || e.target !== e.currentTarget) return
    e.preventDefault()
    stopTurning()
    const by = e.shiftKey ? FINE_TURN : KEY_TURN
    if (solid) {
      if (part > 0) turnTo(state.fromEye ? startTurn(scene) : aim(state))
      else setTurn((m) => wheeled(m, dir[0] * by, dir[1] * by, LEVEL))
      return
    }
    setTurn((m) => (bowl ? wheeled(m, dir[0] * by, dir[1] * by) : keyed(m, dir[0], dir[1], by)))
  }

  const refit = () => {
    setFitting(true)
    if (solid) return turnTo(aim(state), state.fromEye ? 1 : 0)
    if (turns || scene.space === 'sphere')
      turnTo(facing(figure as Figure<unknown>, state.face) ?? startTurn(scene))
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
            aria-roledescription={
              globe ? strings.globe : bowl ? strings.bowl : solid ? strings.solid : undefined
            }
            aria-keyshortcuts={turns ? 'ArrowLeft ArrowRight ArrowUp ArrowDown' : undefined}
            tabIndex={turns ? 0 : undefined}
            onKeyDown={onGlobeKey}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={drag && drag.kind !== 'point' ? 'panning' : undefined}
          >
            <title id="figure-title">{title}</title>
            <desc id="figure-desc">{description}</desc>
            <Patterns id={patterns} />
            <g className="grid" aria-hidden="true">
              {grid.xs.map((x) => (
                <line key={`x${x}`} x1={x} y1={0} x2={x} y2={size.height} />
              ))}
              {grid.ys.map((y) => (
                <line key={`y${y}`} x1={0} y1={y} x2={size.width} y2={y} />
              ))}
            </g>
            <g aria-hidden="true">
              {[...behind, ...axesDrawn.lines, ...shapes, ...axesDrawn.numbers].map((s) => {
                switch (s.type) {
                  case 'path':
                    return (
                      <path
                        key={s.key}
                        d={s.d}
                        strokeWidth={s.width}
                        className={s.className}
                        opacity={s.opacity}
                        fill={s.pattern && `url(#${patterns}-${s.pattern})`}
                      />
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
                        opacity={s.opacity}
                      />
                    )
                  case 'label':
                    return (
                      <text key={s.key} x={s.x} y={s.y} className={s.className} opacity={s.opacity}>
                        {s.text}
                      </text>
                    )
                  default:
                    return null
                }
              })}
            </g>
            {targets && (
              <TargetLayer targets={targets} shapes={shapes} figure={figure as Figure<unknown>} />
            )}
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
                    opacity={s.opacity}
                    onKeyDown={onPointKey(s.name)}
                  >
                    <circle cx={s.cx} cy={s.cy} r={TOUCH} className="hit" />
                    <circle cx={s.cx} cy={s.cy} r={s.r + 3} className="focus-ring" />
                    <circle cx={s.cx} cy={s.cy} r={s.r} className={s.className} />
                  </g>
                ) : picks?.names.includes(s.name) ? (
                  <g
                    key={s.key}
                    tabIndex={0}
                    role="button"
                    aria-label={strings.pickable(s.name)}
                    className="movable pickable"
                    onKeyDown={onPointKey(s.name)}
                  >
                    <circle cx={s.cx} cy={s.cy} r={TOUCH} className="hit" />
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
                    opacity={s.opacity}
                    aria-hidden="true"
                  />
                )
              ) : null,
            )}
          </svg>
        )}
      </div>
      <div
        className={low ? 'view-controls column' : 'view-controls'}
        role="toolbar"
        aria-label={strings.viewControls}
      >
        {play.replay && (
          <button type="button" onClick={play.replay}>
            ↻ {strings.replay}
          </button>
        )}
        {scene.eye && (
          <button
            type="button"
            onClick={() => {
              setFitting(true)
              if (part > 0) turnTo(state.fromEye ? startTurn(scene) : aim(state))
              else turnTo(aim(state), 1)
            }}
          >
            {part > 0 ? strings.fromOutside : strings.fromEye}
          </button>
        )}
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
        <button type="button" onClick={refit} aria-pressed={fitting}>
          {strings.fit}
        </button>
      </div>
    </div>
  )
}

/** The patterns of the three classes of equal areas, in screen pixels: oblique lines, dots, waves */
function Patterns({ id }: { id: string }) {
  return (
    <defs>
      <pattern
        id={`${id}-1`}
        width={8}
        height={8}
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <path d="M4 0V8" strokeWidth={1.75} className="stroke equal-1" />
      </pattern>
      <pattern id={`${id}-2`} width={11} height={11} patternUnits="userSpaceOnUse">
        <circle cx={2.75} cy={2.75} r={1.9} className="dot equal-2" />
        <circle cx={8.25} cy={8.25} r={1.9} className="dot equal-2" />
      </pattern>
      <pattern id={`${id}-3`} width={12} height={9} patternUnits="userSpaceOnUse">
        <path d="M-3 4.5L0 2L6 7L12 2L15 4.5" strokeWidth={1.6} className="stroke equal-3" />
      </pattern>
    </defs>
  )
}

/** Small things above large ones, so each can be reached */
const DEPTH: Value<unknown>['kind'][] = [
  'polygon',
  'circle',
  'cycle',
  'graph',
  'line',
  'segment',
  'angle',
  'ideal',
  'point',
]

/** What the reader can touch, with room for a finger around it; with the keyboard, Tab and Enter */
function TargetLayer({
  targets,
  shapes,
  figure,
}: {
  targets: Targets
  shapes: Shape[]
  figure: Figure<unknown>
}) {
  const kindOf = (n: string) => figure.get(n)?.kind ?? 'point'
  const names = [...targets.names].sort(
    (a, b) => DEPTH.indexOf(kindOf(a)) - DEPTH.indexOf(kindOf(b)),
  )
  const answered = targets.picked !== undefined
  return (
    <g className={answered ? 'targets answered' : 'targets'}>
      {names.map((name) => {
        const kind = kindOf(name)
        const s = shapes.find((x) => x.key === (kind === 'angle' ? `${name}-sector` : name))
        if (!s || s.type === 'label') return null
        const label = strings.target(kind, name, targets.names.indexOf(name) + 1)
        const open = kind === 'segment' || kind === 'circle' || kind === 'graph'
        const className = [
          'target',
          open ? 'open' : '',
          name === targets.right ? 'right' : name === targets.picked ? 'wrong' : '',
        ]
          .filter(Boolean)
          .join(' ')
        const geometry = { className: open ? 'reach open' : 'reach' }
        const outline = { className: 'outline' }
        const shape = (props: { className: string }) =>
          s.type === 'path' ? (
            <path d={s.d} {...props} />
          ) : (
            // Around a point there is room for a finger: 44 px, with the stroke of .reach
            <circle cx={s.cx} cy={s.cy} r={s.type === 'point' ? 13 : s.r} {...props} />
          )
        return (
          <g
            key={name}
            className={className}
            data-target={answered ? undefined : name}
            role="button"
            aria-label={label}
            aria-disabled={answered || undefined}
            tabIndex={answered ? -1 : 0}
            onKeyDown={(e) => {
              if (answered || (e.key !== 'Enter' && e.key !== ' ')) return
              e.preventDefault()
              targets.onPick(name)
            }}
          >
            {shape(geometry)}
            {shape(outline)}
          </g>
        )
      })}
    </g>
  )
}
