// The coastlines of the Earth as points of the unit sphere, for the figures that ask for them
// (earth: true in a scene). FigureView imports this file only then, so it is a file of its own
// that no other page downloads.

import { sphere } from '../engine/space/curved.ts'
import type { Vec3 } from '../engine/space/vec3.ts'
import { COAST_DATA } from './coast-data.ts'

export const COAST: readonly (readonly Vec3[])[] = COAST_DATA.map((line) => {
  const out: Vec3[] = []
  for (let i = 0; i + 1 < line.length; i += 2)
    out.push(sphere.fromScene([line[i]! / 10, line[i + 1]! / 10]))
  return out
})
