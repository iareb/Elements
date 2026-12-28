# Elements

Geometry lessons in steps, from everyday objects to Euclid's proofs and beyond. The name is a tribute to Euclid's *Elements*, where the path starts.

> **Status:** version 0.9, in Italian: https://iareb.github.io/Elements/. Forty-nine lessons. Three begin from zero, with figures, symmetries and measures; two lay the foundations, what a space is and Euclid's postulates; ten prove theorems, from the equilateral triangle (I.1) to Pythagoras (I.47) and the angle in a semicircle (III.31). Four put numbers on the plane and set a point going round: coordinates, sine and cosine, waves, and the sum of two angles. Four are about shapes that are alike: a photograph enlarged, a square folded to show that no ruler measures both its side and its diagonal, a line parallel to a side of a triangle, and a tree measured by its shadow. Three are trigonometry: a bell tower measured from an angle, Pythagoras corrected for an angle that is not right, and a triangle with the circle through its corners. Three take place on a globe you turn: the shortest way from Rome to Tokyo, the area of a triangle from its angles, and what is left of Euclid there. Four take place in the hyperbolic plane: one figure on four maps, triangles whose missing degrees are their area, two kinds of parallels, and what is left of Euclid there. Five ask what holds the three spaces together: the sentences worth as much as the fifth postulate, what is left without it, why hyperbolic geometry can be trusted, curvature, and Hilbert's axioms. Six ask what stays when a figure is seen from another place: a painter's window, points at infinity, two triangles in perspective, the shadows of a circle, four points in a row, and Pascal's six points. Five are about movements and solids: two mirrors that turn or slide a figure, why three mirrors are always enough, the regular pentagon and its star, why the regular solids are only five, and a count of corners, edges and faces that always gives 2. The other 3 planned lessons have a card that says what they will be. The [roadmap](docs/roadmap.md) says what comes next.

## Why

Elements starts from three gaps its author met in school geometry: proofs given little weight and little clarity; theorems studied coldly, as if they had nothing to do with real life; figures hard to follow and steps of proofs skipped. It is a guided lesson, written by us, where the learner sets the pace:

- **Steps you can walk through.** Every explanation is a sequence of steps: forward, back, or straight to the one you want. Every step of a proof says what is done, why it may be done, and what it rests on.
- **Colour means something.** After Oliver Byrne's 1847 edition of Euclid, equal things share a colour, and a tick or an arc too, so the figure also reads without colour.
- **From the everyday to the abstract.** A lesson starts from something you can hold, a paper triangle or a piece of string, and only then reaches the figure, the statement and the proof.
- **Proof on request.** Statement and figure first; the proof opens when you want it. A definition or a statement can be looked up directly.
- **Beyond Euclid.** What stays true on a sphere, or in hyperbolic geometry, where the angles of a triangle add up to less than 180°?
- **Only checked facts.** Proofs follow Heath's translation of the *Elements*; every historical fact has a source, and legends are labelled as such.

For learners of every age: the path is organised by level of competence (looking and recognising, understanding why, proving, rigour and beyond), not by school year, and every lesson is open to everyone.

## What it does

- Lessons in steps with semantic colour, citations that open the result they use and what that rests on, points you can drag to try your own triangle, with a mouse, a finger or the keyboard
- Questions before the explanation: predict, then look; work out a number on the figure in front of you; or touch the answer in it
- Figures that move as paper does: a triangle turns, folds or slides into its place, and keeps its shape on the way
- Equal areas marked by a colour and a pattern, as equal sides are by ticks and equal angles by arcs
- The same triangle in the plane, in the Poincaré disk and on the sphere
- The hyperbolic plane on four maps: two disks, the half-plane, and a bowl to turn with a finger; a point moved on one is moved on all, and lines can be followed to infinity
- A globe to turn with a finger, with the coastlines of the Earth, and two maps: a flat one and one where every shortest way is a straight line
- "Consulta", the list of definitions, postulates, common notions and propositions, to filter as you type; a stable link to every step
- The whole path as one numbered way in stages, each lesson saying which ones come before it, read off the citations of the proofs; every lesson says what it rests on and where it is used, and a map shows it all
- The whole path, with the lessons to come
- A plane with numbers: coordinates with their signs, a point that goes round, and the wave it draws while it turns
- Every section of a lesson one press away, from a bar that stays one line however many they are
- "Argomenti", every lesson by stage, to filter by name: beside the home page on a wide screen, one press away on every other page
- Sections seen, bookmarks and answers, kept on your device only and saved to a file when you want; no account and no tracking
- Light and dark themes, three layouts, sources and checks in every section
- A row of triangles to make longer, a sphere that grows and a sheet that rolls into a tube, each under the reader's hand

Still to come: more lessons, toward calculus among them; English, offline use once installed.

Built with [React](https://react.dev), TypeScript, [Vite](https://vite.dev) and SVG. See the [design document](docs/design.md) for the full plan and the [principles](docs/principles.md) every lesson follows.

## Development

See [docs/setup.md](docs/setup.md). In short: `pnpm install`, then `pnpm dev`.

Found a mistake in a lesson? Open an issue with the "Content error" form.

## License

Code: [MIT](LICENSE). Lessons (text and figures, in [content/](content/)): [CC BY 4.0](content/LICENSE). The typeface is EB Garamond, under the [SIL Open Font License](public/EB-Garamond-OFL.txt). The coastlines are made with [Natural Earth](https://www.naturalearthdata.com), public domain.
