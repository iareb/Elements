# Spike: lesson-format

December 13, 2026. Branch `spike/lesson-format` (never merged nor pushed: it held lesson text before the licence of the lessons was decided; deleted on December 27, 2026).

**Question.** Can one data format describe both I.1 and I.32 as their [lesson sheets](../lesson-sheets.md) do: several search entries, sections with levels, scenes in different spaces, the full visual state of every step, distinct kinds of reference, optional measurements? Does a missing reference give an error a non-programmer understands?

**Answer: yes.** Both lessons are written in the format, load with no problems, and every need found by the sheets has its place. Broken files give a message with the file, the line, the part of the lesson in words, and what to do. Two conditions for M1: the files are checked when the site is built, not in the browser; and the disk and the sphere, declared in I.32, wait for the `space-contract` spike to be computed.

## What was built

| Part | Content |
| --- | --- |
| `content/lessons/<id>/lesson.yaml` | The structure of a lesson, the same in every language: entries to look up, givens, assumptions, choices, scenes, sections and proof steps. I.1: 114 lines; I.32: 188 |
| `content/lessons/<id>/it.md` | The Italian text: one block per entry, section, step, given, assumption and choice, opened by `## <kind> <id>`, with a `title:` line and Markdown below; `### more` holds the "Why? Go deeper" text |
| `content/references.yaml`, `references.it.md` | What a step can cite from Euclid (15 entries: definitions, postulates, common notions, propositions), each with its source and page, and its short text; a proposition with a lesson opens it |
| `content/sources.yaml` | The bibliography (Heath, volumes I and II) |
| `src/engine/lesson/` | `schema.ts` (the shape of the files, in zod), `load.ts` (names and references across files), `scene.ts` (computing a Euclidean scene), `state.ts` (visual state, addresses, lookup), `measure.ts` (claims on random figures), `problems.ts` and `textfile.ts` |
| `pnpm lessons` | Checks all the content, then every measurable claim on 1,000 figures, and prints a summary or the problems |
| `pnpm schemas` | Writes the JSON Schemas of the files into `content/schema/`, for hints in the editor |

Every statement and page in `references.yaml` was checked on Heath's text (OCR) before it was written: Def. 15 and 20 (p. 153), Post. 1–3 and 5 (pp. 154–155), C.N. 1–2 (p. 155), I.13 (p. 275), I.23 (p. 294), I.27 (p. 307), I.29 (p. 311), I.31 (p. 315), I.32 (pp. 316–317).

## The needs of the sheets, one by one

| Need (from the sheets) | How the format holds it | Evidence |
| --- | --- | --- |
| Several lookup entries per lesson; one statement of I.32 holds two searchable results | `entries`: each with an id, a target section and its sources; title, text and search terms in the language file | "somma degli angoli" and "angolo esterno" each find their own entry, both open `i32/statement`; "equilatero", "LATI UGUALI" (case and accents ignored) open `i1/statement`; "I.31" finds the proposition's text with nothing to open yet; "quinto postulato" finds Post. 5 |
| Suggested order, level per section, direct links; only the proof has formal steps | `sections` in order, each with `kind` (situation, activity, exploration, statement, proof, return, note) and `level`; only `kind: proof` may have `steps` | Addresses `i32/proof/parallel`, `i32/statement`, `i32` resolve; `i32/proof/missing` does not |
| Distinct references: given, source, definition, result, assumption, earlier step | `refs` with a prefix per kind: `def.15`, `post.3`, `cn.1`, `prop.I.31`, `step.radii-a`, `given.segment`, `assume.circles-meet`, `choice.parallel-branch`; bibliographic sources are a separate `sources` field. Each one resolves, or the lesson does not load | A step that cites a later step, or a proposition missing from `references.yaml`, is refused with its line |
| Scenes separate from steps, each with its space, dependencies, movable points and degenerate cases | `scenes`: `space`, free `points` (with `movable`), `objects` built only from names defined above them, `degenerate` rules (`keep-last-valid`, `suspend-measures`); a section uses one scene or several (`scenes: [plane, disk, sphere]`) | I.1 with A = B keeps the last figure; a flat triangle of I.32 suspends its measures; the critical note's circles lose their intersections when the centres move apart |
| Complete visual state per step; visibility, highlight and equality classes apart; marks on the class | Each step lists `show`, `highlight`, `equal`; the state adds what marks and highlights need, and a segment or angle brings its points. Marks: segments get 1–3 ticks, angles 1–3 arcs, in the order of the classes | Opening `i32/proof/sum` directly gives three classes of angles with one, two and three arcs; the exterior angle is highlighted only in its own step |
| Optional measurements with conditions and an explicit outcome; review judges the reasons | `measure`: `equal: [AB, AC]` or `sum: [...]` with `equals`, `less-than` or `greater-than`; checked on the figure in the file plus 999 random ones | 9 claims pass on 1,000 figures each; a wrong claim (`aABC = aACE`) fails with the figure where it breaks; the two claims on the disk and the sphere are reported as not computable yet |

## Messages when something is wrong

The same broken lesson was checked two ways: with the zod schema and the cross-file checks of `load.ts`, and with `ajv` on the JSON Schema generated from the same zod definitions (`scripts/compare-validators.ts`).

| Mistake | zod + `load.ts` | ajv + JSON Schema |
| --- | --- | --- |
| `segmnt` instead of `segment` | `lesson.yaml:32 (scene construction › object AC) this value has none of the expected shapes (expected one of: segment, circle, intersection, along, angle, polygon; found: segmnt)` | 14 errors, starting `/scenes/construction/objects/AC must have required property 'segment'` |
| A step with `refs: []` | `lesson.yaml:89 (section proof › step sides › refs) every proof step says what it rests on (refs)` | `/sections/4/steps/4/refs must NOT have fewer than 1 items` |
| `level: 5` | `lesson.yaml:56 (section situation › level) at most 4` | `/sections/0/level must be <= 4` |
| `hilight` | `lesson.yaml:83 (section proof › step intersection) unknown field "hilight": check the spelling` | `/sections/4/steps/3 must NOT have additional properties: hilight` |
| `step.radii-x` | `lesson.yaml:99 (section proof › step radii-b › reference #2) no earlier step "radii-x" in this proof` | no error: a JSON Schema checks shape, not references |

Other messages covered by tests: a figure name not in the scene (`CF is not in scene "proof"`), a step without its Italian text (`no it text: add "## step circle-b" to content/lessons/i1/it.md`) and a text block that matches nothing, two classes of equal objects sharing a member, a YAML syntax error with its line. One broken lesson does not cause problems elsewhere.

**Choice: zod.** One definition gives the types, the validation and the JSON Schema for the editor; its messages, once rephrased in `problems.ts`, name the shape that came closest; ajv's are accurate but noisy on alternatives and say nothing about references, which are half of the checks.

## Numbers

| Measure | Result |
| --- | --- |
| Tests | 33 pass (9 from M0, 24 new) |
| Claims checked | 9 on 1,000 figures each, none failing, none degenerate among the random ones; 2 not computable (disk, sphere) |
| `pnpm check`, `pnpm build` | Pass; the home page is unchanged |
| Loader in a browser bundle | 265 kB, 68 kB compressed (zod and yaml): too much to ship for checking files that never change on the reader's device |

## Decisions for M1

1. **The format is the one of this spike**: `lesson.yaml` plus one Markdown file per language for each lesson; `references.yaml` and `sources.yaml` shared by all lessons. Identifiers in English.
2. **Checks at build time.** A Vite plugin runs `loadContent` when the site is built and in `pnpm dev`, fails the build on any problem with the same messages, and hands the browser plain checked data. zod and yaml stay out of the reader's bundle.
3. **`pnpm lessons` runs in CI**, and a test fails when the JSON Schemas in `content/schema/` are not the ones `pnpm schemas` would write.
4. **The measures** stay as written here, extended to the other spaces by the `space-contract` spike.

## Limits and what was not tried

- **The text format has one trap.** After a block heading, lines of the form `name: value` are fields until the first empty line: a first paragraph starting with "Nota: …" right under the heading would be read as a field. An unknown field is reported, with the advice to leave an empty line, so it cannot pass silently.
- **Repetition in I.32.** Steps 2 to 6 repeat the same `show` list and steps 4 to 6 the same classes: the price of complete states. It is visible but short; a shorthand would make a step depend on the previous one, which is what complete states avoid. Kept explicit.
- **Marks follow the order of the classes.** A class keeps its number of arcs only if it keeps its place in the list across steps. Explicit marks can be added if a lesson needs them.
- **Random figures** spread the free points over a square of side 20; the I.32 proof scene draws D and E at a fixed distance. Neither matters for the claims checked, but scenes with constraints (a point on a circle) will need their own sampling.
- **Not tried:** hints in an editor while writing (the JSON Schemas compile with ajv, so they are valid, but VS Code was not opened); a lesson written by the maintainer, which is the real test of whether the format is easy to write; the disk and the sphere.
- **Register ids** (F-xx, V-xx) still point to the register in the maintainer's notes: where it lives is still open.
