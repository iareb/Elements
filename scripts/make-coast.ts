// node scripts/make-coast.ts <land-110m.json>: writes src/render/coast-data.ts, the coastlines of
// the globe, from the land of Natural Earth at 1:110,000,000 (public domain), in the TopoJSON
// form of the npm package world-atlas 2.0.2 (https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json).
// The file is read from wherever it was downloaded and is not kept in the repository.
// Each coastline becomes latitude and longitude in tenths of a degree, as whole numbers.

import { readFileSync, writeFileSync } from 'node:fs'

interface Topology {
  type: 'Topology'
  transform: { scale: [number, number]; translate: [number, number] }
  arcs: [number, number][][]
}

const file = process.argv[2]
if (!file) throw new Error('usage: node scripts/make-coast.ts <land-110m.json>')
const topology = JSON.parse(readFileSync(file, 'utf8')) as Topology
if (topology.type !== 'Topology') throw new Error(`${file} is not TopoJSON`)
const { scale, translate } = topology.transform

const lines = topology.arcs.map((arc) => {
  // Positions are quantized and written as differences from the previous one
  let x = 0
  let y = 0
  const out: number[] = []
  for (const [dx, dy] of arc) {
    x += dx
    y += dy
    const lon = Math.round((x * scale[0] + translate[0]) * 10)
    const lat = Math.round((y * scale[1] + translate[1]) * 10)
    // Two points that round to one are drawn as one
    if (out.length && out.at(-2) === lat && out.at(-1) === lon) continue
    out.push(lat, lon)
  }
  return out
})

const kept = lines.filter((l) => l.length >= 4)
const points = kept.reduce((n, l) => n + l.length / 2, 0)
writeFileSync(
  'src/render/coast-data.ts',
  `// Written by scripts/make-coast.ts from Natural Earth, land at 1:110,000,000 (public domain,
// https://www.naturalearthdata.com), through world-atlas 2.0.2: ${kept.length} coastlines,
// ${points} points. Each is latitude, longitude, latitude, longitude… in tenths of a degree.

// prettier-ignore
export const COAST_DATA: readonly (readonly number[])[] = [
${kept.map((l) => `[${l.join(',')}]`).join(',\n')},
]
`,
)
console.log(`src/render/coast-data.ts: ${kept.length} coastlines, ${points} points`)
