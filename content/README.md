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

## Languages

Everything the reader sees exists in every language of `LANGUAGES` (`src/engine/lesson/schema.ts`): Italian now, English from M7. Long texts have one file per language. The short ones in the data files, the label of a reference and where a source says something, are written per language in place:

```yaml
post.3:
  label: { it: Post. 3 }
  sources: [{ source: heath-1908-1, at: { it: 'Libro I, Post. 3, p. 154' }, register: F-03 }]
```

`pnpm lessons` refuses a text that lacks a language. The register stays in English only: it is a working document of the repository, which the reader links but does not show.

## Questions

A section can ask questions, answered before the explanation is shown. In `lesson.yaml`:

```yaml
questions:
  # Predict, then look: options, and the right one
  - { id: meeting-points, choose: [one, two, many], answer: two }
  # A number to work out on the figure in front of the reader: the given angles are shown
  # rounded to whole degrees (digits: 0), the answer is the third angle measured on the figure
  - { id: missing-angle, number: { given: [aA, aB], answer: aC }, reveal: figure }
```

`reveal: figure` keeps the section's figure hidden until the question is answered. A number answer can also be a plain number (`answer: 65`). A measured answer is right within one unit of its last digit, so a reply worked out from the values shown, rounded as they are, counts as right; `tolerance` changes that.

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
