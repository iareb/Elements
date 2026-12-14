// Spike palette: prints contrast and distances of the palette for the report.
// node scripts/palette-check.ts

import { contrast, distance, fromHex, simulate, toHex, VISIONS } from '../src/palette/colour.ts'
import { PALETTE, type Theme } from '../src/palette/palette.ts'

const f = (x: number) => x.toFixed(1)

for (const theme of ['light', 'dark'] as Theme[]) {
  const p = PALETTE[theme]
  const figure: [string, string][] = [
    ['ink', p.ink],
    ['auxiliary', p.auxiliary],
    ['class 1', p.classes[0]],
    ['class 2', p.classes[1]],
    ['class 3', p.classes[2]],
  ]
  console.log(`\n### ${theme}\n`)
  console.log('| Colour | Hex | Contrast on background | Contrast on sphere surface |')
  console.log('| --- | --- | --- | --- |')
  for (const [name, hex] of figure)
    console.log(
      `| ${name} | \`${hex}\` | ${f(contrast(fromHex(hex), fromHex(p.background)))} | ${f(contrast(fromHex(hex), fromHex(p.surface)))} |`,
    )

  console.log(
    '\nSmallest Oklab distance (×100) between two of the three classes, and between any two colours of the figure:\n',
  )
  console.log('| Vision | Classes | Pair | Any figure colours | Pair | Class 1, 2, 3 seen as |')
  console.log('| --- | --- | --- | --- | --- | --- |')
  for (const v of VISIONS) {
    const sim = figure.map(([n, h]) => [n, simulate(fromHex(h), v)] as const)
    const smallest = (items: typeof sim) => {
      let best = { d: Infinity, pair: '' }
      for (let i = 0; i < items.length; i++)
        for (let j = i + 1; j < items.length; j++) {
          const d = distance(items[i]![1], items[j]![1])
          if (d < best.d) best = { d, pair: `${items[i]![0]} – ${items[j]![0]}` }
        }
      return best
    }
    const classes = smallest(sim.slice(2))
    const all = smallest(sim)
    console.log(
      `| ${v} | ${f(classes.d)} | ${classes.pair} | ${f(all.d)} | ${all.pair} | ${sim
        .slice(2)
        .map(([, c]) => `\`${toHex(c)}\``)
        .join(' ')} |`,
    )
  }
}

// The reference: the smallest distance between two colours of the Okabe–Ito set itself
const OKABE_ITO = ['#E69F00', '#56B4E9', '#009E73', '#F0E442', '#0072B2', '#D55E00', '#CC79A7']
console.log(
  '\nReference, the seven colours of Okabe–Ito (without black), smallest pair distance:\n',
)
for (const v of VISIONS) {
  let d = Infinity
  for (let i = 0; i < OKABE_ITO.length; i++)
    for (let j = i + 1; j < OKABE_ITO.length; j++)
      d = Math.min(
        d,
        distance(simulate(fromHex(OKABE_ITO[i]!), v), simulate(fromHex(OKABE_ITO[j]!), v)),
      )
  console.log(`- ${v}: ${f(d)}`)
}
