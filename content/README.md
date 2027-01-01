# Lessons

Lessons live here as data (construction, scenes, steps) and text (one Markdown file per language), separate from the code, so the engine can change without losing them and contributors need not program. The format was settled by the [`lesson-format` spike](../docs/spikes/lesson-format.md).

Every lesson follows [the principles](../docs/principles.md): it starts from an everyday situation, every proof step says what, why and on what it rests, and every fact has a source.

## Files

| File | What it holds |
|---|---|
| `lessons/<id>/lesson.yaml` | The lesson's data: entries for "Consulta", scenes (points, constructed objects, degenerate cases), sections and proof steps with what they show, mark equal and measure |
| `lessons/<id>/it.md` | Its Italian text: one `## <kind> <id>` block for every part of `lesson.yaml` |
| `references.yaml`, `references.it.md` | Euclid's definitions, postulates, common notions and propositions that the steps cite, and later results (`thm.`) that a lesson proves and another cites, with their source and short text |
| `catalogue.yaml`, `catalogue.it.md` | The whole path, as the home page shows it: the themes, the lessons written and the cards of those to come |
| `sources.yaml` | The editions the lessons cite, with a link to a scan |
| `register.yaml` | The register of checks: every fact a citation rests on (F-xx, checked on a source) or every calculation (V-xx), with where or how it was checked |
| `schema/` | JSON Schemas for editors, written by `pnpm schemas` from `src/engine/lesson/schema.ts` |

## Languages

Everything the reader sees exists in every language of `LANGUAGES` (`src/engine/lesson/schema.ts`): Italian now, English from M15. Long texts have one file per language. The short ones in the data files, the label of a reference and where a source says something, are written per language in place:

```yaml
post.3:
  label: { it: Post. 3 }
  sources: [{ source: heath-1908-1, at: { it: 'Libro I, Post. 3, p. 154' }, register: F-03 }]
```

`pnpm lessons` refuses a text that lacks a language. The register stays in English only: it is a working document of the repository, which the reader links but does not show.

## Order and places

`order` in `lesson.yaml` gives the lesson its place in the list: the first steps count from 1, the foundations from 51, proposition n of Book I is 100 + n, of Book III 300 + n, the lessons on the circle and on waves from 401, those on similar shapes from 501, those on trigonometry from 601, those on the sphere from 701, those on the hyperbolic plane from 801, those on what holds the spaces together from 901, those on projective geometry from 951. Two lessons cannot share a place.

A reference (a postulate, a definition…) can name the `lesson` that explains it and, in that lesson, the `section`: a citation then opens exactly there. A section that states facts no entry or reference carries can list its own `sources`.

```yaml
post.3:
  lesson: foundations
  section: postulate-3
```

A proposition can name what it `uses`: the results worth showing under its text, not the whole list of its proof. The reader opens them from there, so a step that cites I.29 shows that I.29 rests on the fifth postulate.

From the citations of the steps the app works out which lessons each one rests on, where it is used, and the map on the home page (`src/engine/lesson/graph.ts`). A result with no `lesson` of its own leads on to what it `uses`: I.47 cites I.41, which uses I.37, so it rests on the lesson on measuring. Nothing is written by hand, so `uses` must be right. `pnpm lessons` refuses lessons that rest on one another in a ring.

## Links

A text can lead to another place of the app: `[Triangoli sulla sfera](#/spherical-triangles/statement)`. The address is a lesson, a section or a step, or a card; `pnpm lessons` refuses one that leads nowhere.

## The catalogue

The home page shows the path in the order of `catalogue.yaml`, numbered, each theme a stage: a card on the home page, and a page of its own at `#/tappa/<theme>`. Neighbouring stages share an `area`, the heading they stand under. No lesson may come before those its proofs rest on: `pnpm lessons` refuses that order.

Every lesson has its place in one theme of `catalogue.yaml`, also before it is written: then it has a card, which says what it will be about and, under `### how`, how it will be made, with its levels, the propositions it will treat (`euclid`) and where to `start` meanwhile. Its facts go through the register like a lesson's.

A card has the id, and so the address, that its lesson will have. When the lesson is written the card is removed, as `pnpm lessons` asks, and every link to it opens the lesson.

Every entry says its `kind` (definition, postulate, common notion, proposition), which determines its heading in "Consulta". A definition also has a `topic` (lines, angles, triangles, figures, circle, symmetry, spaces, reasoning) or an equivalent definition in Euclid (`euclid: def.10`), which gives it its topic and place in order.

## Figures

A Euclidean circle can carry `disk: true` alongside `circle` to shade its interior. Construction and measurements still use the boundary. Name both the region and its boundary in the text.

Besides segments, circles, angles and intersections, a scene can hold:

```yaml
objects:
  r: { line: [A, B] } # the whole line through A and B, also on the sphere and in the disk
  H: { corner: [A, B] } # level with A, in line above or below B; in the plane only
  M: { along: { from: A, direction: [A, B], times: 0.5 } } # times: a multiple of AB
  X: { intersection: [r, s] } # two lines meet once: pick is needed with a circle or on the sphere
  F: { along: { from: D, direction: [D, E], length: AB } } # as long as AB; a circle's radius can be a segment too
  D: { turn: { point: B, around: A, by: 60 } } # to the left, in degrees or by an angle above; clockwise: true for the right
  E: { mirror: { point: C, in: [A, B] } } # the mirror image of C in the line AB; B can be a point at infinity
  D: { carry: { point: B, from: A, to: C } } # B carried by the slide that takes A to C
  ABC: { angle: [A, B, C], right: true } # marked with a square, and checked on the random figures
```

A free point can be bound to a segment, a line or a circle: `P: { at: [1, 2], movable: true, on: c }` stays at the place of `c` nearest to where it is put.

Use `when: { not-opposite: [E, F, A, D] }` with `response: keep-last-valid` when A and D must stay on opposite sides of the line EF. A move onto the line or to the same side keeps the last valid figure and explains the restriction.

An intersection with `pick: { only: true }` selects a meeting only when the two curves have exactly one. Use it with `optional: true` to name a tangency separately from the two branches selected with `left-of` and `right-of`.

Use `examples` in a scene when a precise position is needed for comparison with a nearby case. Each example has a stable key, a localised `label` and `points` with coordinates for every movable point. The build checks that the positions satisfy the scene's constraints. Buttons apply all positions together. A move clears the selection, and a separate button restores the positions in `points` at the scene level.

```yaml
examples:
  midpoint:
    label: { it: 'Tappa a metà' }
    points: { A: [-2, 0], B: [2, 0], M: [0, 0] }
```

In a measure such as `{ values: [RPQ, PQS], total: true, threshold: 180 }`, the panel compares the sum with the threshold before formatting the reading. The units are the same as for the total. Use this to show when two readings can round to the same number on opposite sides of a boundary.

A row of equal triangles is as long as the reader makes it, with two buttons under the figure. The number is a `count` of the scene, and keeps its value from one scene to another with the same name:

```yaml
counts: { n: { at: 3, from: 2, to: 8 } } # it starts at 3
objects:
  all: { row: { triangle: [A, B, C], count: n, of: triangles } } # ABC, slid along AC again and again
  bases: { row: { triangle: [A, B, C], count: n, of: bases } } # a road: n times AC
  tips: { row: { triangle: [A, B, C], count: n, of: tips, next: D } } # from tip to tip: n − 1 times BD
  Z: { along: { from: A, direction: [A, C], times: n } } # the end of the row
```

A road can be marked `equal`, piece by piece, and measured as a segment can; on the sphere it may be longer than a turn. The random figures draw the count too.

A count can also be moved with a slider, when it is the radius of a sphere or how far a sheet is rolled:

```yaml
globe:
  space: sphere
  counts: { r: { at: 1, from: 1, to: 10 } }
  radius: r # along … length: 1 stays long 1 while the sphere grows; points stay at their latitude and longitude
sheet:
  space: euclidean
  counts: { rolled: { at: 0, from: 0, to: 100 } } # hundredths: at 100 the edges touch
  roll: { by: rolled, sheet: [8, 5] } # width and height, around the origin; no length on it changes
```

A measure can claim something (`equal`, `greater`, or a `sum` with its comparison), checked on the random figures, or only show values:

```yaml
measure:
  - { sum: [AK, KB], equals: [AH, HB] } # or a number, or one name
  - { sum: [AM, MB], at-least: AB }
  - { values: [RPQ, PQS], total: true } # shown, with no claim; total adds their sum
  - { curvature: ABC } # shown: the area of a triangle, its angle sum less 180°, and the second over the first
```

The reader sees the parts of a sum and the sum; two sums compared with each other are shown as sums only.

A section or a step can write beside a segment, inside an angle or a polygon, or after the name of a point, or at the end of a line, with `labels`. A line with a label has to be shown. An angle or a polygon with a label is called by it in the measures too, unless two share the label or it is a sum, like α + β; a label can then go on something measured and not shown. Mathematical notation only, the same in every language: words belong to the language file. A length is never negative, so a difference of coordinates that the reader can turn over by dragging takes its bars.

```yaml
show: [AH, HB, AB]
labels: { A: '(x₁, y₁)', AH: '|x₂ − x₁|' }
```

`quiet` leaves points out of the drawing, names included: those that only hold up a figure.

A section can write a name above each of its figures, in the language file, under `### names`: one line each, the object and its name. Unlike labels these are words, so they belong to the language. The names of the objects a "touch it" question asks about appear only once it is answered, and become its correction.

```markdown
### names
AOB: acuto
CPD: retto
```

A polygon has an area, so it can be measured and marked equal like a segment or an angle: a class of `equal` polygons shares a colour and a pattern, oblique lines, dots or waves in the order of the classes. Under the figure it is called by its corners, "area ABCD", whatever its name in the scene.

On the sphere, `when: { antipodal: [A, B, C] }` catches any antipodal pair in the list. Use `suspend-measures` when lengths still make sense but a triangle needs unambiguous short arcs. An `optional: true` line can disappear when its two endpoints fail to determine a unique line, as at antipodes. The distance between the endpoints remains measurable.

A `coincident` guard can also list ideal endpoints. It compares their boundary directions, so separate movable handles on the same radial ray still trigger that guard.

An `outside-open-circle: [P, edge]` guard catches a point on or outside a constructed circle. An intersection can use `within: [[A, B, D]]` to accept only crossings strictly on D's side of the line AB. Use `missingPoint: { point: C, text: { it: '…' } }` in a scene to explain why an optional intersection is absent. In the Poincaré disk, `diskCentre: c` marks the Euclidean centre of the drawn circle c for comparison with its intrinsic centre.

```yaml
objects:
  piece: { polygon: [A, H, D] }
  moved: { polygon: [B, K, C] }
equal: [[piece, moved]]
measure:
  - { sum: [piece, moved], equals: whole } # areas with areas, as lengths with lengths
```

The squares behind a figure of the plane follow the zoom. A scene can fix them, next to its `space`: `grid: unit` draws squares of side 1, where areas are read in them, and `grid: none` draws none, where counting them would spoil a comparison.

`arrive` makes something come into place by moving, from where another object of its kind is. A figure that keeps its shape moves as a sheet of paper would: it slides and turns, or is folded over. The state is complete without it, a button plays it again, and who prefers less motion sees the figure in place at once.

```yaml
arrive: { ACE: BAC } # the angle BAC travels to ACE
arrive: { DEF: ABC } # a polygon brings its corners, in the order written
```

A step of a proof can unroll: `acts` are what its figure shows on the way, each a complete state like the step, which is the last of them. Between one act and the next, new lines grow from their first end, circles are swept as by a compass, areas appear, and what has an `arrive` moves. A bar under the figure runs through them, and a button plays them; the step opens complete, and who prefers less motion goes from act to act with nothing between. A triangle whose vertex slides along a parallel to its base keeps its area all the way: give it corners of its own, as a copy moves alone. An act takes no `face`: the globe turns once, for the step.

```yaml
- id: left-side
  acts:
    - show: [onAB, halfSquare]
    - { show: [onAB, slid], quiet: [S1, S2, S3], arrive: { slid: halfSquare } }
  show: [AB, AL]
```

Each act has its line in the language file, in order, and the step has the last one:

```markdown
### acts
- Metà del quadrato su AB.
- Il vertice scorre fino a C: la metà diventa FBC.
- Le metà sono uguali, quindi lo sono anche gli interi.
```

Use acts where they show something the figure at rest does not. The text of the step is written to be read without them.

Only the points marked `movable` change in the random figures; the others stay where they are written, as they do for the reader.

## Axes, coordinates and waves

A scene of the plane can have the two axes, with their numbers, through the origin:

```yaml
axes: true # or, to say more:
axes: { shows: [-5, -4, 5, 4] } # left, bottom, right, top: the view holds at least this, and keeps still
points:
  P: { at: [3, 2], movable: true, step: 1 } # jumps to whole numbers
  Q: { at: [1, 0], movable: true, on: c, step: 5 } # bound to a circle, jumps by 5°
objects:
  EOP: { angle: [E, O, P], whole: true } # how far E turns to the left to reach P, up to 360°
  intercepted: { angle: [B, O, C], excluding: A } # trace and measure the arc BC that leaves out A
  BCD: { angle: [B, C, D], right: true, distinct: true } # omit the angle if any two points coincide
```

With `degrees` the axis across is in degrees, so many for each unit of the drawing, and it can hold waves: the height times the sine, with a period and a shift. Each number can be a count, moved with a slider when it says what it is (`as`):

```yaml
axes: { degrees: 90 }
counts:
  t: { at: 60, from: 0, to: 360, as: angle, by: 5 } # or as: alpha, mirrors (angles too), period, shift, height (in tenths)
objects:
  P: { turn: { point: E, around: O, by: t } }
  w: { wave: { to: t, height: 1, period: 360, shift: 0 } } # drawn from 0° to t; only `to` is needed
  Q: { reached: { wave: w, at: t } } # the point of the wave at t
```

Measures can show coordinates and formulas, and claim that two formulas are equal. A formula reads `x.P` and `y.P`, the measures of segments, angles and areas by their name, and counts; it has `+ - * / ^`, `sqrt`, `abs`, `sin` and `cos` of degrees, and `sinh` and `cosh` of lengths; on the sphere a length is in degrees (`src/engine/lesson/formula.ts`):

```yaml
measure:
  - { coordinates: [P] } # P (3; 2)
  - { read: { 'sin α': 'y.P' } } # what to call it, in mathematical notation, and how to work it out
  - { identity: 'x.P^2 + y.P^2 = 1' } # checked on the random figures, and not shown
```

The jumps of a point are for the reader: the random figures ignore them, so a claim holds everywhere.

## Larger and smaller

A figure grows from a point with a count that is a factor, in tenths, under a slider: every point goes as many times as far from the centre. The view holds the figure at its smallest and at its largest, so it keeps still while the slider moves.

```yaml
counts:
  k: { at: 20, from: 5, to: 30, as: factor } # from × 0,5 to × 3
objects:
  D: { along: { from: O, direction: [O, A], times: k } } # and so for the other points
```

`times`, next to `equal` in a section or a step, writes beside a segment how many times another it is, "× 2", or inside a polygon how many times the area. It is read off the figure, so it follows the reader's hand, and shows a different number on each side where there are no scale models. Sides in proportion are not equal: they never go in `equal`, but `parts` can give each pair a colour.

```yaml
times: { DE: AB, EF: BC, DF: AC }
equal: [[BAC, EDF]]
measure:
  - { identity: 'DE / AB = EF / BC' } # two ratios are equal
  - { identity: 'DEF / ABC = k ^ 2' } # in a formula a factor is itself, 2 and not 20
  - { read: { 'DE : AB': 'DE / AB' } } # a ratio shown under the figure
```

## The sphere

A scene on the sphere is a globe that the reader turns with a finger or the arrows; what is behind shows through, dotted. Points are `[latitude, longitude]` in degrees. Next to its `space` the scene can say:

```yaml
facing: [50, 75] # what is in front at the start, north up
earth: true # the coastlines of the Earth, and lengths in kilometres instead of degrees
projection: flat # a map instead of the globe: flat, or central (every great circle a straight line)
```

On the sphere a length is the angle at the centre, in degrees; on the Earth, in kilometres, on a sphere of 6,371 km. A segment can go the long way round its great circle, or straight on a flat map, which between two points of one latitude is the parallel:

```yaml
objects:
  P: { antipode: A } # the point opposite to A
  d: { segment: [Roma, Tokyo], way: flat } # or way: long
```

Such a segment cannot stand for its line where two curves meet, nor hold a point. A section or a step can turn the globe to show something in front, with `face: P`; "Adatta" brings it back there.

A slice of the sphere is a polygon: `sA: { lune: [B, A, C] }` lies between the half great circles from A through B and through C, as far as the point opposite to A, and its area is twice its angle. On the sphere an area is shown as a share of the whole sphere, on the Earth in km².

The coastlines are made by `node scripts/make-coast.ts <land-110m.json>` from Natural Earth, land at 1:110,000,000, version 4.1.0, in the TopoJSON of the npm package world-atlas 2.0.2. The file downloaded stays out of the repository; the coastlines are downloaded by the reader only with a figure of the Earth.

## Figures in space

A scene with `space: solid` holds points, segments, lines and flat sheets in space. A point is `[x, y, z]`, z upward. The reader turns it with a finger or the arrows, as on a potter's wheel; what a sheet hides is dotted. A sheet is a polygon, and its corners must lie flat; one with `role: auxiliary` has a thin whole rim, because dashes would look like something hidden.

```yaml
space: solid
facing: [20, -46] # from how high and from which side it is seen at the start, in degrees
eye: { at: O, glass: glass } # the figure can be seen from O too, through a polygon
points:
  O: { at: [0, -4, 2] }
  P: { at: [-1, 4, 0], movable: true, on: floor } # a point to drag is bound to a sheet or a line
objects:
  floor: { polygon: [F1, F2, F3, F4], role: auxiliary }
  Q: { cast: { of: P, from: O, on: glass } } # the picture of P on the glass, or its shadow; also of tiles
  V: { pierce: { line: OW, sheet: glass } } # where a line goes through a sheet, which has no end
  h: { crease: [floor, glass] } # the line two sheets share
  tiles: { tiles: { in: floor, by: [6, 9] } } # so many across, so many deep; bare: true for the lines only
  c: { ring: { center: C, through: A, in: disc } } # a circle in the sheet of a polygon; a point can stay on it
  c′: { shadow: { of: c, from: O, on: wall } } # its shadow lit from O, as far as the sheet is drawn; both: true for the rays drawn backwards too
  rays: { rays: { of: c, from: O, on: wall, by: 12 } } # so many of the rays that make it
```

Solids and faces around a corner stand in space too:

```yaml
counts:
  net: { at: 0, from: 0, to: 100, as: open, by: 5 } # hundredths; also `round` and `fold`
  faces: { at: 3, from: 3, to: 5 } # two buttons, one face more or fewer
objects:
  S: { solid: { is: cube, at: O, size: 2, open: net } } # size: how far its corners are from O
  B: { solid: { is: cube, at: O, size: 2, round: air } } # blown up onto a sphere; not with `open`
  fan: { fan: { sides: 3, count: faces, at: V, size: 2, fold: shut } } # triangles around V
measure:
  - { counted: S, gives: 2 } # corners, edges, faces, and corners − edges + faces
  - { around: fan } # 3 × 60° = 180°; no claim
```

The solids are `tetrahedron`, `cube`, `octahedron`, `dodecahedron`, `icosahedron`, `bipyramid`, `pyramid`, `prism`, `cut-cube`, `ball` (pentagons and hexagons) and `frame` (with a hole, so it neither opens nor blows up). `split: true` cuts the faces into triangles.

To take a cube apart, use `apart: gap` on the solid and `gap: { at: 0, from: 0, to: 100, as: apart, by: 5 }` in `counts`. Choose only one of `open`, `round` and `apart`. To colour the pieces separately, define these objects after the solid `S`:

```yaml
V: { pieces: { of: S, are: corners } }
E: { pieces: { of: S, are: edges } }
F: { pieces: { of: S, are: faces } }
```

Use `show: [V, E, F]` and `parts: [[V], [E], [F]]`. The slider follows the pieces. Measure the whole with `counted: S` and the counts take the colours of the pieces.

Segments, lines, polygons, angles, `along`, `carry` and `intersection` work as in the plane; circles, turns and mirrors do not. A section or a step can say `facing: [height, side]`, or `from-eye: true` to be seen from the eye, where the scene becomes the flat drawing; a button goes in and out. Two measures serve here and in the plane:

```yaml
measure:
  - { aligned: [X, Y, Z] } # points in a row
  - { concurrent: [AB, CD, EF] } # lines through one point
```

A′ is the image of A: a name can hold ′ after a letter, and so in the text, `A′B′`. A side and its image share one colour of `parts`, with no ticks.

## Maps of the hyperbolic plane

A scene in `poincare-disk` is drawn on the Poincaré disk, and its points are written as places of that disk. `projection` draws it on another map:

```yaml
space: poincare-disk
projection: klein # lines are chords, angles are not the true ones
projection: half-plane # lines are half circles and vertical half lines, angles are true
projection: hyperboloid # a bowl the reader turns; facing: [48, -90] says from how high and from which side
grid: unit # circles about the centre at distances 1, 2 and 3, with lines through it, on any of them
```

The bowl is cut as far up as the figure needs. From higher than 45° all of it is seen; from lower, the near side hides something, which shows through dotted.

### Points at infinity

Every line of the hyperbolic plane ends at two points that are not in it, on the edge of the disk. They are drawn as open dots.

```yaml
objects:
  I: { ideal: [A, B] } # where the line from A through B ends, beyond B
  a: { line: [P, I] } # the line through P that meets AB only there: asymptotic
  s: { segment: [P, I] } # without end, so it has no length to measure or mark equal
  QPI: { angle: [Q, P, I] } # with Q the foot of P on AB, the angle of parallelism
  T: { polygon: [P, I, J] } # a triangle can have corners at infinity, where its angle is 0
  h: { horocycle: { center: I, through: P } } # a circle whose centre is at infinity
  e: { equidistant: { of: r, through: P } } # the points as far as P from the line r, on its side
```

A point can be bound to a horocycle or an equidistant (`on: e`), and they meet lines and circles like any curve, with a `pick`. An area of the hyperbolic plane is shown as the defect, what the angles of a triangle lack to 180°.

## One scene on several maps

A view is a scene again, on another map. The points are the same, and stay where the reader left them when the map changes. A section names it as it names a scene.

```yaml
scenes:
  disk: { space: poincare-disk, points: …, objects: … }
views:
  klein: { of: disk, projection: klein }
  map: { of: earth, projection: flat, facing: [40, 75] } # on the sphere too
sections:
  - scenes: [disk, klein]
```

In a section that shows only a scene and its views, a measure or a question need not say which: there is one figure.

## Several spaces in one section

A section can compare scenes with the same names in different spaces: `scenes` in place of `scene`. The reader shows one at a time, with a button for each, named in the language file by a `## scene <name>` block, whose text says what to look at. Each measure says which scene it is about.

```yaml
scenes: [plane, disk, sphere]
measure:
  - { scene: disk, sum: [BAC, ABC, ACB], less-than: 180 }
```

### Telling the parts apart

`parts` gives a colour to what the text speaks of, when it is not equal to anything: violet, gold and rose, in this order, for three groups at most. What goes together shares a group, whatever its kind: a side and the angle in front of it, the two pieces of a road, a triangle and its base. A line also gets a little wider, a construction line comes out of the background, and the text wears the same colour under a double line.

```yaml
parts: [[BC, BAC], [CA, ABC], [AB, ACB]] # each side with the angle in front of it
parts: [[], [AED], [DEB]] # an empty group: AED keeps the gold it had in the step before
```

- What is equal goes in `equal`, with its ticks, arcs or pattern: a part never has marks, and the same object cannot be in both.
- Colour what the text compares, not everything: what stays in ink is what the others are seen against. With two or three classes of `equal` already there, leave the rest in ink.
- A thing keeps its colour from step to step. In every lesson the sine is the first group, the cosine the second, the tangent the third; so are the vertical and the horizontal coordinate.
- Not where the colour would answer the question of the section.
- The measures under the figure take these colours by themselves: `BC = 1.80` that of BC, and each name of a formula its own.

## How long a text is

A section and a proof step have up to three texts. The body is the essential, a few sentences that stay beside the figure. `### explain` is the explanation, always open under it: what to look at, why this is done and not only why it may be, the mistake that is easy to make, how it ties to what comes before and after. `### more` holds what is really extra, a formula or a piece of history, behind a button. Where a question keeps the figure hidden, `### explain` and `### more` appear after its answer. Everywhere else they stand above the question, so they must not give the answer away.

The names of the figure in a text need no markup: the app finds them, gives them the colour their part has, and lights the part when they are touched. Three things help it, and the reader too:

- before three letters say what they are, "il triangolo ABC" or "l’angolo ABC", where both could be meant;
- name only what the step shows: a name that is not drawn stays plain text;
- the square on AB is called `onAB` in the scene, so that "il quadrato su AB" lights the square and not its side.

## Questions

A section can ask questions, answered before the explanation is shown. In `lesson.yaml`:

```yaml
questions:
  # Predict, then look: options, and the right one
  - { id: meeting-points, choose: [one, two, many], answer: two }
  # A number to work out on the figure in front of the reader: the given angles are shown
  # rounded to whole degrees (digits: 0), the answer is the third angle measured on the figure
  - { id: missing-angle, number: { given: [aA, aB], answer: aC }, reveal: figure }
  # Touch it in the figure. `is` (longest, shortest; widest, narrowest, right; largest, smallest) makes the answer
  # checkable, and judged on the figure as the reader moved it
  - { id: obtuse-one, touch: [AOB, CPD, EQF], answer: EQF, is: widest }
  # A construction the reader makes: the tools they have, what has to come out, one way to it
  - id: own-triangle
    build: [segment, circle] # or line, the whole line through two points; [line] is the straightedge alone
    goal: [[topA, topB], [lowA, lowB]] # one of these lists, all of it: objects of the scene, not shown
    way: [[circle, A, B], [circle, B, A], [segment, A, C], [segment, B, C]]
```

`reveal: figure` keeps the section's figure hidden until the question is answered, and the part that goes deeper (`### more`) with it. The main text stays in sight: it must not give the answer away. Choice and number questions can use `reveal: measures` to leave the figure available for exploration and show its measurements after the answer. A plain number such as `answer: 65` is exact by default. A measured answer is right within one unit of its last digit, so a reply worked out from the values shown, rounded as they are, counts as right; `tolerance` changes that. Until it is answered, the measures under the figure are not shown; nor are they for a question to touch that compares sizes.

A construction (`build`) starts from what the section shows, in one scene of the plane. The reader picks two points and draws; where the new line or circle meets the others, points appear, named with the first capital letters the scene does not use, from the top and then from the left. So the objects of the goal need names of their own (`top`, not `C`), while `way` uses the names the reader sees; for a circle the centre comes first. The names are given where the scene is written, and do not change when the given points move. The goal is judged there and with the given points in random places, so what is right only by the look of one figure is not right. The view leaves room for everything in the scene, shown or not. `pnpm lessons` follows `way`, and refuses it if it does not reach a goal; the reader can ask to see it. A section has one construction at most.

A point to be found can also be there, `quiet`: it is neither shown nor picked, and when it is found it keeps its own name if this is one capital letter (`F`, not `F′`); then it can be the goal itself, and `way` uses that name. `then` lists what appears once the construction has come out, to see that it is right.

In the language file each question has a block: one line per option, the question as its body, the explanation under `### answer`. `{name}` shows a measure of the question.

```markdown
## question meeting-points
one: Uno solo
two: Due, uno da ciascuna parte della base
many: Più di due

Le due circonferenze… in quanti punti si incontrano?

### answer
Si incontrano in due punti…
```

`pnpm lessons` checks all of it: the shape of every file, every name and reference between files, a text for every part, and every measurable claim on 1,000 random figures. It runs in CI, and the build fails on the same problems, each with its file, line and a message that says what to change.

## Licence

The lessons (text and figures) are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): see [LICENSE](LICENSE). The [MIT licence](../LICENSE) covers the code.

Short quotations from the sources (Heath's translation, 1908) stay short and are attributed; they are not covered by the licence above.
