# First steps · Symmetries

[Review index](README.md) · [Italian lesson](../../../content/lessons/symmetries/it.md) · [Scenes and questions](../../../content/lessons/symmetries/lesson.yaml) · Baseline `b64300a` · Level 1 · 9 sections, 8 questions.

**Goal.** Predict where a mark lands, justify a proposed fold or half-turn and disprove a proposed symmetry with one mismatched point. The paper experiment prepares I.5. Its proof belongs in [I.5](../../../content/lessons/i5/it.md).

**Keep.** A heart gives the fold a purpose. The non-square rectangle makes equal parts a tempting but insufficient criterion. The same slanting outline then motivates a different movement. Keep the three predictions before their reveals and the warning about the limits of paper evidence.

## Where meaning is built

| Address | What the learner has to connect |
|---|---|
| `symmetries/situation`, `symmetries/try-it` | One cut through two layers → paired edges. One hole away from the crease gives two. The crease stays joined. |
| `symmetries/fold` | The dashed line becomes an axis. The square at H and the ticks on BH and HD specify the direction and distance. Points on the line stay fixed. |
| `symmetries/diagonal`, `symmetries/square` | A diagonal joins opposite vertices. Compare the reflected outline with the original. Distinguish an axis through O from either direction along it. The circle extends the search to infinitely many lines. |
| `symmetries/without`, `symmetries/turning` | Apply the families from `figures/quadrilaterals`. Replace a failed fold by a turn. O exchanges opposite vertices in pairs. A third-turn and a quarter-turn invite a check of the meaning of centre. |
| `symmetries/isosceles` | Choose an equal pair as in `figures/triangles`. The construction reflects B to C and fixes A. Matching the two corners anticipates `i5/statement`. |
| `symmetries/return` | Two successive folds in half → four layers. A cut through a crease joins two half-holes. Count actual layers at the cut. |

## Findings

| ID · Priority · Kind | Address and evidence | Smallest repair and check |
|---|---|---|
| S1 · High · Scope | `symmetries/without`, `symmetries/turning`. “Il parallelogramma non ha pieghe buone” can become a rule about the family. The rectangle and rhombus in the same question are also parallelograms. Even the movable example can become a rectangle. | Refer to this particular outline by its unequal adjacent sides and lack of right angles. Ask which other two choices are also parallelograms. Make the rectangle below and ask what remains true of the half-turn when axes appear. |
| S2 · High · Definition | `symmetries/turning`. “Il punto fermo” names a centre of symmetry. Any pivot stays fixed. The question only asks about some turn shorter than a full turn. The equilateral example immediately below can return after a third-turn yet fail the half-turn test. Consulta explicitly requires half a turn. | Put the half-turn criterion beside O after the prediction. Track A to C and B to D, with O halfway along each pair. Test a square and an equilateral triangle about their centres. Only the square passes this test. |
| S3 · High · Invalid states | `symmetries/isosceles` guards B on the axis but accepts A on BC. `symmetries/fold` guards points on the axis but admits a collapsed side and an undefined right angle. See the engine checks below. | Guard collinearity of A, B, C and coincident vertices. Define the right-angle marker using a direction that survives H = Q or guard that case explicitly. Require a clear message for a collapsed figure and no invalid readings. Check ordinary moves on either side too. |
| S4 · Medium · Direction | `symmetries/fold`. Going straight for the same distance also works along an oblique path if that is all one asks for. The decisive right angle is in further reading. “Alla stessa altezza” works with this vertical crease only. | Use the square and ticks in the main explanation. Ask for the image across a tilted line and offer a decoy at the same distance along the wrong perpendicular. Ask what happens to a dot on the crease itself. |
| S5 · Medium · Reasoning | `symmetries/isosceles`. The equal inclinations to the median are assumed. A reader starting with AB = AC has yet to see why this particular fold works. The current question tests only the destination of B. | Start with B, fold, mark C and place A on the crease. Unfold and ask which point stayed put and why AB and AC match. Label the reverse direction as a conjecture here. Link to I.5 for the base angles. Use “at least two” and allow a choice of base in an equilateral example. |
| S6 · Medium · Counting | `symmetries/square` asks for a full turn before explaining that opposite positions of P describe one line. An attentive reader can count eight coincidences. `symmetries/diagonal` and `square` show the reflection of the entire outline, while a physical fold moves one half. | Explain the grey outline with tracing paper. Mark one successful line, move P to its opposite end and ask what changed. Count distinct lines, then explain the eight visits. Check the two midlines and both diagonals. |
| S7 · Low · Transfer | `symmetries/return` repeats the layer count with one more fold. “Più volte” assumes the cut passes through all layers. | Fold in half twice at right angles. Contrast one small hole clear of the folds with one centred on exactly one crease, clear of the other and of the outer edges. Expect four versus two after opening. Ask which halves join. |

## Reproducible checks

Use the Euclidean evaluator with default positions except for the named point. These are exact inputs to the engine. A pointer need not land exactly there.

| Scene and move | Observed result |
|---|---|
| `turning`, A = (−1.1, −1) | B = (1.1, −1). The opposite vertices are their negatives. Adjacent sides measure 2.2 and 2. The two coordinate axes preserve this rectangle. |
| `isosceles`, A = (0, −1.2) | AB = AC = 1.4, both base angles read 0°, no degeneracy reported. |
| `fold`, B = (−1, −1.8) | H coincides with Q. QHB returns NaN with no degeneracy reported. |
| `fold`, A = (−2, 0.5) | A coincides with B. AB and CD both have length zero with no degeneracy reported. |

**Lookup and sources.** Queries for “asse di simmetria” and “centro di simmetria” reach `fold` and `turning`. Recheck checklist item 15 against S2. F-66 supplies perpendicularity, the half-turn and the parallelogram result. V-24 explicitly distinguishes the special families. V-25 covers holes away from creases. Record the crease case separately before adding it. V-20 and F-52 cover preservation and the base-angle result. The existing axis-count test checks fixed scenes. In Chrome at 375 × 812 the initial fold shows BH = HD = 2 and the figures for turning and isosceles appear after answering.

## Independent task

Give the learner a rectangular card, wider than tall, with a dot just inside the upper left corner. Ask where to place exactly one more dot so that the decorated card matches itself after a half-turn but has no mirror axis. Ask them to test the diagonals too.

**Expected reasoning.** Place the dot near the lower right corner at the corresponding distances from the edges. A half-turn exchanges the dots. Each midline sends the first dot to an empty position. The diagonals already fail on the outline. A neutral prompt is “Where does this one dot land?” A correct placement alone leaves the exclusion of other axes open.
