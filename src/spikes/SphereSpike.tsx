// Spike sphere-r3f: a geodesic triangle on a sphere that turns and whose vertices drag,
// with React Three Fiber. Loaded on its own (React.lazy) only at #sphere, as a lesson
// with a sphere would be. It measures itself: refresh rate at rest, frame intervals
// during each gesture, time to the first frame. Throwaway: the reader of M4 replaces it.

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import {
  CatmullRomCurve3,
  DoubleSide,
  Group,
  Mesh,
  Quaternion,
  Raycaster,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three'
import { sphere } from '../engine/space/curved.ts'
import type { Vec3 } from '../engine/space/vec3.ts'
import { PALETTE, type Palette } from '../palette/palette.ts'

const START = performance.now()
const LIFT = 1.004 // lines float just above the surface, so the sphere does not hide them
const HIT_RADIUS = 0.14 // a vertex can be grabbed this far from its centre (sphere radius 1)
const FOV = 40 // vertical field of view, degrees
// How dark the rim of the sphere gets, as a share of the surface's light. In the light theme
// any shade takes bluish green under 3:1 near the rim (measured on the phone: 2.9 at 93%),
// so the sphere is not shaded; in the dark theme shade only adds contrast to the light lines.
const RIM = { light: 1, dark: 0.75 }
const MARGIN = 1.12 // room around the sphere, as a multiple of its radius

/** Distance of the camera that fits the sphere, with its margin, in the narrower side */
function fitDistance(aspect: number) {
  const half = (FOV * Math.PI) / 360
  const narrow = Math.min(half, Math.atan(Math.tan(half) * aspect))
  return MARGIN / Math.sin(narrow)
}

/** Radius of the sphere on screen, in CSS pixels */
function screenRadius(distance: number, height: number) {
  const half = (FOV * Math.PI) / 360
  return (1 / Math.sqrt(distance * distance - 1) / Math.tan(half)) * (height / 2)
}

/** Keeps the camera at the distance that fits the sphere when the page changes size */
function Fit() {
  const { camera, size, invalidate } = useThree()
  useEffect(() => {
    camera.position.set(0, 0, fitDistance(size.width / size.height))
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, size, invalidate])
  return null
}

type Triangle = [Vec3, Vec3, Vec3]

// --- measurement, kept outside React so that measuring does not cost renders

interface Gesture {
  kind: 'rotate' | 'drag'
  intervals: number[]
}
const stats = {
  refresh: 0, // ms between frames at rest, measured at start
  firstFrame: 0, // ms from navigation start to the first frame drawn
  moduleStart: START, // ms from navigation start to this module running (download included)
  vertices: [] as [number, number][], // where A, B, C are on screen, CSS pixels
  lastDown: undefined as { x: number; y: number; kind: string } | undefined,
  gestures: [] as Gesture[],
  current: undefined as Gesture | undefined,
  lastFrame: 0,
}
declare global {
  interface Window {
    sphereStats?: typeof stats
  }
}
window.sphereStats = stats

function summary(intervals: number[]) {
  if (intervals.length === 0) return undefined
  const s = [...intervals].sort((a, b) => a - b)
  const at = (q: number) => s[Math.min(s.length - 1, Math.floor(q * s.length))]!
  // The display may change rate during a gesture (a phone went from 60 to 90 Hz), so a frame
  // is slow when it takes half again the median frame of the gesture itself
  const slow = intervals.filter((x) => x > at(0.5) * 1.5).length
  return { frames: s.length, median: at(0.5), p95: at(0.95), max: s[s.length - 1]!, slow }
}

// --- geometry on the unit sphere

// The engine has z toward the north pole and x toward longitude 0; three.js has y up and
// the camera on +z. A cyclic swap of the axes is a rotation, so angles and lengths keep.
const v3 = (p: Vec3) => new Vector3(p[1], p[2], p[0])
const fromV3 = (v: Vector3): Vec3 => [v.z, v.x, v.y]

function geodesic(a: Vec3, b: Vec3, samples = 48): Vector3[] {
  return Array.from({ length: samples + 1 }, (_, i) =>
    v3(sphere.along(a, b, i / samples)).multiplyScalar(LIFT),
  )
}

/** Points of the arc that marks the angle at v between the sides toward a and b */
function angleArc(v: Vec3, a: Vec3, b: Vec3, radius: number): Vector3[] {
  const V = v3(v)
  const tangent = (p: Vec3) => {
    const P = v3(p)
    return P.sub(V.clone().multiplyScalar(P.dot(V))).normalize()
  }
  const u = tangent(a)
  const w = tangent(b)
  const angle = Math.acos(Math.max(-1, Math.min(1, u.dot(w))))
  const n = w
    .clone()
    .sub(u.clone().multiplyScalar(u.dot(w)))
    .normalize()
  const steps = 16
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = (angle * i) / steps
    const dir = u
      .clone()
      .multiplyScalar(Math.cos(t))
      .add(n.clone().multiplyScalar(Math.sin(t)))
    return V.clone()
      .multiplyScalar(Math.cos(radius))
      .add(dir.multiplyScalar(Math.sin(radius)))
      .multiplyScalar(LIFT)
  })
}

function Tube({ points, width, colour }: { points: Vector3[]; width: number; colour: string }) {
  const geometry = useMemo(
    () => new TubeGeometry(new CatmullRomCurve3(points), points.length * 2, width, 6, false),
    [points, width],
  )
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial color={colour} />
    </mesh>
  )
}

// --- the scene

function Scene({
  palette,
  triangle,
  setTriangle,
  labels,
}: {
  palette: Palette
  triangle: Triangle
  setTriangle: (t: Triangle) => void
  labels: RefObject<(HTMLSpanElement | null)[]>
}) {
  const { camera, gl, invalidate, size } = useThree()
  const group = useRef<Group>(null)
  const ball = useRef<Mesh>(null)
  const triangleRef = useRef(triangle)
  useEffect(() => {
    triangleRef.current = triangle
  }, [triangle])

  // Tilt the sphere once, so the north pole leans toward the reader
  useEffect(() => {
    group.current?.quaternion.setFromAxisAngle(new Vector3(1, 0, 0), 0.5)
    invalidate()
  }, [invalidate])

  // Pointer handling of our own: one raycast decides between dragging a vertex and turning
  useEffect(() => {
    const el = gl.domElement
    const raycaster = new Raycaster()
    const ndc = new Vector2()
    let mode:
      { kind: 'rotate'; x: number; y: number } | { kind: 'drag'; vertex: number } | undefined

    const ray = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      raycaster.setFromCamera(ndc, camera)
      return raycaster.ray
    }
    /** Where the pointer is on the sphere, in the group's coordinates; the rim when it is off */
    const onSphere = (e: PointerEvent): Vec3 => {
      const r = ray(e)
      const hit = ball.current ? raycaster.intersectObject(ball.current, false)[0] : undefined
      const world = hit
        ? hit.point.clone()
        : r.origin.clone().add(r.direction.clone().multiplyScalar(-r.origin.dot(r.direction)))
      const local = group.current!.worldToLocal(world).normalize()
      return fromV3(local)
    }

    const down = (e: PointerEvent) => {
      const r = ray(e)
      // The nearest visible vertex within reach, if the sphere does not hide it
      const front = ball.current
        ? raycaster.intersectObject(ball.current, false)[0]?.distance
        : undefined
      let best: { vertex: number; distance: number } | undefined
      triangleRef.current.forEach((p, i) => {
        const centre = group.current!.localToWorld(v3(p).multiplyScalar(LIFT))
        const along = centre.clone().sub(r.origin).dot(r.direction)
        const miss = r.origin
          .clone()
          .add(r.direction.clone().multiplyScalar(along))
          .distanceTo(centre)
        const hidden = front !== undefined && along > front + HIT_RADIUS
        if (miss < HIT_RADIUS && !hidden && (!best || along < best.distance))
          best = { vertex: i, distance: along }
      })
      mode = best
        ? { kind: 'drag', vertex: best.vertex }
        : { kind: 'rotate', x: e.clientX, y: e.clientY }
      stats.current = { kind: mode.kind, intervals: [] }
      stats.lastDown = { x: e.clientX, y: e.clientY, kind: mode.kind }
      stats.lastFrame = 0
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!mode) return
      if (mode.kind === 'drag') {
        const next = [...triangleRef.current] as Triangle
        next[mode.vertex] = onSphere(e)
        triangleRef.current = next
        setTriangle(next)
      } else {
        const dx = e.clientX - mode.x
        const dy = e.clientY - mode.y
        mode.x = e.clientX
        mode.y = e.clientY
        // A turn of one radian per sphere radius: the point under the finger follows it
        const angle = Math.hypot(dx, dy) / screenRadius(camera.position.length(), size.height)
        if (angle > 0) {
          const q = new Quaternion().setFromAxisAngle(new Vector3(dy, dx, 0).normalize(), angle)
          group.current!.quaternion.premultiply(q)
        }
      }
      invalidate()
    }
    const up = () => {
      if (stats.current) stats.gestures.push(stats.current)
      stats.current = undefined
      mode = undefined
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [camera, gl, invalidate, setTriangle, size])

  // Measure frames, and place the labels A, B, C over their vertices (hidden behind the sphere)
  useFrame(() => {
    const now = performance.now()
    if (stats.firstFrame === 0) stats.firstFrame = now
    if (stats.current) {
      if (stats.lastFrame > 0) stats.current.intervals.push(now - stats.lastFrame)
      stats.lastFrame = now
    }
    const toCamera = camera.position.clone().normalize()
    stats.vertices = triangleRef.current.map((p) => {
      const s = group.current!.localToWorld(v3(p).multiplyScalar(LIFT)).project(camera)
      return [((s.x + 1) / 2) * size.width, ((1 - s.y) / 2) * size.height]
    })
    // Each label sits 16 px from its vertex, away from the middle of the triangle on screen
    const [cx, cy] = stats.vertices
      .reduce(([x, y], [p, q]) => [x + p, y + q], [0, 0])
      .map((t) => t / 3) as [number, number]
    triangleRef.current.forEach((p, i) => {
      const el = labels.current[i]
      if (!el || !group.current) return
      const visible = group.current.localToWorld(v3(p)).normalize().dot(toCamera) > 0.05
      const [x, y] = stats.vertices[i]!
      const d = Math.hypot(x - cx, y - cy) || 1
      el.style.transform = `translate(${x + ((x - cx) / d) * 16}px, ${y + ((y - cy) / d) * 16}px) translate(-50%, -50%)`
      el.style.opacity = visible ? '1' : '0'
    })
  })

  const [a, b, c] = triangle
  const sides = useMemo(() => [geodesic(a, b), geodesic(b, c), geodesic(c, a)], [a, b, c])
  const arcs = useMemo(
    () => [angleArc(a, b, c, 0.16), angleArc(b, c, a, 0.16), angleArc(c, a, b, 0.16)],
    [a, b, c],
  )
  const ballGeometry = useMemo(() => new SphereGeometry(1, 96, 64), [])

  return (
    <group ref={group}>
      <mesh ref={ball} geometry={ballGeometry}>
        {/* Lambert: no specular light, so it gives the surface colour exactly where fully lit;
            the physical material gave a sphere a little darker than its colour */}
        <meshLambertMaterial color={palette.surface} side={DoubleSide} />
      </mesh>
      {sides.map((pts, i) => (
        <Tube key={`s${i}`} points={pts} width={0.009} colour={palette.ink} />
      ))}
      {arcs.map((pts, i) => (
        <Tube key={`a${i}`} points={pts} width={0.006} colour={palette.classes[i]!} />
      ))}
      {triangle.map((p, i) => (
        <mesh key={`v${i}`} position={v3(p).multiplyScalar(LIFT)}>
          <sphereGeometry args={[0.035, 16, 12]} />
          <meshBasicMaterial color={palette.ink} />
        </mesh>
      ))}
    </group>
  )
}

/** Measures the display's refresh interval at rest, before anything is touched */
function useRefreshRate(onDone: () => void) {
  useEffect(() => {
    const times: number[] = []
    let id = 0
    const tick = (t: number) => {
      times.push(t)
      if (times.length < 121) id = requestAnimationFrame(tick)
      else {
        const d = times
          .slice(1)
          .map((x, i) => x - times[i]!)
          .sort((p, q) => p - q)
        stats.refresh = d[Math.floor(d.length / 2)]!
        onDone()
      }
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [onDone])
}

const latLon = (lat: number, lon: number): Vec3 => sphere.fromScene([lat, lon])

export default function SphereSpike() {
  const theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  const palette = PALETTE[theme]
  const [triangle, setTriangle] = useState<Triangle>(() => [
    latLon(55, 10),
    latLon(5, -35),
    latLon(0, 40),
  ])
  const labels = useRef<(HTMLSpanElement | null)[]>([])
  const [, setTick] = useState(0)
  useRefreshRate(useMemo(() => () => setTick((t) => t + 1), []))
  // Refresh the numbers twice a second: cheap, and outside the frames being measured
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 500)
    return () => clearInterval(id)
  }, [])

  const [a, b, c] = triangle
  const angles = [sphere.angle(a, b, c), sphere.angle(b, c, a), sphere.angle(c, a, b)].map(
    (x) => (x * 180) / Math.PI,
  )
  const sum = angles.reduce((p, q) => p + q, 0)
  const last = stats.gestures.at(-1)
  const lastSummary = last && summary(last.intervals)
  const all = (kind: Gesture['kind']) =>
    summary(stats.gestures.filter((g) => g.kind === kind).flatMap((g) => g.intervals))
  const line = (s: ReturnType<typeof summary>) =>
    s
      ? `${s.frames} frames, median ${s.median.toFixed(1)} ms, p95 ${s.p95.toFixed(1)} ms, max ${s.max.toFixed(0)} ms, slow ${s.slow}`
      : '—'

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: palette.background, color: palette.ink }}
    >
      {/* flat: no tone mapping, which by default would change the palette's colours */}
      <Canvas
        flat
        frameloop="demand"
        camera={{ position: [0, 0, fitDistance(innerWidth / innerHeight)], fov: FOV }}
        style={{ touchAction: 'none' }}
        dpr={[1, 2]}
      >
        {/* Lambert shading divides by π: these give the surface colour where the light
            falls straight on and RIM of it, in linear light, at the rim */}
        <ambientLight intensity={RIM[theme] * Math.PI} />
        <directionalLight position={[1, 1.5, 4]} intensity={(1 - RIM[theme]) * Math.PI} />
        <Fit />
        <Scene palette={palette} triangle={triangle} setTriangle={setTriangle} labels={labels} />
      </Canvas>
      {['A', 'B', 'C'].map((name, i) => (
        <span
          key={name}
          ref={(el) => {
            labels.current[i] = el
          }}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            pointerEvents: 'none',
            fontStyle: 'italic',
            fontFamily: 'Georgia, serif',
            fontSize: '1.1rem',
          }}
        >
          {name}
        </span>
      ))}
      <pre
        id="sphere-stats"
        style={{
          position: 'absolute',
          left: 8,
          top: 8,
          margin: 0,
          fontSize: '11px',
          lineHeight: 1.4,
          pointerEvents: 'none',
          whiteSpace: 'pre-wrap',
        }}
      >
        {[
          `A ${angles[0]!.toFixed(1)}°  B ${angles[1]!.toFixed(1)}°  C ${angles[2]!.toFixed(1)}°  sum ${sum.toFixed(1)}°`,
          `refresh ${stats.refresh.toFixed(2)} ms · first frame ${stats.firstFrame.toFixed(0)} ms · dpr ${window.devicePixelRatio}`,
          `last ${last?.kind ?? ''}: ${line(lastSummary)}`,
          `all rotate: ${line(all('rotate'))}`,
          `all drag: ${line(all('drag'))}`,
        ].join('\n')}
      </pre>
    </div>
  )
}
