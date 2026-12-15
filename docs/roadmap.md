# Roadmap

How we get from an empty repo to version 1.0. The reasons behind each milestone are in the [design document](design.md); this file breaks them into concrete steps.

## Workflow

Elements has a single maintainer, so there are no pull requests: work lands directly on `main`.

1. The agent makes the change in the working tree and tries it locally.
2. The agent hands over a commit message, what changes for the learner and what was tried.
3. The maintainer commits and pushes.
4. CI runs on every push to `main` and, when it passes, publishes the site to https://iareb.github.io/Elements/. A red CI is fixed before anything else.

Spikes (M0.5) live on throwaway branches named `spike/<name>` that are never merged; only their write-up in `docs/spikes/` lands on `main`.

Lessons have one more gate: a lesson is finished only when the checklist in [principles.md](principles.md) is ticked, its facts are in the register with their sources, and the maintainer has read it.

## Status

| Milestone | State | Version |
| --- | --- | --- |
| Prototype (single HTML file, outside the repo) | **Done** (Dec 13, 2026): validated by the maintainer, see the [design document](design.md#the-prototype) | |
| M0 — Skeleton | **Done** (Dec 13, 2026): `pnpm check` and `pnpm test` pass, CI green, the home page online at https://iareb.github.io/Elements/ | |
| M0.5 — Risk check | **Done** (Dec 14, 2026): four spikes, four yes, with conditions in their reports; one check left to the maintainer's own hands, dragging the sphere with a finger | |
| M1 — First reader | Steps 1.1–1.8 done (Dec 14, 2026), CI green, I.1 online; to close: the maintainer's reading of I.1 | |
| M2 — Sample path | Steps 2.1–2.7 built (Dec 15, 2026); tried on the maintainer's phone (Dec 15, 2026): what was tried works. To close: the reading of the four lessons | **0.1**, first testable version |
| M3 — Book I and levels 1–2 | | |
| M4 — Sphere | | 0.2 |
| M5 — Hyperbolic geometry | | 0.3 |
| M6 — Fifth postulate and curvature | | |
| M7 — English, PWA, polish | | **1.0** |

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
| `sphere-r3f` **(done)** | Does a draggable geodesic triangle on a rotating sphere, with React Three Fiber, run smoothly on the maintainer's phone? How much does it weigh, loaded only by the lessons that use it? **Yes: 90 frames a second while turning and dragging, 247 kB compressed in a file of its own, first frame in 0.7 s (2.6 s on a slow connection). Tone mapping off, Lambert materials, no shade in the light theme, or the palette's colours and contrasts are lost** ([report](spikes/sphere-r3f.md)) |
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

**The sphere in M2 is a hemisphere drawn in SVG** (decided by the maintainer on December 14, 2026), as in the prototype: one renderer for plane, disk and sphere, with the dragging, keyboard and accessibility M1 already has, and nothing more to download. The rotating globe in React Three Fiber, which the `sphere-r3f` spike validated, comes with M4.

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

## M3 — Book I and levels 1–2

Hilbert's *Foundations of Geometry* is a source for this milestone (I.4, and the new card on his axioms).

| Step | Content |
| --- | --- |
| 3.1 Extended map | Concepts and prerequisites beyond the sample path; entries for beginners |
| 3.2 Level 1 | Lessons on figures, sides, angles, symmetries, measuring and comparing |
| 3.3 Book I | I.4 (with the note on superposition), I.5, I.15, I.16, I.27–I.29, I.47 and I.48 |
| 3.4 Thales | III.31, with what Heath says about the attribution |

## M4 — Sphere (0.2)

The rotating globe in React Three Fiber, as the `sphere-r3f` spike built it, in place of M2's hemisphere. Free rotation, geodesics and air routes, spherical triangles, Girard's formula, no parallels; which of Euclid's propositions fail and why (I.16).

## M5 — Hyperbolic geometry (0.3)

Gauss, Bolyai, Lobachevsky; the Klein, Poincaré disk, half-plane and hyperboloid models; triangles with angle sum below 180°, area as defect, asymptotic and ultraparallel lines, congruence by three angles.

## M6 — Fifth postulate and curvature

Why the fifth postulate troubled geometers, the attempts to prove it, equivalent statements (Playfair, angle sum); Gaussian curvature, area and angle sum; why the models show hyperbolic geometry is as consistent as Euclidean geometry; where these geometries are used.

## M7 — English, PWA, polish (1.0)

The whole app in English, interface and lessons, written once the Italian is stable and reviewed by a native speaker; a way to choose the language; installable and offline as a PWA; an accessibility review. Parallel transport as its own lesson, the general Gauss–Bonnet proof and interactive tessellations come after 1.0.
