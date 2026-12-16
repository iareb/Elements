# Spike: globe-svg

December 16, 2026. Tried while planning M4, in a throwaway copy outside the repository.

**Question.** Can the SVG renderer, which draws the sphere as a fixed hemisphere since M2, draw a globe that turns under the finger, or does M4 need three.js as the [sphere-r3f spike](sphere-r3f.md) had settled?

**Answer: yes, SVG is enough, on the computer. The phone is still to be measured: it is the first thing M4 does.**

The [design](../design.md#cost-of-rendering-assessment-of-december-13-2026) had chosen three.js because hiding what goes behind the sphere would cost as much in SVG as learning it. That work was then done anyway, in step 2.2: the renderer follows geodesics and circles point by point, hides what is behind and cuts it at the outline.

## What was built

- **A chart that turns.** The sphere is drawn after a rotation, and a place on the screen is taken back through the opposite one. Segments, angle arcs and letters came out right with no change. Circles, ticks, patterns and the dragging of a vertex go through the same code, but were not looked at in the trial.
- **One gesture, two meanings,** as in the sphere-r3f spike: on a vertex it moves the vertex; anywhere else it turns the globe, and the place under the finger follows it.
- **Meridians and parallels that turn,** with those behind dashed and fainter.
- **Polygons cut at the outline.** A triangle partly behind is now filled up to the edge; since M2 it was not filled at all.
- **Coastlines of about 5,000 points,** invented, as many as the real ones at 1:110,000,000.

## Numbers

| | |
| --- | --- |
| Weight added to the app | about 1 kB compressed, without the coastlines (three.js and React Three Fiber: 247 kB) |
| One movement of a drag, on the development computer | 1.7 ms median, 2.7 ms at the 95th percentile, over 200 movements: computing the figure, the globe and the coastlines, and updating the page |
| Real coastlines, coordinates alone | about 19 kB compressed, without the smallest islands and before any other reduction |

## What SVG keeps, and three.js would have asked for again

Arcs, ticks and letters placed clear of the lines; the patterns of equal areas; points reached with Tab and moved with the arrows; answers touched in the figure; movements from one step to the next; the palette's exact colours with no care for lights and materials.

## Decision

**M4 draws the globe in SVG** (the maintainer, December 16, 2026). three.js stays a choice for M5 and M6, for the hyperboloid and for curved surfaces, where hiding is not a matter of one outline. The sphere-r3f report keeps its value for them.

## What was not tried

- **The phone.** The time to paint was not measured either, only the computation. If turning is not smooth there, in order: fewer points for the coastlines while the globe turns, then the globe painted on a canvas under the figure, then three.js.
- **Turning with the keyboard,** and the orientation a step asks for.
- **A shade that makes the globe look round.** The dashed lines behind already help.
