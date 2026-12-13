# Elements

Geometry lessons in steps, from everyday objects to Euclid's proofs and beyond. The name is a tribute to Euclid's *Elements*, where the path starts.

> **Status:** just started. The repository holds the project skeleton: a home page published at https://iareb.github.io/Elements/ and the first piece of the geometry engine, with its tests. The first lesson comes with M1, the first testable version (0.1) with M2. An earlier single-file prototype answered the main design questions. Progress is tracked in the [roadmap](docs/roadmap.md).

## Why

Elements starts from three gaps its author met in school geometry: proofs given little weight and little clarity; theorems studied coldly, as if they had nothing to do with real life; figures hard to follow and steps of proofs skipped. It is a guided lesson, written by us, where the learner sets the pace:

- **Steps you can walk through.** Every explanation is a sequence of steps: forward, back, or straight to the one you want. Every step of a proof says what is done, why it may be done, and what it rests on.
- **Colour means something.** After Oliver Byrne's 1847 edition of Euclid, equal things share a colour, and a tick or an arc too, so the figure also reads without colour.
- **From the everyday to the abstract.** A lesson starts from something you can hold, a paper triangle or a piece of string, and only then reaches the figure, the statement and the proof.
- **Proof on request.** Statement and figure first; the proof opens when you want it. A definition or a statement can be looked up directly.
- **Beyond Euclid.** What stays true on a sphere, or in hyperbolic geometry, where the angles of a triangle add up to less than 180°?
- **Only checked facts.** Proofs follow Heath's translation of the *Elements*; every historical fact has a source, and legends are labelled as such.

For learners of every age: the path is organised by level of competence (looking and recognising, understanding why, proving, rigour and beyond), not by school year, and every lesson is open to everyone.

## Planned features

- Lessons in steps with semantic colour, citations that open the result they use, points you can drag to try your own triangle
- A quick lookup for definitions and statements, and a stable link to every step
- A map of the path, with prerequisites and suggested next sections
- The plane, the Poincaré disk and the sphere side by side
- Italian first, then English; works on a phone, offline once installed; no account and no tracking

Built with [React](https://react.dev), TypeScript, [Vite](https://vite.dev) and SVG; three.js for the sphere. See the [design document](docs/design.md) for the full plan and the [principles](docs/principles.md) every lesson follows.

## Development

See [docs/setup.md](docs/setup.md). In short: `pnpm install`, then `pnpm dev`.

Found a mistake in a lesson? Open an issue with the "Content error" form.

## License

Code: [MIT](LICENSE). The licence of the lessons is still to be decided (see [content/README.md](content/README.md)).
