# Roadmap

How we get from an empty repo to version 1.0. The reasons behind each milestone are in the [design document](design.md); this file breaks them into concrete steps.

## Workflow

Elements has a single maintainer, so there are no pull requests: work lands directly on `main`.

1. The agent makes the change in the working tree and tries it locally.
2. The agent hands over a commit message, what changes for the learner and what was tried.
3. The maintainer commits and pushes.
4. CI runs on every push to `main` and, when it passes, publishes the site to https://iareb.github.io/Elements/. A red CI is fixed before anything else.

Spikes (M0.5) lived on throwaway branches named `spike/<name>`, never merged and deleted on December 27, 2026; only their write-up in `docs/spikes/` landed on `main`.

Lessons have one more gate: a lesson is finished only when the checklist in [principles.md](principles.md) is ticked, its facts are in the register with their sources, and the maintainer has read it.

## Status

| Milestone | State | Version |
| --- | --- | --- |
| Prototype (single HTML file, outside the repo) | **Done** (Dec 13, 2026): validated by the maintainer, see the [design document](design.md#the-prototype) | |
| M0 — Skeleton | **Done** (Dec 13, 2026): `pnpm check` and `pnpm test` pass, CI green, the home page online at https://iareb.github.io/Elements/ | |
| M0.5 — Risk check | **Done** (Dec 14, 2026): four spikes, four yes, with conditions in their reports; one check left to the maintainer's own hands, dragging the sphere with a finger | |
| M1 — First reader | Steps 1.1–1.8 done (Dec 14, 2026), CI green, I.1 online; to close: the maintainer's reading of I.1 | |
| M2 — Sample path | Steps 2.1–2.7 built (Dec 15, 2026); tried on the maintainer's phone (Dec 15, 2026): what was tried works. To close: the reading of the four lessons | **0.1**, first testable version |
| M3 — Book I and levels 1–2 | Steps 3.1–3.12 built (Dec 16, 2026): fifteen lessons online, tagged `v0.2.0`. To close: the maintainer's trial on the phone and the reading of the lessons | **0.2** |
| M4 — Sphere | Steps 4.1–4.6 built (Dec 18, 2026): a globe that turns, in SVG, at 90 frames a second on the maintainer's phone; two maps, the coastlines; three lessons on the sphere; tagged. To close: the maintainer's trial with a finger and the reading of the lessons | **0.3** |
| M5 — Hyperbolic geometry | Steps 5.1–5.7 built (Dec 24, 2026): one plane on four maps, one of them a bowl to turn; points at infinity; four lessons. To close: the maintainer's trial on the phone, the reading of the lessons, the tag | **0.4** |
| M6 — Fifth postulate and curvature | Steps 6.1–6.9 built (Dec 24, 2026): five lessons, a row of triangles, a sphere that grows, a sheet that rolls. To close: the maintainer's trial on the phone, the reading of the lessons, the tag | **0.5** |
| M7 — The circle and waves | Steps 7.1–7.7 built (Dec 25, 2026): the list of topics on every page; axes, coordinates and waves in the engine; four lessons, coordinates, sine and cosine on a circle, waves, the sum of two angles. The maintainer has read the lessons; tagged `v0.6.0`. To close: the trial on the phone | **0.6** |
| M8 — Similar shapes and trigonometry | Steps 8.1–8.9 built (Dec 27, 2026): a step that unrolls, four lessons on similar shapes and three on trigonometry; tagged `v0.7.0`, tried on the maintainer's phone. To close: the reading of the lessons | **0.7** |
| M9 — Projective geometry | Steps 9.1–9.9 built (Dec 27, 2026): six lessons, from a painter's window to Pascal's six points, with figures in space that turn and constructions the reader makes; tried on the maintainer's phone. To close: the reading of the lessons, the tag | **0.8** |
| M10 — Transformations and solids | Done in 0.9: five lessons of geometry before the way to calculus; they wait to be read | **0.9** |
| M10.5 — Consolidation | [Planned](#m105--consolidation) (Dec 28, 2026). Review the 49 lessons, try them with learners and test changes before expanding the path | |
| M11 — Radians, polar coordinates and slopes | Four lessons, including a return to Cartesian coordinates before polar coordinates | **0.10** |
| M12 — Triangles and loci | Proposed. From building a triangle to finding its four centres | **0.11** |
| M13 — Quadrilaterals and circles | Proposed. Families of figures, chords, tangents and cyclic figures | **0.12** |
| M14 — Analytic geometry and conics | Proposed. From a distance condition to an equation and back | **0.13** |
| M15 — English, PWA, polish | Previously M12. Translate after the Italian geometry sequence has been reviewed | **1.0** |

The prototype already showed, in throwaway form, the lesson reader, the three layouts, "Consulta", I.1, I.32 and the plane-disk-sphere comparison. The milestones rebuild it with clean code, a lesson format, tests and checked content. No time estimates yet: they come after the M0.5 spikes.

## M0 — Skeleton

| Step | Content | How to try it |
| --- | --- | --- |
| 0.1 Scaffold **(done)** | Vite + React + TypeScript with pnpm; a home page with the name, a line about the project and the last step of I.1 computed by the engine | `pnpm dev` opens the page |
| 0.2 Tooling **(done)** | TypeScript, ESLint (the engine may not import React), Prettier, Vitest; a first engine module, `src/engine/plane.ts` (distance, angle, circle intersections), with tests on 1,000 random figures for I.1 and the angle sum of I.32 | `pnpm check` and `pnpm test` pass |
| 0.3 CI and Pages **(done)** | GitHub Actions on every push: checks, tests, build, then publishing to GitHub Pages | Green check next to the commit; the page online at https://iareb.github.io/Elements/, also from a phone |
| 0.4 Docs **(done)** | `AGENTS.md`, `CLAUDE.md`, README, design document, principles, this roadmap, setup guide | Read on GitHub |
| 0.5 Issue forms **(done)** | A form for a bug in the app and one for an error in a lesson | Opening a new issue on GitHub shows both |

## M0.5 — Risk check

Each spike answers one yes/no question. Results go to `docs/spikes/<name>.md` with numbers and screenshots; every "no" updates `design.md` before M1 starts.

| Spike | Question |
| --- | --- |
| `lesson-format` **(done)** | Can one data format describe both I.1 and I.32 as their lesson sheets do (several search entries, sections with levels, scenes in different spaces, full visual state per step, distinct kinds of reference, optional measurements)? Does a missing reference give an error a non-programmer understands? Starts from the [lesson sheets of I.1 and I.32](lesson-sheets.md). **Yes: both lessons written in `lesson.yaml` plus one Markdown file per language; every problem with its file, line and part of the lesson; checks at build time, not in the browser** ([report](spikes/lesson-format.md)) |
| `space-contract` **(done)** | Can one `Space` contract serve the plane, the Poincaré disk and the sphere (distance, geodesics, angles, circles, intersections, isometries, projection)? Does the disk stay precise near the boundary with points kept on the hyperboloid? Tests: hyperbolic area = π − angle sum, Girard's formula on the sphere. **Yes to the contract, with one implementation for the sphere and the hyperbolic plane; no to the hyperboloid alone: distances and angles go through the disk's formulas, and every error stays under 1e-10 in the drawn disk** ([report](spikes/space-contract.md)) |
| `sphere-r3f` **(done)** | Does a draggable geodesic triangle on a rotating sphere, with React Three Fiber, run smoothly on the maintainer's phone? How much does it weigh, loaded only by the lessons that use it? **Yes: 90 frames a second while turning and dragging, 247 kB compressed in a file of its own, first frame in 0.7 s (2.6 s on a slow connection). Tone mapping off, Lambert materials, no shade in the light theme, or the palette's colours and contrasts are lost** ([report](spikes/sphere-r3f.md)). M4 then chose SVG for the globe ([report](spikes/globe-svg.md)) |
| `palette` **(done)** | Does the Okabe–Ito palette, with ticks and arcs, keep equality classes distinct in light and dark themes and under simulated colour blindness? One palette file for SVG and 3D. **Yes for three classes (vermillion, blue, bluish green), in both themes and for the three dichromacies; four Okabe–Ito colours are too faint for lines on the light background, and in grey only the marks work** ([report](spikes/palette.md)) |

## M1 — First reader

The engine and the reader for the Euclidean plane, with the first real lesson. Everything the prototype's reader did, rebuilt on the lesson format.

| Step | Content |
| --- | --- |
| 1.1 Euclidean space **(done)** | The `Space` contract from the spike, implemented for the plane (`src/engine/space/`). The laws every space keeps are tested on random figures for the plane; the sphere and the hyperbolic plane join the same tests in M2 |
| 1.2 Constructions **(done)** | The evaluator: free points, dependent objects, choice between intersections, degenerate configurations. In `src/engine/lesson/`: the scene schema, the evaluator, generic in the space, and the checks on names. Intersections take circles and lines; three points are on one line when their triangle is flat compared with its longest side, wherever it is and however big |
| 1.3 Steps and claims **(done)** | The loader of the whole content (`src/engine/lesson/load.ts`), the state of each step and the measurable claims, generic in the space, checked on 1,000 random figures by `pnpm lessons` (in CI) and in the tests. The register of checks moves into the repo (`content/register.yaml`), and the lessons are licensed CC BY 4.0 |
| 1.4 SVG renderer **(done)** | Figures from a step's state, drawn in screen pixels (`src/render/`), with colours, ticks and arcs from the palette, which comes to `main`; the view fits what the section shows, with zoom, pan and a grid over the whole view |
| 1.5 Lesson reader **(done)** | Sections and steps, forward, back and jump (buttons, step bar, arrow keys, swipe), the proof behind a button, the three layouts (side by side by default, saved), citations that open in a box, "Misure della figura" and "Fonti e verifiche" in every section |
| 1.6 Dragging and keyboard **(done)** | Points dragged by mouse and touch, Tab and arrows from the keyboard (Shift for small steps), focus kept while redrawing; a move that would make the figure degenerate is refused, with a message |
| 1.7 Addresses and "Consulta" **(done)** | A stable address for every lesson, section and step, in the hash (`#/i1/proof/circle-a`), so Back retraces the navigation; search by term, synonym or proposition, with the essential text in the result and the section opened with it marked |
| 1.8 Lesson I.1 **(done)** | The first lesson in the format, every page read again in Heath, through the checklist ([record](../content/lessons/i1/CHECKLIST.md)). Waiting for the maintainer's reading |

## M2 — Sample path

The sum of the angles of a triangle across the four levels: the first testable version. Planned in detail on December 14, 2026.

**The sphere in M2 is a hemisphere drawn in SVG** (decided by the maintainer on December 14, 2026), as in the prototype: one renderer for plane, disk and sphere, with the dragging, keyboard and accessibility M1 already has, and nothing more to download. A globe that turns comes with M4.

| Step | Content |
| --- | --- |
| 2.1 Disk and sphere in the engine **(done)** | `curved.ts` from the `space-contract` spike comes to `main`: the sphere and the hyperbolic plane with one set of formulas, distances and angles through the disk's. The laws every space keeps run on all three; scenes are computed in every space, and `pnpm lessons` checks measured claims in the disk and on the sphere too (figures where a construction cannot be carried out, such as I.1 on the sphere beyond 120°, are skipped and counted). Three points on one great circle all around the sphere count as flat. The reader still draws the plane only, until step 2.2 |
| 2.2 Figures in the disk and on the sphere **(done)** | The renderer draws any space by following its geodesics and circles, point by point, to a quarter of a pixel (`src/render/chart.ts`, `draw.ts`): the disk with its edge, where angle marks leave each vertex along the true sides and show the true angle; the sphere as a fixed hemisphere seen from the front, with faint meridians and parallels every 30°, where what goes behind is hidden and cut at the outline and a triangle partly out of sight is not filled. Dragging and keyboard work in every space; a point stops short of the edge of a model (0.995 of its radius). A flat triangle suspends its measures, with the message, in all three. Checked in the browser with I.1's scenes moved, in a scratch copy, to the sphere and the disk; no lesson on `main` uses them yet |
| 2.3 Prediction and transfer questions **(done)** | Sections ask questions (`questions` in `lesson.yaml`, `## question <id>` in the text, [content/README.md](../content/README.md#questions)): "predict, then look", with options and an explanation shown after the answer, and a number to work out, possibly measured on the figure in front of the reader ("find the missing angle"), with the given values shown as `{name}` in the text. `reveal: figure` keeps the figure hidden until the answer. Answers last while the lesson is open; keeping them is step 2.6. The first question is in I.1's `try-it` (V-11, F-05) |
| 2.4 Foundations **(done)** | Lesson 0 (`space`: what a space is, the Euclidean plane, taxicab as further reading) and the lesson on definitions, common notions and the five postulates (`foundations`, which ends on the sphere and in the hyperbolic plane), with their "Consulta" entries and their checklists. The citations of I.1 now open the postulate, definition or common notion in the lesson that explains it. The format gained whole lines, the corner between two points, sums and bounds in the measures, and the order of the lessons ([content/README.md](../content/README.md#figures)); the Euclidean plane writes the coordinates and their differences on the figure; labels keep off the lines, and the figure clear of the view's buttons. Still to come: the maintainer's reading of the two lessons. Definitions, postulates and common notions have their source in Heath; the metric space and the taxicab distance in Petrunin, *Euclidean plane and its relatives*, pp. 10–11, found and checked on December 15, 2026 ([sources](design.md#sources-and-fact-checking)) |
| 2.5 Citations and lesson I.32 **(done)** | I.13, I.23, I.27, I.28, I.29 and I.31 as short citations; the box of a citation says what it uses in turn, I.29 the fifth postulate, I.31 I.23 and I.27. Lesson I.32 from the `lesson-format` spike, rewritten through the checklist: paper at level 1, the missing angle at level 2, Heath's proof at level 3, with the Pythagorean one beside it, the comparison of plane, disk and sphere at level 4, one space at a time with a button for each. Angles can carry letters (α, β, γ), and the measures show sums; the letters went into the foundations lesson too. Still to come: the maintainer's reading |
| 2.6 Progress and the whole map **(done)** | Sections seen, bookmarks (on sections and steps), answers and the last place, on the device (`src/progress.ts`); saved to a file, read back from one adding to what is there, deleted after a question. A home page with I.32 by level, then every lesson by theme, 23 of them to come, each with a card that says what it will be about, how it will be made and where to start meanwhile (`content/catalogue.yaml`, [content/README.md](../content/README.md#the-catalogue)); their facts are in the register. "Consulta" opens on the whole list, with the 23 definitions of Book I, and typing filters it. Going back finds a page where it was left |
| 2.7 Version 0.1 **(built)** | The whole path, 55 addresses of sections and steps, opened at 375 × 812 and the lessons at 1366 × 768; the four checklists recorded; version 0.1.0 in `package.json`, shown on the home page. Tried on the maintainer's phone, where what was tried works; then the app took its look, after Byrne's Euclid ([design](design.md#the-look)). Left to the maintainer: the reading of the lessons, the tag `v0.1.0` |

**Version 0.1** is published here. Trial 0 with learners can resume from this version.

## M3 — Book I and levels 1–2 (0.2)

Eleven lessons: three at level 1 and eight with their proofs. Planned in detail on December 15, 2026.

**Each level 1 lesson prepares a theorem** (decided by the maintainer on December 15, 2026): figures lead to I.4, symmetries to I.5, measures and areas to Pythagoras. It is the bridge between looking and proving that the [principles](principles.md#from-gaps-to-requirements) ask for, and it spares whoever starts from zero waiting for the end of the milestone.

**What rests on what,** read in Heath on December 15, 2026. An arrow means "is used by".

```text
I.4 → I.5 ─────────────────────────┐
I.13 → I.15 ─┐                     ├→ III.31
I.4 ─────────┴→ I.16 → I.27 → I.28 │
Post. 5, I.13, I.15 → I.29 → I.32 ─┘
I.4, I.14, I.31, I.41, I.46 → I.47 → I.48 ← I.8, I.11
```

Short citations to add, with no lesson of their own: I.3, I.8, I.10, I.11, I.14, I.41, I.46.

| Step | Content |
| --- | --- |
| 3.1 Figures that move **(done)** | New objects: a point turned around another (by degrees, or by an angle of the figure), a point mirrored in a line, a movable point bound to a segment, a line or a circle; the small square that marks a right angle, checked on the random figures. A state can say what comes into place by moving, and from where (`arrive`, `src/engine/lesson/motion.ts`): the figure keeps its shape all the way, in the three spaces, or is folded over; with reduced motion it is in place at once. In I.32 the angles now travel to C, and to A in the Pythagorean proof, as the corners of paper do. The trial on the phone is left to the maintainer, on the site |
| 3.2 Figures, sides and angles (level 1) **(done)** | `figures`: triangles, quadrilaterals and circles from a kitchen, the names of their parts, and a triangle that moves and stays the same, which I.4 will need. A new kind of question, "touch it in the figure", by finger, mouse or keyboard; on a phone it counts only once the question has been on screen. Level 1 now comes first in the list of lessons. Nine of Euclid's definitions open here from "Consulta". Still to come: the maintainer's reading |
| 3.3 I.4 — Two sides and the angle between **(done)** | `i4`: a broken tile to replace, with the fewest measures. One triangle is laid on the other, turned over when it has to be. The second triangle is built from two sides and an angle of the first, whose lengths the engine now copies, so the random figures check the statement and not a copy. Why the angle must be the one between (V-22). Critical note: superposition, which Euclid uses with reluctance (F-14), and Hilbert's axiom (F-60). Level 4: it holds in the disk and on the sphere (F-64, V-23), and fails with the taxicab distance (V-04). Still to come: the maintainer's reading |
| 3.4 Symmetries (level 1) **(done)** | `symmetries`: folding and turning paper, predicting, then checking on the figure with the mirror. A fold that goes round a square, the diagonal of a rectangle that looks like an axis and is not, half a turn for the parallelogram. It ends with an isosceles triangle folded on itself, which I.5 will need. With it, three requests of the maintainer: a larger name as the way home, one way in for each level on the home page, and definitions sorted by topic. Still to come: the maintainer's reading |
| 3.5 I.5 — The angles at the base **(done)** | `i5`: a roof with two equal beams. First the proof Proclus reports from Pappus, with no construction (F-15), which is the fold of 3.4; then Euclid's, in six steps, which also gives the angles under the base. The short one comes first, against the first plan, because it follows from turning the cardboard over. Level 4: it holds in the disk and on the sphere (V-27); with the taxicab distance a triangle has three equal sides and different angles (V-26). Still to come: the maintainer's reading |
| 3.6 I.15 and I.16 — Angles that cross, angles outside **(done)** | `i15`, scissors, with half a turn to see it and Euclid's proof by sums; it holds in every space (V-28). `i16`, the exterior angle, met walking round a flower bed, with its exception on the sphere (F-10, V-18): the same construction run again there finds the step that breaks, F falling on the line BC (V-29). It holds in the hyperbolic plane (V-30), and the lesson says why the weaker result matters beside I.32. A claim can now say that something is greater. Still to come: the maintainer's reading |
| 3.7 I.27–I.29 — Parallels **(done)** | `i27`: rails and a sleeper. The names of the angles, then the three proofs. One figure, two lines that meet in G, serves I.27 and I.29: read from the meeting to the angles, and from the angles to the meeting, where Postulate 5 comes in for the first time. Level 4: in the hyperbolic plane the first statement holds and its converse does not (V-31). I.32 and the foundations open this lesson from their citations. Still to come: the maintainer's reading |
| 3.8 Areas, and measuring (levels 1–2) **(done)** | The engine measures the area of a polygon in the three spaces and marks equal ones: a class of areas has a colour and a pattern, oblique lines, dots or waves, which stay apart in grey ([palette spike](spikes/palette.md#areas)). A scene can ask for unit squares behind it, or for none. `measuring`: a strip of paper, then units, then squares; a fence of one length around different fields; then, at level 2, a parallelogram cut into a rectangle, the triangle as its half, and the triangle whose tip slides along a parallel, which I.47 will need. Still to come: the maintainer's reading |
| 3.9 I.47 and I.48 — Pythagoras and back **(done)** | `i47`: four paper triangles that slide inside a frame and leave free first c², then a² and b²; then Euclid's proof in eight steps, where two triangles carry each small square into its part of the large one. Level 4: on the sphere the triangle with three right angles breaks the rule (V-36). `i48`: the string with twelve parts, two sides that open and close, then the proof from I.47. The history rests on a modern source beside Heath: the Babylonians used the rule long before Pythagoras, and nothing shows that he proved it (F-79, F-80). The cord of the Egyptians is told as a supposition (F-84). New citations: I.8, I.11, I.14, I.37, I.41, I.46. A polygon can now carry a label, and the measures call it by that. Still to come: the maintainer's reading |
| 3.10 III.31 — The angle in a semicircle **(done)** | `iii31`: the corner of a sheet that finds the centre of a round table. A point runs along the circle and its angle never changes; two isosceles triangles say why, in degrees first and then with Euclid's proof. Inside the circle the angle is obtuse, outside acute (V-38), so the right angle is there only. Level 4: on the sphere and in the disk the first three steps still hold and the fourth, I.32, does not (V-39). Thales is told as tradition, with Heath's doubt (F-17); Aristotle already knew the theorem (F-86). Still to come: the maintainer's reading |
| 3.11 What comes before, what comes after **(done)** | Every lesson says what it rests on, at its start, and where it is used, at its end. The home page draws the same ties as a map, each lesson under those it needs, with no line crossing another. All is computed from the citations of the steps (`src/engine/lesson/graph.ts`), through results with no lesson of their own, and a ring of lessons is refused. "Parti da zero" opens the first lesson. The map covers Book I and III.31, 13 lessons of 15: symmetries and the lesson on space are cited by no proof |
| 3.12 Version 0.2 **(built)** | The whole path, 210 addresses of sections and steps, opened by a script in the three layouts at 1366 × 768 and at 375 × 812: no errors, and the essential text fits one screen after three texts of the first lessons were shortened. The fifteen checklists recorded; README and version 0.2.0. Left to the maintainer: the trial on the phone, the reading of the lessons, then the tag `v0.2.0` |

**For every lesson:** its facts checked and in the register before the text; situation, action, statement, proof, return to reality; its numerical claims on 1,000 random figures; notation on the figure where it ties text and drawing; its card removed from the catalogue; the checklist; then the maintainer's reading. Every step lands on `main` on its own.

**Not in M3:** the lesson on Hilbert's axioms, which goes with the fifth postulate in M6; questions such as "order the steps" or "find the mistake", to assess after the first lessons; Trial 0, still postponed (maintainer, December 15, 2026).

**To check before writing:** the facts on symmetry (Petrunin, chapter 5, p. 39, has the reflection across a line); modern sources for the history of Pythagoras' theorem (found in 3.9); what the patterns of areas look like to colour-blind eyes and in grey, as the palette spike did for lines (done in 3.8).

## M4 — Sphere (0.3)

Three lessons, on a globe that turns. Planned in detail on December 16, 2026.

**The globe is drawn in SVG** (decided by the maintainer on December 16, 2026), by the renderer of every other figure, and not with three.js as first planned. A trial showed that it turns, hides and cuts what goes behind, for about 1 kB more instead of 247 ([report](spikes/globe-svg.md)). It also keeps ticks, patterns, keyboard and touch answers as they are. The phone is measured in step 4.1, before any lesson is written on it.

**From the ball in the hand to the formula.** Each lesson starts at level 1 or 2, with a ball, a string, an orange, and only then reaches the theorem. The three follow one another: lines first, then triangles, then what is left of Euclid.

| Step | Content |
| --- | --- |
| 4.1 The globe that turns **(done)** | A drag on the globe turns it, with the place under the finger following; a drag on a point moves the point. Arrow keys turn it once it has the focus, and "Adatta" brings it back. What is behind shows through, faint and dotted, so it never looks like a dashed auxiliary line; a polygon partly behind is filled up to the outline. A scene says what it faces at the start (`facing`), and a section or a step can turn the globe to an object (`face`), by the shortest way, at once for who prefers less motion. Everything drawn on the sphere until now takes it: foundations, I.4, I.5, I.15, I.16, I.32, I.47, III.31, four of them with a better point of view. On the computer, in the built site, a movement of the finger costs about 6 ms with the real coastlines and 5 without, the page's layout included; drawing the globe's lines alone takes 1.4 ms. **On the maintainer's phone** (December 18, 2026), with the method of the sphere-r3f spike: 90 frames a second while turning, with the coastlines and without; of about 1,300 frames each, the slow ones came almost all in the first swipe, the longest 25 ms ([report](spikes/globe-svg.md#on-the-phone)) |
| 4.2 Routes and coastlines **(done)** | The opposite point (`antipode`), a segment the long way round or straight on a flat map (`way`), lengths in degrees on the sphere and in kilometres on the Earth. Coastlines from Natural Earth (public domain), 5,120 points, made by `scripts/make-coast.ts` and downloaded in a file of their own (about 19 kB compressed) only by figures of the Earth (`earth: true`). Two maps for a scene of the sphere: flat, with meridians and parallels evenly spaced, and central, where every great circle is a straight line (`projection`). Parallels need nothing new: a circle round the pole ([content/README.md](../content/README.md#the-sphere)) |
| 4.3 Lesson: the shortest way on a sphere **(done)** | `great-circles`, ten sections: a string pulled tight from Rome to Tokyo goes up to 61° north; on the flat map the straight way is the longer one, 11,040 km against 9,850 (V-40, V-41). The great circle as the plane through the centre, told with its sources and not proved, since no source at hand proves it (F-90). Two points on one parallel, degrees as distance (111 km each), opposite points with endless shortest ways, great circles that always meet, an Earth a little flattened (NASA, F-88). It ends on the central map, where the shortest way is drawn with a ruler (Petrunin, F-91). Still to come: the maintainer's reading |
| 4.4 Lesson: triangles on the sphere **(done)** | `spherical-triangles`, nine sections: the slices of an orange, whose area goes with their angle (the engine's new `lune`, a polygon with twice its angle as area); Girard's formula in degrees, as a share of the sphere, (α + β + γ − 180°)/720, then proved in four steps after Petrunin, three slices making half the sphere and twice the triangle, with I.15 for the opposite slices. On the Earth a triangle of 1 km exceeds 180° by about 0.0022″ (V-43); two triangles with the same angles have the same area, so there are no scale models (V-44). History: Menelaus, and Girard in 1629, with Harriot before him (F-92, F-93). It ends on an eighth of the Earth. On the sphere areas are shown as a share of it, on the Earth in km². Still to come: the maintainer's reading |
| 4.5 Lesson: Euclid on the sphere **(done)** | `euclid-on-the-sphere`, nine sections: two meridians cut the equator at right angles and meet at both poles; the five postulates read on the globe (V-49); I.1 built only up to 120°, where Euclid's unstated assumption that the circles meet fails (F-05, V-47); I.4, I.5 and I.15 stay, since figures move without changing; I.27 falls with I.16 (V-48, F-10); I.32, I.47 and III.31 change. History: Menelaus. It ends with two ships that leave the equator due north and meet at the pole. I.26 is left out: no lesson of the path treats it. Still to come: the maintainer's reading |
| 4.6 Version 0.3 **(built)** | Texts can link to other places of the app, and a link that leads nowhere is refused. Eight sphere sections of the earlier lessons open the three new ones. The home map takes in the triangles on the sphere, which rest on I.15; the other two lessons cite no proposition and stay out, like symmetries. The map now looks for its order from several starts, since one start left two lines crossing. The whole path opened in the three layouts at 1366 × 768 and 375 × 812; the checklists; README and version 0.3.0. Left to the maintainer: the trial with a finger, the reading of the lessons, the tag `v0.3.0` |

**For every lesson** the same rule as in M3: facts in the register before the text, numerical claims on 1,000 random figures, the card removed from the catalogue, the checklist, the maintainer's reading.

**Not in M4:** loading each lesson only when it is opened. The lessons are 55 of the 174 kB the app downloads, and "Consulta", the map and the citations need part of every one, so little would be spared now. To assess again with the offline version in M15, or before if the app passes 250 kB. Also left out: map projections as a subject of their own, the trigonometry of the sphere beyond I.47, parallel transport (after 1.0).

**To check before writing**

- *The shortest way:* a proof to cite beside Petrunin, who takes the arc as the distance (chapter 16, pp. 131–132): Todhunter, *Spherical Trigonometry*, if a copy can be had. Until then 4.3 states it with its sources and proves nothing (F-90).
- *Flat maps and flights:* straight lines on Mercator's map, and how far real flights follow the great circle. No source read: 4.3 says neither, and uses a flat map whose properties are a calculation (V-41).
- *The Earth is not quite a sphere:* its two radii, from NASA's Earth fact sheet (found, F-88).
- *History:* Menelaus, in MacTutor and in the Dictionary of Scientific Biography (found: the first known definition of the spherical triangle, the analogues of Book I, the sum over two right angles, F-92); Girard, in the same two, both placing the area of spherical triangles in his book of 1629, with Harriot who knew the formula before and did not publish it (F-93).
- *Triangles with the same angles are equal:* no source read for the congruence. 4.4 says only what follows from Girard's formula: the same angles give the same area, so there are no enlargements (V-44).
- *The coordinates of the cities* on the routes (found in GeoNames, F-89).

## M5 — Hyperbolic geometry (0.4)

Four lessons, and four maps of one plane. Planned in detail on December 18, 2026.

**Four models** (decided by the maintainer on December 18, 2026): the Poincaré disk, already drawn since M2, the Klein disk, the half-plane and the hyperboloid. The source for the last two, and for the maps between the models, is J. W. Cannon, W. J. Floyd, R. Kenyon and W. R. Parry, *Hyperbolic Geometry* (Flavors of Geometry, MSRI Publications 31, 1997), read on December 18, 2026; the Klein model is also in Petrunin, chapter 17.

**The hyperboloid in SVG** (decided by the maintainer on December 18, 2026), a bowl to turn as the globe turns, with no download of its own. Whether it reads well is the first thing to try: unlike the sphere, it has no clean outline.

**A fourth lesson** (decided by the maintainer on December 18, 2026): Euclid in the hyperbolic plane, as M4 did for the sphere. Every proposition of Book I up to I.28 holds there, since none uses the fifth postulate (F-09), and I.29, I.32, I.47 and III.31 change.

| Step | Content |
| --- | --- |
| 5.0 One path, in stages **(done)** | Asked by the maintainer before M5 began: the home page showed the lessons twice, as a map and as a list by theme, and the map confused who came for the first time. Now one numbered way in stages; Book I is split in three, triangles, parallels, Pythagoras and the circle. Each lesson says after which numbers it comes, the next one to read is marked, and the map stays folded under the path. The catalogue must follow what rests on what. Also asked for the first lesson: a section on degrees, 360 to the turn after the NIST's definition (F-95), with Hipparchus' circle for history (F-96); and names above figures shown side by side, which wait for the answer of the question that asks for them |
| 5.1 Four maps of one plane **(done)** | A scene of the hyperbolic plane can be drawn in the Klein disk, where lines are straight and angles are not the true ones; in the half-plane, where lines are half circles and vertical half lines; on the hyperboloid, a bowl that turns with the finger and the arrows, cut as high as its figure needs, with what is behind faint. The ways from one to another are in Cannon and others, § 7. Dragging, marks and letters work in all four. A scene has `views`, itself on other maps with the same points: moved on one, moved on all ([content/README.md](../content/README.md#one-scene-on-several-maps)); the lesson on great circles uses them for its two maps. Checked in the browser with a trial lesson, in a throwaway copy: no lesson on `main` shows the new maps until 5.3. On the computer a turn of the bowl costs about 7 ms in the development build. On a low screen globes, disks and bowl now fill the height, with the buttons in a column beside them, as the maintainer asked after seeing them on the phone: 39 figures checked at 375, 433 and 1366 pixels, no name covered or cut. **On the maintainer's phone** (December 19, 2026), with the method of step 4.1 and the trial lesson, before the bowl was enlarged: 90 frames a second while the bowl turns; of 1,274 frames, 4 slow ones, the longest 22 ms ([report](spikes/globe-svg.md#the-bowl)) |
| 5.2 Points at infinity **(done)** | What the next lessons need: the end of a line at infinity (`ideal`), and through it a line through a point that meets another only there (asymptotic), the angle of parallelism, triangles with corners at infinity; horocycles and the curves at a given distance from a line (`equidistant`); areas read as the defect, in degrees ([content/README.md](../content/README.md#points-at-infinity)). A line that turns about a point and stops meeting another needed nothing new. Points at infinity are kept exact, as directions; on 1,000 random figures the angle of parallelism matches Petrunin's formula, Proposition 13.3. Tried in the browser on the four maps with the trial lesson, also at the size of the maintainer's phone; no lesson on `main` uses them until 5.3 |
| 5.3 Lesson: the hyperbolic plane **(done)** | `hyperbolic-plane`, nine sections: the world Poincaré imagined, which shrinks toward its edge; the shortest way, bent toward the centre; the axiom of two parallels; Saccheri, Lobachevsky (1829), Bolyai, with Gauss who kept it to his letters; one triangle on the four maps, whose measures never change; why no map keeps both lines straight and angles true; the name; the clocks of relativity, whose equal times make the hyperboloid. **The name is not what this plan said:** it is Klein's (1871), older than relativity, and comes from the two points at infinity of a line, as a hyperbola has (F-98). The year of Bolyai's appendix is left out, since the sources do not agree. Two definitions in "Consulta"; register numbers can now have three digits. Checked in the browser at 375, 433 and 1366 pixels, with 112 drags to the limits |
| 5.4 Lesson: hyperbolic triangles **(done)** | `hyperbolic-triangles`, nine sections: seven paper triangles round a point, which ruffle the sheet and lie flat in the disk; the angle sum, under 180° and less as the triangle grows; what is missing is the area (F-40), with a proof in four steps that the defect adds up as an area does; the largest triangle, with corners at infinity; no scale models, since three angles fix a triangle; circles whose length grows exponentially (F-104), with almost all the area near the edge; the paper again, where the points at each step are 7, 21, 56, 147 (V-61). Lambert and Gauss in the history. Checked in the browser at 375, 433 and 1366 pixels, with 120 drags to the limits |
| 5.5 Lesson: two kinds of parallels **(done)** | `hyperbolic-parallels`, seven sections: a line that turns about P like a torch along a wall, and misses the other for a whole stretch of its turn; the two asymptotic parallels at the borders (F-53) and the ultraparallels; the angle of parallelism, which shrinks with the distance (F-105); the points at a fixed distance from a line, which form a curve (F-106); the attempts of Proclus and Clavius (F-107), the first told after Heath, since Cannon and others give Proclus an assumption that is not in his text; the rails of a railway |
| 5.6 Lesson: Euclid in the hyperbolic plane **(done)** | `euclid-in-the-hyperbolic-plane`, nine sections: four postulates hold (V-15); I.1 can always be built, and I.1 to I.28 all hold (V-65); I.29 is the first to change, then I.32, I.47 and III.31; the attempt of Wallis with similar triangles (F-108); the rope of 3, 4 and 5 parts, whose angle is about 43° when a part is 1 long, and nearly right when it is small (V-66) |
| 5.7 Version 0.4 **(built)** | Seven earlier lessons open the new ones where they speak of other spaces. The home map takes in the hyperbolic triangles, which cite I.13; the other three cite no proposition in a proof and stay out. A row of the map now has four lessons, and its cards covered one another: each now has the width its row allows, and a test keeps them apart. All 266 pages opened in the three layouts, at 1366 × 768 and 375 × 812; the checklists; README and version 0.4.0. Left to the maintainer: the trial on the phone, the reading of the four lessons, the tag `v0.4.0` |
| 5.8 Fuller texts **(done)** | An explanation always open under the essential text (`### explain`, [content/README.md](../content/README.md#how-long-a-text-is)), written for the lessons of 5.5 and 5.6. `hyperbolic-parallels` gains two sections: how far two parallels go from each other, and a proof in five steps that three points at one distance from a line are never on a line (V-68). It cites I.4, so it joins the home map. Then `i47`, `i1`, `i4`, `i5`, `i15`, `i16`, `i27`, `i32`, `i48` and `iii31`, in every section and step: all the lessons with a proof of Euclid. Then the five that open first, `figures`, `symmetries`, `measuring`, `space` and `foundations`. Last, the three on the sphere and the first two on the hyperbolic plane: every lesson has them now |
| 5.9 Names tied to the figure **(done)** | A name in the text wears the colour of its part and points at it when touched ([docs/design.md](design.md#colour-as-meaning)). Tried on `i47`, then on in every lesson. A test checks, lesson by lesson, that what a text can point at is in its figure |

**For every lesson** the same rule as in M3 and M4: facts in the register before the text, numerical claims on 1,000 random figures, the card removed from the catalogue, the checklist, the maintainer's reading.

**Not in M5:** the hemisphere model, the fifth of Cannon's; tilings, after 1.0 (F-57 is already in the register); hyperbolic space in three dimensions; curvature and the consistency of the models, which are M6.

**To check before writing**

- *The history:* Cannon and others, section 2, beside Petrunin (F-56) and Heath (F-13): the dates of Lobachevsky and Bolyai, Gauss's letters, Beltrami in 1868, Poincaré's account of his discovery. Dossena's slides for the Italian names.
- *The models:* Cannon, section 7, and Petrunin, chapters 12 and 17: what each keeps (angles in the Poincaré disk and the half-plane, lines in the Klein disk), and how one passes to another.
- *Triangles and circles:* Cannon, section 13, facts 3 and 5; Petrunin, chapter 13.
- *The angle of parallelism and horocycles:* Petrunin, sections 13A and 13C.
- *Relativity:* Cannon, section 3, for the hyperboloid of space and time; nothing more than what it says.
- *Everyday examples* in the design (lettuce, coral): no source read; without one, no lesson says them.

## M6 — Fifth postulate and curvature (0.5)

Five lessons that say why the attempts to prove the fifth postulate failed, and what holds the three spaces together. Planned in detail on December 24, 2026.

**Not the history again.** Four lessons already tell of Proclus, Clavius, Wallis and Saccheri. M6 gives the reason behind them all: each used, without noticing, a sentence worth as much as the postulate.

**A fifth lesson, on what stands without the postulate** (decided by the maintainer on December 24, 2026). The angle sum never exceeds 180°: a long proof made to be seen, with a row of equal triangles, and it breaks on the sphere at one step that can be shown.

**Hilbert last** (decided by the maintainer on December 24, 2026). His lesson is of level 4: in the stage of the foundations a beginner would meet it far too early. It closes the stage of M6 instead.

**No 3D** (decided by the maintainer on December 24, 2026). The three spaces and a rolled sheet are enough, all in SVG. Surfaces whose curvature changes from point to point, an egg or a saddle, go with Gauss–Bonnet after 1.0.

```text
I.32 → fifth-postulate → at-most-180 → consistency → curvature → hilbert
```

This is the order of reading; what each proof rests on comes from its citations.

| Step | Content |
| --- | --- |
| 6.1 The stage **(done)** | The card of Hilbert closes the stage of M6, and a card for the new lesson, `at-most-180`, comes second, with its drawing |
| 6.2 Lesson: the fifth in disguise **(done)** | `fifth-postulate`, eight sections, levels 2–4. Three right angles, and the fourth in the three spaces (V-78); what "equivalent" means (F-39, F-110); the circle through three points, which the disk may not have, while the sphere always does (V-79); a point inside an angle that no segment between the sides reaches (V-80), and the attempt of Legendre that needed it (F-111); a proof in five steps after Legendre: if every triangle makes 180°, the parallel is one (F-113); a courtyard, and the same figure with sides of 1,000 km (V-82). That two parallels stay at one distance is only linked: `hyperbolic-parallels` has it |
| 6.3 A row of triangles **(done)** | In the engine, equal triangles side by side along a line, as many as the reader chooses, in the three spaces; the road of the bases and the one from tip to tip, each with its length, also beyond a whole turn of the sphere |
| 6.4 Lesson: never more than 180° **(done)** | `at-most-180`, eight sections, levels 2–4. Legendre's first proof in five steps (F-112), opened on the sphere, where the supposition is true and can be seen: the tips are closer than the bases (V-83), and from the fourth triangle the road over the tips is shorter than the straight one (V-84). The step that fails there is the one that takes a line to be endless. In the disk the tips are farther apart, and in the plane as far. Six triangles with a base of 60° close round a ball (V-85) |
| 6.5 Lesson: why it can be trusted **(done)** | `consistency`, nine sections, levels 2–4. A game with numbers that is noughts and crosses in another language (V-86); one drawing, first in the words of Euclid and then in those of the hyperbolic plane; the first postulate translated and proved with ruler and compass in four steps (V-87); the other postulates, the fifth that becomes false; a contradiction there would be one here (F-54). It proves that one stands if the other does, and not that either stands: for that Hilbert goes back to arithmetic (F-61) |
| 6.6 A sphere that grows, a sheet that rolls **(done)** | In the engine, a sphere with a radius the reader changes with a slider, while lengths written as numbers keep their size; a sheet of the plane that rolls into a tube, in SVG, on which no length changes; a measure that shows area, angle sum less 180°, and one over the other |
| 6.7 Lesson: curvature **(done)** | `curvature`, nine sections, levels 2–4. The rolled sheet looks curved, yet its triangle still makes 180° (F-118, V-89). One number for the three spaces: angle sum less 180°, over area (F-117). On a sphere of radius r it is 1/r², seen on a triangle of side 1 while the sphere grows (V-88). It ends with the shape of the universe: a triangle in the sky whose angle tells the space (V-90), and what Planck measured (F-121) |
| 6.8 Lesson: Hilbert's axioms **(done)** | `hilbert`, ten sections, levels 2–4. What Euclid read off the figure: "between", which fails on the equator, and a line that enters a triangle and must leave it (F-122, V-91). Five groups of axioms beside the five postulates: what stays, what is added, what becomes a theorem (F-58, F-123, F-124). I.1 again without circles, in four steps (V-92), and why the compass still cannot be done without (F-125); Archimedes and Dehn (F-126, F-127) |
| 6.9 Version 0.5 **(built)** | Ten earlier lessons, and `at-most-180`, open the new ones where they speak of the same things. All 350 pages opened in the three layouts, at 1366 × 768 and 375 × 812; the checklists; README and version 0.5.0. Left to the maintainer: the trial on the phone, the reading of the five lessons, the tag `v0.5.0` |

**For every lesson** the same rule as in M3–M5: facts in the register before the text, numerical claims on 1,000 random figures, the card removed from the catalogue, the checklist, the maintainer's reading; an explanation always open (`### explain`) from the start.

**Not in M6:** the defect and why it behaves as an area, already in `hyperbolic-triangles`; surfaces of changing curvature, Gauss–Bonnet, parallel transport and tilings, after 1.0; GPS, unless a source is read.

**Sources**

- *The fifth in disguise:* Heath, note on Postulate 5: the alternatives, p. 220, and Legendre's theorems, pp. 216–219; Petrunin, Theorem 11.16, p. 88, which states the equivalences and does not prove them. The lesson says which ones it proves.
- *Never more than 180°:* the proof is in both Heath (pp. 216–217) and Petrunin (Theorem 11.10, pp. 86–87). Heath also notes that it takes a line to be endless, as I.16 does.
- *Consistency:* Petrunin, Theorem 11.17, p. 89, and chapter 12.
- *Curvature:* Petrunin, pp. 90 and 177. For the rolled sheet, the notes of Oregon State University on [surfaces](https://sites.science.oregonstate.edu/physics/coursewikis/GDF/book/gdf/surfaces3d.html). For the universe, two pages of NASA on WMAP: [the triangle](https://imagine.gsfc.nasa.gov/observatories/satellite/wmap/shape.html), and [the result](https://map.gsfc.nasa.gov/universe/uni_shape.html), flat to within 0.4%.
- *Hilbert:* already in the register (F-58 to F-61).

**To check before writing**

- *Later measures of the universe:* what the Planck mission found, from its own papers, before the lesson gives a number.
- *That the angles of a triangle stay 180° on the rolled sheet:* no source says it in these words. It follows from lengths that do not change, and the lesson must show it so.
- *The disk seen with the tools of Euclid:* whether 6.5 needs the arcs drawn with their centres, outside the edge.

## Toward calculus

Fifteen lessons in three milestones, M7, M8 and M11, from finding a place with two numbers to the slope of a line. Asked for by the maintainer on December 24, 2026, before calculus and after M6. Each milestone is complete by itself.

**Why before calculus.** The slope of a tangent gives meaning to the slope of a curve. Sine and cosine provide early examples of functions and their graphs.

**The circle before the triangle** (decided by the maintainer on December 24, 2026). Sine and cosine are first the coordinates of a point that goes round, once and for every angle, signs included; the ratios of a right triangle come after, as the same triangle enlarged.

**Similar triangles between the two** (decided by the maintainer on December 25, 2026; the first plan put them at the start). The coordinates of the point rest on Pythagoras alone. Similar triangles are needed only to go from the circle to a triangle of any size: the sine of an angle is a ratio of two sides, and it depends on the angle alone because triangles with equal angles have their sides in proportion (VI.4). So in M7 the radius 1 is a convenient choice, and the lesson says so; M8 says why any circle would do.

**Radians late.** Waves can be read in degrees. M11 introduces radians after similarity and uses them again in polar coordinates.

**What only Elements can show.** A grid of squares needs rectangles, and rectangles need the fifth postulate. In the hyperbolic plane there are no scale models, so the ratio of two sides depends on the size of the triangle too. With an angle of 30° the side opposite is half the hypotenuse in the plane of Euclid; in the hyperbolic plane it is about 0.56 of it when the hypotenuse is 1, and 0.68 when it is 2. The sine as a ratio belongs to Euclid's plane.

```text
M7  I.47 → coordinates → circle → waves
                           └→ sum of two angles ─────────┐
M8  larger and smaller → the diagonal of the square      │
    I.38, VI.1 → VI.2 → VI.4 ┬→ sine and cosine in a     │
                    circle ──┘  triangle → any triangle ←┘
M11 circle, VI.4 → length of a circle → radians ──────┐
    coordinates, unit circle, similarity, radians → polar coordinates
    tangent, coordinates → slopes ────────────────────┴→ calculus
```

**For every lesson** the same rule as in M3–M6, with an explanation always open (`### explain`) from the start.

**Not here:** the inverse functions, but for finding an angle from its ratio; identities to learn by heart; vectors and complex numbers, which rest on this path and can follow it; conic sections, of which M9 takes the shadows of a circle.

## M7 — The circle and waves (0.6)

| Step | Content |
| --- | --- |
| 7.1 The list of topics **(built)** | Every lesson one press away from every page, before the path grows longer: the stages, to open and close, and a field that filters by title. Beside the home page on a wide screen, in a panel from the right elsewhere |
| 7.2 Axes and signs in the engine **(built)** | Axes with numbers, coordinates and differences that can be negative, a curve given by a rule, and a point that draws it while another moves |
| 7.3 Lesson: the plane with numbers **(built)** | `coordinates`, levels 1–4: finding a place with two numbers, the four quadrants, the distance between two points by Pythagoras. The grid needs rectangles, so the fifth postulate. History: Descartes, with what he did not have, the pair of axes of today |
| 7.4 Lesson: a point that goes round **(built)** | `unit-circle`, levels 2–3: sine and cosine as the coordinates of the point, with their signs; sin² + cos² = 1 is Pythagoras; 30°, 45° and 60° from the equilateral triangle and the square; sin(180° − α) = sin α and the like, as symmetries |
| 7.5 Lesson: waves **(built)** | `waves`, levels 2–4: the height of the point that goes round, drawn along time, in degrees; period, height, shift |
| 7.6 Lesson: one turn after another **(built)** | `angle-sum`, levels 3–4: sine and cosine of a sum and of a difference. The distance between two points of the circle, worked out twice: from their coordinates, and after turning the figure until one point is on the axis |
| 7.7 Version 0.6 **(built)** | The bar of the sections made one line, with the list unfolding from it, asked for by the maintainer. Eight earlier lessons open the new ones where they speak of the same things. The whole path opened in the three layouts, at 1366 × 768 and 375 × 812; README and version 0.6.0. Left to the maintainer: the trial on the phone, the tag `v0.6.0` |

## M8 — Similar shapes and trigonometry (0.7)

| Step | Content |
| --- | --- |
| 8.1 Ratios in the engine **(built)** | A figure that grows from a point, with a factor the reader drags. Two ratios claimed equal, checked on the random figures: the formulas of 7.2 should be enough. A mark for sides in proportion: colour stays for equality, so they stay in ink with the factor written beside them ("× 2"), and only the equal angles are coloured. The maintainer tried the mark and approved it (December 25, 2026) |
| 8.2 Lesson: larger and smaller **(built)** | `similarity`, levels 1–2: a photo enlarged, a map, a scale model. Angles stay, sides are multiplied by one number, areas by its square (VI.19) |
| 8.3 Lesson: the diagonal of the square **(built)** | `diagonal`, levels 1–3, short: which fraction of the side measures the diagonal? None, however small the unit. Shown by folding the square: a smaller one comes out, with the same problem, without end. It opens the question of what a ratio is, which 8.4 needs |
| 8.3a A step that unrolls **(done)** | The first of the [three animations](design.md#the-lesson-format): a step of a proof in acts, which the reader runs with a finger, forward, back or stopped halfway. Tried first on Euclid's proof in I.47, on a branch, and on the maintainer's phone; 8.4 is the first new proof to use it. The proofs already written get it one at a time, where it shows something that the figure at rest does not. **On the maintainer's phone** (December 27, 2026), four steps run with a finger, stopped halfway and played: 60 frames a second, the longest frame 33 ms |
| 8.4 Lesson: a line parallel to a side **(built)** | `vi2`, levels 2–4: VI.2, with Euclid's proof by areas. It rests on I.38 and VI.1, triangles under the same height, short citations to add with no lesson of their own. Level 4: ratios with no common unit, and how Euclid deals with them in Book V |
| 8.5 Lesson: equal angles, sides in proportion **(built)** | `vi4`, levels 2–4: the height of a tree from its shadow and a stick; VI.4 and its converse VI.5; the altitude of a right triangle (VI.8), and Pythagoras' theorem once more. In the other spaces: no models, and Wallis (F-108) |
| Pause | The maintainer reads the four lessons on similar shapes before trigonometry begins. The version stays one |
| 8.6 Lesson: sine, cosine, tangent **(built)** | `right-triangle`, levels 2–4: a height from an angle and a distance. The triangle inside the circle, enlarged: three ratios that depend on the angle alone. In the other spaces the ratio changes with the size |
| 8.7 Lesson: Pythagoras corrected **(built)** | `cosines`, levels 3–4: when the angle is not right, from II.12 and II.13 (F-85) to the law of cosines, proved with the coordinates of M7. The three theorems of Pythagoras side by side (F-81). The acute case is shown with the squares cut by the altitudes, in the manner of I.47, which Heath reports from Gregory of St Vincent; the obtuse one with the square of II.4, as Euclid does, because there the rectangles of the first figure would fall on the squares |
| 8.8 Lesson: a triangle and its circle **(built)** | `sines`, levels 3–4: the circle through the three vertices, equal angles on one arc (III.20, III.21), the law of sines: a side over the sine of the angle opposite is the diameter. It brings the sine back to the circle |
| 8.9 Version 0.7 **(built)** | Ten earlier lessons open the new ones where they speak of the same things. The whole path opened in the three layouts, at 1366 × 768 and 375 × 812; README and version 0.7.0. **On the maintainer's phone** (December 27, 2026) the figures of the three trigonometry lessons follow the finger and the map scrolls sideways; names cut at the edge of the figure in nine unrolling steps are corrected, and many low figures are larger ([design](design.md#the-lesson-format)). Left to the maintainer: the reading |
| 8.10 After the maintainer's reading **(built)** | Asked for by the maintainer on December 27, 2026. `right-triangle` says why ratios are used and what for, in a section of its own, and ties them to the coordinates of the point on the circle: dividing by the hypotenuse takes a point back to the circle of radius 1. Colour now also tells apart the parts a text compares, in 82 figures of 24 lessons, and the measures under the figure wear the colours of their parts ([design](design.md#colour-as-meaning)). Every figure opened in both themes at the size of the maintainer's phone |

**Order and pause** (decided by the maintainer on December 25, 2026). Larger and smaller comes before the diagonal, which the first plan put at the start: it is easier, and whether two lengths always have a common unit is a question that VI.2 raises. The last lesson, which the first plan would leave out first, stays.

## M9 — Projective geometry (0.8)

What stays the same when a figure is seen from another place, or thrown as a shadow. Asked for by the maintainer on December 25, 2026, who follows the ideas but finds them hard to picture: every passage has to be seen, not only said.

**After M8** (decided by the maintainer on December 25, 2026). The cross-ratio of 9.7 rests on proportions. Radians and calculus come after, and lose nothing by waiting: the two paths do not meet.

**Space first, then the sheet.** Desargues' theorem is usually met as a flat drawing full of lines, where three points in a row look like a coincidence. In space the two triangles lie on two sheets joined like an open book, each pair of sides meets because it lies on one wall through the eye, and the three points fall on the spine: the only line the sheets share. The flat drawing is a picture of that scene. A sketch of it, outside the repo, convinced the maintainer. It is not yet the whole proof: two triangles already on one sheet must first be lifted off it, and that is a step of the lesson.

**A little space, without three.js.** M6 had no 3D by choice, and that choice stands for M6. Here lines, sheets and walls in space are needed, drawn in SVG as the globe and the bowl are, and turned with a finger.

| Step | Content |
| --- | --- |
| 9.1 Figures in space **(built)** | Points, lines and flat sheets in space, a projection from a point onto a sheet, a view that turns with the finger and the arrows. The view can also slide into the eye, as a step asks or by hand: the scene in space becomes the flat drawing, and one sees that they are the same thing. Claims on the random figures: points in a row, lines through one point, equal cross-ratios. The plan was to measure them on the maintainer's phone before any lesson, because a scene in space can be crowded on a small screen; the phone was not free, and the trial came just after the three lessons. **On the maintainer's phone** (December 27, 2026) five scenes turn at about 90 frames a second, the longest frame 56 ms, the view goes into the eye, and a point is dragged on its sheet. Equal cross-ratios are left to 9.7, which needs them |
| 9.2 Lesson: the painter's window **(built)** | `perspective`, levels 1–2: a sheet of glass between the eye and a railway. Rails that meet on the horizon, a tiled floor; what changes, lengths, angles, parallels, and what stays, straight lines and points on them |
| 9.3 Lesson: points at infinity **(built)** | `points-at-infinity`, levels 2–3: one point more for every direction, where parallel lines meet, and all of them on one line, the horizon of the picture. Two lines then always meet. The bridge is what the app already has: the central map of the sphere, the Klein disk. Not to be confused with the points at infinity of the hyperbolic plane, and the lesson says how they differ |
| 9.4 Lesson: Desargues **(built)** | `desargues`, levels 2–4: the two sheets, as a cut-out and its shadow; then the triangles on one sheet, lifted: two lamps on a pole make them the two shadows of one triangle in the air. In a box, the short way: a line is sent to infinity, and the similar triangles of M8 are enough. Parallel sides, whose meeting point is at infinity. Level 4: a plane where the theorem fails, and why no plane inside a space is one of them; Hilbert's lesson links to it |
| Pause | The maintainer reads the three lessons before the others begin, as in M8 |
| 9.5 Lesson: the shadows of a circle **(built)** | `shadows`, levels 1–3: a torch against a wall, tilted: circle, ellipse, parabola, hyperbola, one curve seen from different places. The line at infinity tells them apart: the ellipse does not meet it, the parabola touches it, the hyperbola cuts it twice. It takes the first of the lessons on conic sections assessed on December 16, 2026; the gardener's string, foci and orbits stay for later |
| 9.6 A construction the reader makes **(built)** | The last of the three animations: the reader picks the points and draws the line or the circle, and the app says what came out. Tried first on I.1, which everyone knows. With the straightedge alone it serves 9.7. In I.1 it comes after the drawing and before the statement. On the maintainer's phone (December 27, 2026) points are picked with a touch and moved with a drag, and the figures of 9.5 turn and lean under the finger, at about 90 frames a second, the longest frame 41 ms |
| 9.7 Lesson: four points in a row **(built)** | `cross-ratio`, levels 3–4: a projection changes lengths and their ratios, but not a ratio of ratios. Proved with areas and sines, both met in M8. The fourth point found with the straightedge alone; how to measure on a photograph. Lengths have no sign; which side the fourth point is on is said apart. A result that is not Euclid's can now be cited (`thm.`) |
| 9.8 Lesson: Pascal's six points **(built)** | `pascal`, level 4: six points on a circle, and three crossings in a row. Proved on the circle, with the equal angles on one arc (III.21) and the four points of 9.7; then a projection carries it to the other curves. With the straightedge alone the reader finds a sixth point of a circle rubbed out |
| 9.9 Version 0.8 **(built)** | Seven earlier lessons and four of M9 open the new ones where they speak of the same things. All 595 pages opened in the three layouts, at 1366 × 768 and 375 × 812; README and version 0.8.0. **On the maintainer's phone** (December 27, 2026) the figures of the two last lessons follow the finger at about 90 frames a second, the longest frame 25 ms, and both constructions are made with touches. A point that ran far away made the whole figure tiny: the view no longer follows it. Left to the maintainer: the reading, the tag `v0.8.0` |

**Changed on December 27, 2026,** with the maintainer. Pascal's theorem has a lesson of its own: the shadows are to be looked at, while his theorem is a proof of level 4 that needs the four points in a row. The shadows come before the constructions, because they follow from the points at infinity and need nothing else. Colour needs no exception: violet, gold and rose already mean the parts the text speaks of ([design](design.md#colour-as-meaning)).

**Sources,** found on December 27, 2026. Each fact still enters the register, with its page, before the text that uses it.

- *The projection, points at infinity, Desargues by the short way, straightedge alone:* Petrunin, chapter 15, pp. 122–130, already in use.
- *Desargues in space and then lifted, the cross-ratio, Pascal, a plane where Desargues fails (Moulton's):* the notes of the University of California, Riverside, [Essential Concepts of Projective Geometry](https://math.ucr.edu/~res/progeom/pg-all.pdf) (2007), pp. 71–73, 94–96 and 169–170. Its proof of Pascal rests on a theorem of Steiner; the one on the circle is ours to write and check.
- *Why the plane alone does not give Desargues:* Hilbert, §§ 22–23, pp. 48–51, already in use.
- *The painters and Desargues:* [MacTutor on art and mathematics](https://mathshistory.st-andrews.ac.uk/HistTopics/Art/).
- *Pascal:* the [Dictionary of Scientific Biography](https://mathshistory.st-andrews.ac.uk/DSB/Pascal.pdf). To respect in the text: the pamphlet of 1640 gives no proofs, and seems to state the theorem for the circle only.
- *Conic sections:* Apollonius edited by Heath (1896), on [archive.org](https://archive.org/details/treatiseonconics00apolrich); read in 9.5, definitions and I.1–16.

**Not here:** homogeneous coordinates and matrices; a general lesson on duality, which 9.4 can name in a box; conic sections by their foci.

## M10 — Transformations and solids (0.9)

Five lessons of geometry before the way to calculus, chosen with the maintainer on December 27, 2026. Until then the path had symmetries only at the first level, no solids and no regular polygon but the triangle and the hexagon.

| Step | Content |
| --- | --- |
| 10.1 Mirrors in the engine **(built)** | A whole figure mirrored in a line, and a second and a third mirror after it, in the plane, on the sphere and in the hyperbolic plane; the movement shown on its way. Checked on random figures: lengths and angles stay |
| 10.2 Lesson: two mirrors **(built)** | `two-mirrors`, levels 1–3: two mirrors that cross turn a figure, by twice their angle; two that never meet slide it, by twice their distance |
| 10.3 Lesson: three mirrors are enough **(built)** | `three-mirrors`, levels 3–4: every movement that keeps distances is made of three mirrors at most, and the proof is the same in the three spaces. In a box, a geometry as what its movements leave alone, projections included |
| 10.4 Lesson: the pentagon **(built)** | `pentagon`, levels 3–4: its diagonals cut one another in extreme and mean ratio, by similar triangles; then the reader builds it with straightedge and compass |
| Pause | The maintainer reads the three lessons before the solids begin. Still to do: the trial on the phone |
| 10.5 Solids in the engine **(built)** | Solids with flat faces that turn under the finger, faces hidden and seen, a net that folds up, a solid blown up onto a sphere |
| 10.6 Lesson: only five **(built)** | `regular-solids`, levels 2–4: around a corner the angles make less than 360°, so no more than five regular solids are possible; the five are shown |
| 10.7 Lesson: corners, edges, faces **(built)** | `euler-formula`, levels 2–4: V − E + F = 2, counted first, then proved on the sphere with the area of a triangle, met in M4. It prepares the card on Gauss–Bonnet |
| 10.8 Version 0.9 **(built)** | As in 7.7: links from earlier lessons, the whole path opened in the three layouts, README, version |

**Their place on the path.** The pentagon goes in "Similitudine", on which it rests. The others go in a new area, "Movimenti e solidi", after the spaces they use, with two stages: "Trasformazioni" and "Geometria solida". The names are to be confirmed by the maintainer.

**Sources**

- *Mirrors:* M. P. Hitchman, *Geometry with an Introduction to Cosmic Topology*, in the maintainer's folder: two mirrors (Theorem 3.1.17) and three (Theorem 3.1.20, proved there only by reference). On the sphere, a book on differential geometry in the same folder says that three are enough. The proof is ours to write and check, and a source for the hyperbolic plane is still to be read.
- *The pentagon:* Euclid, IV.10 and IV.11, in Heath's volume II. Pages to be read on the scan.
- *The solids:* Book XIII, with the remark after XIII.18, is in Heath's volume III, not in the folder: to be downloaded with the maintainer's permission.
- *V − E + F = 2:* a source for its history and for the proof on the sphere is still to be found.

**Deferred from M10.** The new plan uses triangle centres to introduce loci in M12 and returns to conics through their foci in M14. Volumes, vectors and complex numbers remain separate from M10.

## M10.5 — Consolidation

Approved December 28, 2026. A is under way. Use **M10.5-A** through **M10.5-H** in the diary and commit notes. Step **10.5** remains the solids engine in M10. Release 0.10 belongs to M11.

**Order.** Capture the current experience first. Start A and B together, use C to choose the first repairs, and run the first part of D before changing the sample. E, F and G can then proceed in small, separately tested changes. Return to D with the revised sample and close with H. Record any urgent mathematical correction immediately.

### M10.5-A — Review all 49 lessons

**42 of 49 reviewed, 38 revised.** The [review index](reviews/m10-5-a/README.md) records 14 open findings for curvature and Hilbert and 14 for perspective and points at infinity. D01–D07 and D09–D10 await learner evidence. D08 is proposed for M10.5-G, [D11](reviews/m10-5-a/curvature-comparison.md) for comparing spheres and [D12](reviews/m10-5-a/directions-at-infinity.md) for comparing ideal points. Next review Desargues and the shadows of a circle. There are 7 unreviewed lessons.

Write one sheet per lesson, grouped by stage. Keep the existing checklists and add [item 16](principles.md#checklist-for-a-finished-lesson) as each lesson is read. Start with `figures`, `i32` and `euler-formula` to compare levels and agree on the depth of a sheet before covering the rest.

- Say what the learner should be able to do unaided, and give one fresh task with the expected reasoning. Distinguish recognising a figure, explaining a reason, proving and examining assumptions.
- Trace each new term, symbol and formula to the section where its meaning is built. Check the situation, action, example, contrast or counterexample, statement, proof where due and return to reality. Look for unexplained jumps and needless repetition.
- Record each finding by stable address, evidence, severity, proposed repair and how to verify it. Distinguish incorrect mathematics, missing prerequisites, obstacles to understanding and polish. Keep a count of reviewed lessons out of 49 and a prioritised list of fixes. Review all before a broad rewrite.

### M10.5-B — Establish the technical baseline

- Add a permanent Playwright suite and a CI check. Open every lesson and exercise representative deep links, back and jump, “Consulta”, citations, touch and keyboard. Assert that required sliders exist and change the figure, names highlight the right parts and focus survives redraws. Check clipping, overlapping labels, controls and essential text in all three layouts at 375 × 812 and 1366 × 768. Keep selected screenshots in both themes for regression review. Include the two Euler sliders and the pentagon construction.
- Measure a production build before KaTeX. The December 28 build reported about 480 kB gzip for the main JavaScript file. Separate code, catalogue, lesson text, scenes, fonts and other assets. Record cold and repeat visits to home, lookup and a direct lesson on a phone. Compare with a prototype that loads lessons on demand while keeping the index, definitions, statements, prerequisites and citations immediately available. Check navigation and the future offline cache. Record bytes and timings before deciding what to ship.
- Prototype a local author preview using the checked content. Open a lesson by address, inspect its figure, steps, sources, references and measured claims, and locate a broken reference without reading code. Have the maintainer try it before expanding the tool.

### M10.5-C — Map prerequisites and gaps

Test the [existing fifth-postulate detour and return](reviews/m10-5-a/entering-curved-spaces.md#trial-after-the-disk). Keep the early prediction before the globe and the full lesson after the disk. Check whether readers can distinguish a failed construction, a counterexample and a proof of equivalence.

Compare first use with first explanation across the sheets. Include vocabulary and visual conventions that the proof graph misses. Mark missing links, circular dependencies, abrupt level changes and gaps. For each, choose a reminder, a link, a change in suggested order, a new section or a future lesson. Preserve addresses and free access.

Check the proposed M11–M14 sequence below against the 49 sheets. For each gap, identify the competence it develops and the lessons it supports. Bring forward any explanation a current lesson needs. Prefer extending a section when a new lesson would repeat it.

| Area | Coverage to check |
| --- | --- |
| Plane figures | Quadrilateral properties and inclusion, medians, altitudes, angle and perpendicular bisectors, triangle centres, equidistance and loci |
| Circles and measurement | Chords, tangents, arcs, central and inscribed angles, units, perimeter, area, decomposition and equivalence |
| Analytic geometry | Lines, distances, midpoint, polar coordinates, loci, conics through foci and directrices |
| Solids | Prisms, pyramids, cylinders, cones, surfaces and volumes, including which arguments require limits |
| Vectors | Components, projections, scalar product and their prerequisites |

Sketch six optional routes through existing sections: starting from zero, learning to prove, Euclid’s propositions, beyond Euclid, figures to formulas and preparation for calculus. Give each a goal, entry point, levels, suggested next steps and a final independent task. Prototype one route and check that switching routes preserves progress and direct access.

### M10.5-D — Trial 0 and independent review

Use the [Trial 0 protocol](design.md#trial-0) with a small group unfamiliar with the app. Observe I.32, a direct lookup and the distinction between an edge and its endpoints on a new solid. Ask for a prediction and a reason, then close the lesson and ask for an unaided explanation or application. Record hints needed, obstacles and aggregate outcomes in the diary. Respect consent for minors and collect no personal data. Repeat with comparable fresh tasks after the repairs. Report limitations and unexpected results.

Arrange an independent reading of a sample by a teacher and of advanced proofs by a mathematician. Give reviewers the statements, proofs and sources. Check assumptions, boundary cases, overgeneralisation, circular reasoning and what the source actually supports. Record passages reviewed, objections, resolutions and open questions separately from the author’s checks. Turn reported mistakes into regression tests where possible.

### M10.5-E — Repair explanations and try active reasoning

See [the development handoff](reviews/m10-5-a/implementation.md) for proposed Foundations repairs and pilot D02 on definitions, assumptions and conclusions. The pilots are hypotheses to evaluate.

Fix the highest-priority findings from A, C and D first. For each change, keep a before-and-after example and check the same learning goal. Pilot these four tasks in existing lessons, one change at a time:

| Task | What the reader does | What to check |
| --- | --- | --- |
| Missing reason | Supply the common notion behind a chain of equalities and open its citation | The explanation connects the given equalities to the conclusion |
| Find the error | Explain why ten measured triangles cannot establish I.32 | Feedback distinguishes measurement from proof |
| Construct a counterexample | Make a quadrilateral with equal sides that is not a square | Check side lengths, angles and non-degeneracy, accept different valid constructions |
| Transfer | Use a known result on an unfamiliar figure or everyday problem | Ask for the reasoning and compare with an explicit solution |

Explain plausible mistakes, allow retry and skipping, and give no grades. Check keyboard, touch and direct links. Use D to decide which tasks to extend.

### M10.5-F — Connect figures, words and operations

[Proposals D01 and D02](reviews/m10-5-a/implementation.md) describe trials of exact figure positions and visible reasoning cues. Check their impact on free exploration, prediction and reading space before extending either treatment.

Audit clutter, semantic colour and non-colour cues across the sheets. On Euler’s cube, pick an edge to locate its name, E in the formula, its endpoints and adjacent faces. Try showing only vertices, edges or faces, then restore the whole. Verify both directions with keyboard and touch, in greyscale and in both themes. Recheck a crowded proof.

Prioritise controllable animations where an operation needs explaining. Compare equal areas in I.47, build a formula from a figure, show an invariant under a transformation and plan the tracing of a locus and the approach to a limit for the relevant lessons. For each, specify what to predict and what remains true when paused. Check reverse, jump, reduced motion and a readable final state.

### M10.5-G — Introduce KaTeX

Start with one existing trigonometric ratio and compare it with the current notation. Support inline and displayed formulas, local fonts, accessible mathematical output and build-time errors with lesson addresses. Preserve the palette, marks and interaction between symbols and figures. Check “Consulta”, citations, mobile overflow, text enlargement, keyboard, screen reader and both themes. Test fractions, roots, powers and subscripts before extending to limits, sums and integrals. Measure the extra download against B and decide when to load it. Keep simple notation readable without a wholesale conversion.

Start the [D08 comparison](reviews/m10-5-a/implementation.md#d08-first-katex-comparison) with sin α = BC : AB in `right-triangle/statement`. Preserve independent selection of α, BC and AB. After the ratio, use the [D05 comparison](reviews/m10-5-a/implementation.md#d05-from-side-to-area-and-back) in I.47 to test powers, roots and units.

### M10.5-H — Decide what goes into M11

Publish a review summary in the repo with 49 sheet outcomes, a prerequisite map, prioritised repairs and remaining gaps. Link the browser results, size comparison, KaTeX example, route and interaction trials. Record which changes to keep, revise or defer and why. Report actual learner sessions and independent readings separately, explicitly marking any still pending. Recheck the affected lessons with the maintainer and on a real phone. Agree on the M11 sequence in light of the findings. No claim of effectiveness follows from passing software tests.

## M11 — Radians, polar coordinates and slopes (0.10)

| Step | Content |
| --- | --- |
| 11.1 Arcs and slopes in the engine | An arc that is laid out straight; polygons with more and more sides, inside and outside a circle; a line that tilts, and a line through two points of a curve that come closer. Tried on the maintainer's phone before the lessons, if it is free |
| 11.2 Lesson: how long a circle is | `circle-length`, levels 2–4: how far a wheel goes in one turn. Polygons inside and outside close in on the circle, and the number π is born. In a larger circle the ratio of circumference and diameter is the same, because the polygons are similar (VI.4) |
| 11.3 Lesson: angles measured with the radius | `radians`, levels 2–4: a string as long as the radius laid along the arc; how many of them make a turn. For a small angle the sine, the arc and the tangent are nearly the same: the central figure, with the angle to be made smaller by hand |
| Pause | The maintainer reads the two lessons before the third begins |
| 11.4 Lesson: one point, two coordinate systems | `polar-coordinates`, levels 2–3, part of the main path. Locate a boat on a chart, first by Cartesian coordinates, then by distance and direction from a lighthouse. See the sequence below |
| 11.5 Lesson: how steep | `slopes`, levels 2–4: compare ramps rising 2 over 10 and 4 over 20 before naming the ratio. Try descending, horizontal and vertical lines. Connect slope to the tangent and the equation of a line. Bring two points of a curve closer. Stop at “how steep is it at one point?” |
| 11.6 Version 0.10 | As in 7.7 |

**Why length comes first** (December 27, 2026). Measuring an angle by arc length divided by radius requires explaining why the ratio is independent of the circle. VI.33 compares angles in equal circles. The lesson on polygons therefore comes before radians. Area stays with calculus.

**Bridge from Similarity.** Reuse the [D07 reference question](reviews/m10-5-a/implementation.md#d07-which-quantity-is-the-reference) for perimeter divided by diameter in the polygon comparison and arc length divided by radius in 11.3. Show how both lengths scale by the same positive factor. Keep the passage from polygons to the circle explicit. VI.4 supplies the triangle comparison and does not by itself establish the limiting claim.

**Bridge from Goniometry.** Try [D06](reviews/m10-5-a/implementation.md#d06-position-and-turn) in degrees first. In 11.3 express the same signed turn in radians using arc length and radius. In 11.4 start with distance and a ray in degrees, then compare the same point in radians. A choice of angular unit is independent of the choice of coordinate system. In 11.5 revisit the two equal intervals in `waves/steps` and name the horizontal unit before comparing slopes.

**Cartesian before polar (11.4).** Both systems must make sense to a reader entering M11 directly. Keep the existing M7 lesson and its addresses. The suggested sequence is:

1. Rebuild the Cartesian grid on the chart. Set the origin and scale, read x then y as signed displacements, try the axes and different quadrants. Link to `coordinates/two-numbers`, `coordinates/signs` and `coordinates/distance`.
2. Keep the boat still and replace the grid with concentric circles and rays. Ask what distance alone leaves undecided and what direction alone leaves undecided. Introduce the pole, reference ray, positive sense and ordered pair (r, θ), with r ≥ 0. Distinguish the chosen angle convention from compass bearings.
3. Drag the same point in both views. Vary one coordinate at a time. Derive x = r cos θ and y = r sin θ from M7 and M8, then recover the radius by Pythagoras and determine the direction using both signs. Include vertical axes, full turns and the origin, where no unique direction can be read.
4. Ask the reader to place a second boat from each description and explain which description is easier when the boat moves around the lighthouse. Check round trips in all quadrants, comparing points rather than raw angles. Verify a source for the conventions and conversions before writing. Polar curves can follow later.

**Their place on the path.** A stage of their own, “Verso l’analisi”, after “Trigonometria” in “Figure e numeri”. M7 introduces Cartesian coordinates and the unit circle. M8 provides similarity and the tangent. The reader can go from slopes to calculus when that stage exists, independently of the conics route.

**Colours.** The sine stays violet, and gold is the cosine: an arc shown together with them needs another tint.

**The other spaces** in a box only: on the sphere and in the hyperbolic plane the ratio of a circle to its radius changes with the size, and two lessons already say so.

**For M7, M8 and M11**

**Sources**

- *The diagonal:* a source for its history and for Euclid's own treatment is still to be found: Heath's volume III, with Book X, was not downloaded.
- *Similar triangles:* Heath, vol. II, Book VI (VI.2, VI.4, VI.5, VI.8, VI.19, VI.33), III.20 and III.21, with Ptolemy's lemma among his additions to Book VI; Petrunin, chapter 6 (pp. 44–48). The propositions were found in the text; page numbers are to be read on the scan, lesson by lesson.
- *The other spaces:* Petrunin, section 12E and Theorems 13.11, 13.16 and 16.12.
- *History of trigonometry:* MacTutor, *The trigonometric functions*: Hipparchus' chords, Ptolemy, the half chords of Aryabhata, how *jya* became *sinus*, tangents born from shadows. To be set beside a second source.
- *The length of a circle:* Archimedes, *Measurement of a Circle*, in Heath's edition of 1897, to be found and downloaded with the maintainer's permission.
- *Secants, sine and arc of a small angle:* the maintainer's calculus book, already in the folder of the sources; edition and pages to be read before it is cited. A source for the history of the radian is still to be found.
- *The radian:* NIST, SP 811, already in use for the degree (F-95): it gives the radian as m/m; the definition by the arc is to be read there or in the SI Brochure.
- *Coordinates:* the *Stanford Encyclopedia of Philosophy* on Descartes' mathematics, which speaks of oblique coordinates. A source on Fermat is still to be found.
- *School:* the Italian guidelines of 2010 ask for Thales' theorem and similarity, then circular functions and the solving of triangles; the ministry's text of April 2026 starts from the ratios of a right triangle and extends them to a function that repeats. Here the circle comes first, by choice: 8.6 says how the two meet.

**To check before writing:** the ratios in the hyperbolic plane go into the register with the lesson; how a mark for proportion reads beside ticks and colours; whether a curve that is drawn while a point moves stays fluid on the maintainer's phone.

## Completing the geometry path

**Proposal, December 28, 2026.** Build these lessons after M11 and review the Italian before translation. Place each lesson where its ideas first help the reader. A reader starting with triangles should reach the first loci without trigonometry. M10.5-C checks this order against the actual prerequisites. Titles and lesson boundaries are provisional.

**For each milestone.** Start by checking the sources for the proposed statements, proofs and exceptional cases. For Euclid, read the relevant propositions in Heath and record pages. For other material, identify a modern source or verify and label our argument. Record the facts before writing. Each row below gives a question and an independent task for checklist item 16. Test constructions at the limits as well as on seeded figures. End each milestone with the maintainer’s reading, the lesson checklists, links in both directions, a catalogue and citation order check, and browser and phone trials.

### M12 — Triangles and loci (0.11)

Start from `figures/triangles`, I.4, I.5 and I.16. Use a frame made of strips, a folded sheet and a triangular plot of land. Check Heath’s Book I on congruence, constructions, inequalities and parallels. Check Books III, IV and VI for the circles and ratios. Source the centre proofs individually.

| Step | Question and construction | Independent task |
| --- | --- | --- |
| 12.1 When do three lengths work? | Try to close three hinged strips. Compare sides with opposite angles, build the triangle inequality and explore equality | Choose a third strip, explain both bounds and identify a flat case |
| 12.2 What fixes a triangle? | Return to I.4 and its ambiguous case. Compare three sides, two angles with a specified side, and angles alone. Revisit the converse of I.5 | Specify enough measurements to replace a broken triangular tile and justify the choice |
| 12.3 All the possible places | Find every point at a fixed distance from a post, then every point equally far from two posts. Build the perpendicular bisector by folding and construction. Prove both directions of the locus statement | Find the places satisfying both conditions and explain why none were missed |
| 12.4 A circle through three points | Find a site equally far from three houses. Intersect two perpendicular bisectors, justify the third, locate the circumcentre and draw the circle | Predict where the centre goes for right and obtuse triangles and explain the collinear case |
| 12.5 A circle inside a triangle | Measure distance to a line perpendicularly. Find points inside an angle equally far from its sides, distinguish internal and external bisectors, then construct the incentre and contact points | Fit a circular bed against three boundaries and justify all three contacts |
| 12.6 Medians and centroid | Mark side midpoints and compare the areas on either side of a median. Establish concurrence and the division ratio, with similarity if needed | Locate the centroid without drawing the third median and explain the construction |
| 12.7 Altitudes and orthocentre | Choose each base in turn. Extend a side when necessary. Prove concurrence, then compare the four centres on one draggable triangle | Identify a hidden centre by its defining property and find a triangle where two constructions coincide |

**Reading order.** Place 12.1–12.3 in the elementary path as soon as their cited results allow. Place the centres after the needed work on parallels and areas. If a ratio needs VI.4, put its proof after that result. Link 12.4 to `sines/three-corners` and 12.7 to the earlier height and area figures. Keep the distinction between an altitude, median, angle bisector and perpendicular bisector visible throughout.

### M13 — Quadrilaterals and circles (0.12)

Extend `figures/quadrilaterals`, `figures/circle` and `measuring`. Introduce the elementary vocabulary before III.31 and M11 in the reading path. Bring any missing prerequisite for M11 into those existing sections during consolidation. Check Heath’s Books I, III and IV. State the conventions for inclusive families of quadrilaterals.

| Step | Question and construction | Independent task |
| --- | --- | --- |
| 13.1 What stays true when a frame bends? | Build parallelograms, rectangles, rhombi, squares and trapezoids. Test side, angle and diagonal conditions in both directions | Sort one figure into every family it belongs to and disprove a false converse |
| 13.2 How much material? | Cut and rearrange a trapezoid and a rhombus. Relate bases, perpendicular heights and diagonals to earlier area proofs | Measure a new plot in two ways and explain which lengths were unnecessary |
| 13.3 Boundary and interior | Contrast a hoop with a filled disk. Mark radii, diameters, chords, arcs, sectors and circular segments. Use symmetry to recover the centre from chords | Reconstruct the centre of a broken plate and distinguish an arc from its chord |
| 13.4 When does a line just touch? | Move a straightedge across a circle and compare its distance from the centre with the radius. Prove the radius and tangent criterion, then construct tangents from an external point with III.31 | Predict and justify the number of tangents from a point inside, on or outside |
| 13.5 Four points on one circle | Return to III.31 and the central and inscribed angles in `sines`. Examine both sides of a chord and establish a criterion for a convex cyclic quadrilateral and its converse | Decide whether four marked corners lie on a circle and justify it without fitting by eye |

Reuse the proofs at `sines/centre` and `sines/other-side`. If an earlier lesson needs their reasoning, factor out the geometric argument while preserving the original addresses and avoiding a citation cycle. Connect arcs to 11.2–11.3. Reserve the area of the disk for the planned work on limits.

### M14 — Analytic geometry and conics (0.13)

Start from M7 coordinates, M11 slopes and M12 loci. M9 already shows the shapes as projections. Here the reader constructs them from distances, then derives and checks equations. Check a modern analytic geometry text for the locus definitions, parameter ranges, converses and degenerate cases. Check a separate source for the link to projections.

| Step | Question and construction | Independent task |
| --- | --- | --- |
| 14.1 Lines on a plan | Find a midpoint, write a line through two points including vertical lines, compare parallel and perpendicular directions and construct the distance from a point to a line | Describe a perpendicular bisector geometrically and by an equation |
| 14.2 A condition becomes a curve | Move the centre of the circle from `coordinates/a-rule`. Translate a distance condition into an equation and recover the centre and radius | Decide whether a road misses, touches or crosses a circular boundary, then check geometrically |
| 14.3 Ellipse | Draw with two pins and a loop of string. Identify the fixed sum, foci and axes, then derive the equation in aligned coordinates | Choose a string length for given foci and explain the limiting cases |
| 14.4 Parabola | Find places equally far from a marked point and a straight boundary. Construct the trace and recover its focus, directrix and vertex | Construct another point and verify both distances without relying on the trace |
| 14.5 Hyperbola | Compare distances to two fixed points. Keep their absolute difference fixed, distinguish the two branches and investigate asymptotes | Predict which branch remains if the difference has a specified sign and check for extraneous solutions after squaring |
| 14.6 One curve, several descriptions | Revisit `shadows` with the corresponding focal construction and equation. Explain the link with a sourced argument or explicitly state what is assumed. Compare eccentricities and the circle as a special case | Identify a conic from a new distance rule and justify the choice independently of the picture |

Start each curve with a construction accessible without algebra. Offer the derivation separately and check both implications. General rotations of axes, polar equations of conics and orbital applications can follow later.

## M15 — English, PWA, polish (1.0)

This replaces the earlier M12 release slot. References to M12 for English in historical checklists refer to this release. Moving the release allows review of the additional Italian lessons before translation.

The whole app in English, interface and lessons, written once the Italian is stable and reviewed by a native speaker; a way to choose the language; installable and offline as a PWA; an accessibility review. Parallel transport as its own lesson, the general Gauss–Bonnet proof and interactive tessellations come after 1.0.

## After 1.0

- **Vectors and solids.** Build displacements, components, projections and the scalar product from coordinates. Return to nets, sections and surface areas of prisms, pyramids, cylinders, cones and spheres. Distinguish what can be established by dissection from what needs a limiting argument.
- **Calculus.** Begin from the polygons of 11.2 and the area of a disk, the secants of 11.5 and the slope at a point, then area under a curve. Return to volumes of pyramids, cones and spheres when the required arguments are available. M10.5-C can bring elementary sections forward where needed.
