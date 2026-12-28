# AGENTS.md

Instructions for coding agents working on Elements. Read this first, then [docs/principles.md](docs/principles.md) (binding for every lesson) and [docs/design.md](docs/design.md) for the full rationale.

## Project

Elements is a web app for learning geometry through guided lessons written by us. Every explanation is a sequence of discrete steps the learner moves through freely (forward, back, jump); **colour carries meaning**, after Oliver Byrne's 1847 edition of Euclid: equal things share a colour and a mark. A proof opens on request, after the statement and the figure. The path starts from everyday situations and goes from concrete to abstract, over four levels of competence, up to non-Euclidean geometries in depth.

It is for learners of every age, in Italian first, English by version 1.0. M10.5 adds pilots for missing reasons, errors and counterexamples alongside predictions, constructions and transfer questions. Other branches of mathematics, accounts and a backend remain out of scope.

## Stack

| Layer | Technology |
| --- | --- |
| Platform | Static web app on GitHub Pages; a PWA at the end (M15) |
| UI | React 19 + TypeScript, built with Vite |
| 2D figures | SVG, through a thin layer of our own |
| 3D figures | three.js with React Three Fiber, loaded only by lessons that need it: none yet; the hyperboloid is drawn in SVG (M5) |
| Formulas | KaTeX planned for an M10.5 pilot with local fonts and accessible output |
| Tests | Vitest |
| Lessons | `lesson.yaml` (structure) and one Markdown file per language, checked by a zod schema when the site is built and by `pnpm lessons`; format settled by the [`lesson-format` spike](docs/spikes/lesson-format.md), described in [content/README.md](content/README.md) |

## Architecture

Four layers with sharp borders, each depending only on the ones below:

1. **Content** (`content/`): lessons as data and text, and the catalogue of those written and to come. No logic.
2. **Engine** (`src/engine/`): the `Space` implementations (Euclidean plane, Poincaré disk, sphere…), the construction evaluator, the state of each step, the checks on measurable claims. **Plain TypeScript: no React, no DOM** (ESLint enforces it), so it runs and is tested on its own.
3. **Renderers**: SVG for the plane, the 2D models of hyperbolic geometry and the sphere (a fixed hemisphere, a globe that turns from M4) and, from M5, the hyperboloid; React Three Fiber for curved surfaces, if needed; shaders later. They read a step's state and the palette.
4. **Interface** (React): lesson reader, map and paths, "Consulta" (quick lookup), citations, languages, progress.

A lesson does not say "draw an SVG line", it says "the line through A and B". The **space** decides how to compute it, the space's **renderer** how to draw it, so the same construction can be run in another space to see what breaks.

**Every step is a complete state** (what is visible, highlighted, in which equality class), never an event to apply: forward, back and jump are trivial, and animation is only an interpolation between two states.

## Hard rules

These come from the project's goals and from [docs/principles.md](docs/principles.md). Do not break them without updating the design doc in the same change, and changing a principle needs the maintainer's decision.

- **Only true, checked facts, with a source.** Nothing written from memory, nothing invented. Theorems and proofs follow Heath's translation of Euclid (1908). History needs Heath **and** a modern source, and is labelled *documented* or *tradition*. A fact that cannot be checked is not written. Wikipedia is for orientation, never the only source.
- **Use inclusive definitions.** An equilateral triangle is isosceles. A square is a rectangle and a rhombus. Use the same convention in lessons, answers and lookup. Explain Euclid's narrower usage where it matters, with a source.
- **No skipped steps.** Every proof step states what is done, why it may be done, and what it rests on (given, definition, postulate, common notion, earlier result, extra assumption).
- **Build meaning before use (P12).** Introduce each new concept through a motivating example and an action, or link to its introduction. Record the section and an independent task in checklist item 16. Keep direct lookup immediate.
- **Measured is not proved.** Numbers read off a figure are labelled "Misure della figura" (figure measurements); a check on random figures guards against content errors but is never presented as a proof.
- **Degenerate figures say so.** When points coincide or lie on one geodesic, measurements of angles and area are suspended with an explicit message.
- **Colour is never the only signal.** Equal segments carry ticks, equal angles single, double or triple arcs; a figure must read in black and white and with colour blindness.
- **Every lesson, section and step has a stable address**, the same in every language and independent of the step's position.
- **The learner is free.** Every lesson and every section opens directly, in any order; suggestions never lock anything.
- **Reference texts never enter the repo.** Heath's scans and OCR, school curricula, the HTML prototype: they stay in the maintainer's notes (`.gitignore` blocks `*.pdf`, `*.zip` and the prototype). Lesson text is written in our own words; Italian translations of Euclid are under copyright and are never copied.
- **No tracking, no accounts, nothing paid at runtime.** Progress stays on the device. No analytics code.
- **All interface text in one place** (`src/strings.ts` for now; a key-based catalogue per language when English arrives), never inline in components.

## Commands

Package manager is pnpm. Run everything from the repo root. Setup is covered in [docs/setup.md](docs/setup.md).

| Task | Command |
| --- | --- |
| Install dependencies | `pnpm install` |
| Run the app in development | `pnpm dev` (http://localhost:5173/Elements/) |
| All checks: types, lint, formatting | `pnpm check` |
| Format everything | `pnpm format` |
| All tests | `pnpm test` |
| Check the lessons and their measured claims | `pnpm lessons` |
| Rewrite the JSON Schemas after changing `schema.ts` | `pnpm schemas` |
| Production build in `dist/` | `pnpm build` |
| Serve the build locally | `pnpm preview` |

Run `pnpm format`, `pnpm check`, `pnpm lessons` and `pnpm test` before handing over a change: CI runs the same checks.

Tooling: ESLint (flat config in `eslint.config.js`, with React hooks rules) and Prettier (`.prettierrc.json`: no semicolons, single quotes, 100 columns). Tests are `*.test.ts` next to the code they test. Checks on random figures use the seeded generator in `src/engine/random.ts`, so a failure can be repeated.

## Layout

| Path | Content |
| --- | --- |
| `src/engine/` | The engine: plain TypeScript, no React, no DOM |
| `src/render/` | The SVG renderer: where each space is drawn (`chart.ts`: plane, Poincaré disk, globe, flat and central maps, Klein disk, half-plane, hyperboloid; `turn.ts`: turning the globe and the hyperboloid; `coast.ts`: the coastlines, loaded apart), view, shapes and the figure component |
| `src/palette/` | The palette: the only place where colours are written |
| `src/reader/` | The lesson reader and "Consulta" |
| `src/` | App, addresses (`route.ts`, `navigation.ts`) and `strings.ts` with all interface text |
| `content/` | Lessons, references, sources and the register of checks (see `content/README.md`); licensed CC BY 4.0 |
| `scripts/` | `pnpm lessons`, `pnpm schemas` and the Vite plugin that loads the content |
| `public/` | Static files served as they are (icon) |
| `docs/` | Design document, principles, roadmap, setup guide; spike reports and milestone checklists as they come |
| `.github/workflows/ci.yml` | CI: checks, tests and build on every push to `main`, then publishing to GitHub Pages |
| `.github/ISSUE_TEMPLATE/` | Forms for a bug in the app and for an error in a lesson |

## Workflow

Single maintainer, no pull requests: work lands directly on `main`. The plan, step by step, is in [docs/roadmap.md](docs/roadmap.md).

- **Never commit or push.** Make the change, then hand the maintainer a commit message, **what changes for the learner** and what was tried. They commit and push.
- Small steps, one feature each.
- CI runs on every push to `main`; when it passes, the site is published. A red CI is fixed before anything else.
- The maintainer validates behaviour and mathematics, not code. Prefer evidence they can check without reading code: test results with expected numbers, screenshots, a link to the published page, a proof that reads as text.
- **A lesson is finished only when the checklist in [docs/principles.md](docs/principles.md) is ticked**, and the ticks are recorded.
- Every technical choice is a hypothesis until a spike or a test confirms it with a number or something that can be looked at. Every didactic choice is a hypothesis until it is tried with learners.
- For every M10.5-A review, match the depth of the [sample sheets](docs/reviews/m10-5-a/README.md). Check each step and folded note, test counterexamples and give a fresh transfer task with expected reasoning.
- A reported mistake in a lesson becomes a test where it can (a claim, a reference, a source field).
- When a decision in the design doc turns out wrong, update `docs/design.md` in the same change and explain why in plain language.
- Update this file in the same change that alters architecture, commands or rules.

## Conventions

- English for code, comments, commits and docs. The whole app, lessons and interface alike, will exist in Italian and in English; Italian comes first, and English text is written once the Italian is stable and reviewed by a native speaker. Until then no English reaches the reader, except the titles of cited books: short texts in the data files are written per language (`{ it: … }`, see [content/README.md](content/README.md#languages)).
- Commits follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `test:`, `content:` for lessons).
- LF line endings (enforced by `.gitattributes`), formatting per `.editorconfig`.
