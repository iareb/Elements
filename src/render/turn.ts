// Turning the globe: rotations of ℝ³ as the reader's finger, the keys and the steps of a lesson
// ask for them. Pure, no React and no DOM. Drawing coordinates of the globe: x toward the
// reader, y to the right, z up (chart.ts).

import { sphere } from '../engine/space/curved.ts'
import { multiply, type Mat3, type Vec3 } from '../engine/space/vec3.ts'

export const transpose = (m: Mat3): Mat3 => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]

const RADIANS = Math.PI / 180

/**
 * The rotation that brings latitude and longitude (degrees) in front, with north up: first
 * round the axis of the poles, then tilting toward the viewer.
 */
export function facingTurn(latitude: number, longitude: number): Mat3 {
  const [cl, sl] = [Math.cos(latitude * RADIANS), Math.sin(latitude * RADIANS)]
  const [co, so] = [Math.cos(longitude * RADIANS), Math.sin(longitude * RADIANS)]
  // Round the poles by −longitude, then about the axis pointing east by the latitude
  return [cl * co, cl * so, sl, -so, co, 0, -sl * co, -sl * so, cl]
}

/** The rotation by an angle (radians) about a unit axis, turning to the left seen from its tip */
export function rotation(axis: Vec3, angle: number): Mat3 {
  const [x, y, z] = axis
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  const t = 1 - c
  return [
    t * x * x + c,
    t * x * y - s * z,
    t * x * z + s * y,
    t * x * y + s * z,
    t * y * y + c,
    t * y * z - s * x,
    t * x * z - s * y,
    t * y * z + s * x,
    t * z * z + c,
  ]
}

/** The globe turned so that what was seen at `from` is seen at `to` (two points of the unit sphere in drawing coordinates) */
export function dragged(turn: Mat3, from: Vec3, to: Vec3): Mat3 {
  if (sphere.distance(from, to) < 1e-12) return turn
  return multiply(sphere.translation(from, to), turn)
}

/** Arrow keys: left and right turn about the vertical axis, up and down about the horizontal one */
export function keyed(turn: Mat3, dx: number, dy: number, degrees: number): Mat3 {
  const a = (degrees * Math.PI) / 180
  const r = dx !== 0 ? rotation([0, 0, 1], dx * a) : rotation([0, 1, 0], dy * a)
  return multiply(r, turn)
}

/** The axis and angle of the rotation from one turn to another */
function between(from: Mat3, to: Mat3): { axis: Vec3; angle: number } {
  const r = multiply(to, transpose(from))
  const cos = Math.max(-1, Math.min(1, (r[0] + r[4] + r[8] - 1) / 2))
  const angle = Math.acos(cos)
  const v: Vec3 = [r[7] - r[5], r[2] - r[6], r[3] - r[1]]
  const n = Math.hypot(...v)
  if (n > 1e-9) return { axis: [v[0] / n, v[1] / n, v[2] / n], angle }
  if (angle < 1e-9) return { axis: [0, 0, 1], angle: 0 }
  // Half a turn: the axis is the column of r + I that is longest
  const cols: Vec3[] = [
    [r[0] + 1, r[3], r[6]],
    [r[1], r[4] + 1, r[7]],
    [r[2], r[5], r[8] + 1],
  ]
  const best = cols.reduce((a, b) => (Math.hypot(...b) > Math.hypot(...a) ? b : a))
  const m = Math.hypot(...best)
  return { axis: [best[0] / m, best[1] / m, best[2] / m], angle }
}

/** On the way from one turn to another, at a time from 0 to 1: the shortest turning */
export function turning(from: Mat3, to: Mat3): (t: number) => Mat3 {
  const { axis, angle } = between(from, to)
  return (t) => (t >= 1 ? to : multiply(rotation(axis, t * angle), from))
}

/** The bowl is seen from at least this high, and at most from straight above, in degrees */
const LOWEST = 20
const HIGHEST = 90

/**
 * The bowl of the hyperboloid turned as on a potter's wheel, by so many degrees to the right, and
 * tipped toward the reader by so many down: it never leans to a side. So is a figure in space.
 */
export function wheeled(turn: Mat3, right: number, down: number, lowest = LOWEST): Mat3 {
  const degrees = 180 / Math.PI
  const height = Math.atan2(turn[2], turn[8]) * degrees + down
  const side = Math.atan2(-turn[3], turn[4]) * degrees - right
  return facingTurn(Math.max(lowest, Math.min(HIGHEST, height)), side)
}
