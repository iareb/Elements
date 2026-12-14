# Lessons

Lessons live here as data (construction, scenes, steps) and text (one Markdown file per language), separate from the code, so the engine can change without losing them and contributors need not program. The format was settled by the [`lesson-format` spike](../docs/spikes/lesson-format.md).

Every lesson follows [the principles](../docs/principles.md): it starts from an everyday situation, every proof step says what, why and on what it rests, and every fact has a source.

## Files

| File | What it holds |
|---|---|
| `lessons/<id>/lesson.yaml` | The lesson's data: entries for "Consulta", scenes (points, constructed objects, degenerate cases), sections and proof steps with what they show, mark equal and measure |
| `lessons/<id>/it.md` | Its Italian text: one `## <kind> <id>` block for every part of `lesson.yaml` |
| `references.yaml`, `references.it.md` | Euclid's definitions, postulates, common notions and propositions that the steps cite, with their source and short text |
| `sources.yaml` | The editions the lessons cite, with a link to a scan |
| `register.yaml` | The register of checks: every fact a citation rests on (F-xx, checked on a source) or every calculation (V-xx), with where or how it was checked |
| `schema/` | JSON Schemas for editors, written by `pnpm schemas` from `src/engine/lesson/schema.ts` |

`pnpm lessons` checks all of it: the shape of every file, every name and reference between files, a text for every part, and every measurable claim on 1,000 random figures. It runs in CI, and the build fails on the same problems, each with its file, line and a message that says what to change.

## Licence

The lessons (text and figures) are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): see [LICENSE](LICENSE). The [MIT licence](../LICENSE) covers the code.

Short quotations from the sources (Heath's translation, 1908) stay short and are attributed; they are not covered by the licence above.
