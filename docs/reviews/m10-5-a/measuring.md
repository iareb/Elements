# First steps · Measuring and comparing

[Review index](README.md) · [Italian lesson](../../../content/lessons/measuring/it.md) · [Scenes and questions](../../../content/lessons/measuring/lesson.yaml) · Baseline `b64300a` · Levels 1–2 · 10 sections, 9 questions.

**Goal.** Decide whether to compare, measure a length or cover a surface. Choose a unit, explain the triangle factor of one half and predict what stays fixed when a vertex slides. Separate a useful observation from a general claim.

**Keep.** String solves a real problem before numbers are introduced. The T makes a physical check worth doing. The rugs already give a counterexample to ordering by perimeter. Cutting, doubling and sliding make an excellent sequence for reasoning about unchanged area before I.47.

## Where meaning is built

| Address | What the learner has to connect |
|---|---|
| `measuring/situation`, `measuring/try-it`, `measuring/carry` | Transfer a width by string or strip. Align one endpoint and direction. The other mark can fall short, coincide or pass the target. Ticks refer to the copy and its original. |
| `measuring/units` | Repeat UV with no gaps or overlaps. A remainder calls for parts of UV. Halving the pencil doubles the count. Degrees in `figures/degrees` offer another unit. |
| `measuring/cover`, `measuring/fence` | Equal squares → rows and columns → area. A walk round the boundary → perimeter. A fixed sum of adjacent sides leaves room for different products. |
| `measuring/cut` | Move a triangular piece without gaps or overlaps. DH meets the base at a right angle. The rectangle supplies base times height. Equal area gets a name in further reading. |
| `measuring/half` | The half-turn from `symmetries/turning` makes a second triangle. Together they form a parallelogram. To halve its area the reader must identify the common base length and height. |
| `measuring/sliding` | A parallel keeps the perpendicular distance fixed. This is the reason behind I.37 and the distinction between equal areas and congruence in `figures/same-figure`. |
| `measuring/return` | Paint versus skirting boards → area versus perimeter. Doubling both dimensions gives four copies of the original floor. `similarity/area` generalises the scaling argument. |

## Findings

| ID · Priority · Kind | Address and evidence | Smallest repair and check |
|---|---|---|
| M1 · High · Scope | `measuring/sliding`. “Non si possono mettere uno sull’altro” excludes congruent cases that the slider allows. Moving towards the middle can shorten the outline, contrary to “sempre più lungo e sottile”. | Say the triangles need not have the same shape. Try the three positions below, including the mirror pair. Ask what is guaranteed and what can change. Distinguish moving away from the midpoint from moving in either direction. |
| M2 · High · Missing bridge | `measuring/cut`, `measuring/half`, `measuring/sliding`. The cut always has H inside AB. In the next scene the perpendicular can land beyond B. The half-turn centre M is quiet and the question only requires halving a supplied number. The formula appears in further reading before its use in `sliding`. | Mark M halfway along BC and ask where B and C go. Keep AB as base. Draw the perpendicular from C to the line through AB, extending it when necessary. Show that DC lies on the parallel through C. Both figures have that height, so two triangle areas make base times height. Test the outside-foot case below before sliding. |
| M3 · High · Generalisation | `measuring/fence`. The answer claims a maximum among all rectangles from a comparison of 3 × 3 with 1 × 5. V-33 contains the missing reason. The track only covers side lengths from 0.5 to 5.5. | At level 1 ask for a prediction based on trials. To justify the maximum, cut a strip of width d off a 3 × 3 square and use it to extend the remaining rectangle by d. A d × d piece is left over. For every unequal pair 3 − d and 3 + d with 0 < d < 3 the loss is positive. Try d = 0.5 and expect 8.75. |
| M4 · Medium · Prediction | `measuring/sliding` displays both equal areas before asking how area changes. The learner can read the answer. | Keep P available for exploration and withhold the two numeric areas until a reply. Reuse the idea of `half` where readings wait for an answer. Ask which distance to measure and why. Repeat on a sloping base. |
| M5 · Medium · Visual language | `measuring/carry` says the ticks show “they” are equal just after naming CD and AB. The default lengths differ. FE is drawn from F coincident with A. | Name the copy AE explicitly and state CD = AE. Ask what would make AB equal to CD. Check E before, on and beyond B, with one segment oblique. |
| M6 · Medium · Units | `measuring/units` uses a decimal comma as the clue to a remainder. The reader prints two decimal places even for 6. `measuring/cover` postpones fractional squares and `fence` jumps to square metres in the answer. | Put B halfway between 6 and 7. Build 6.5 from six copies and half a copy. Then make a square with four metre-long sides and identify one square metre. Cover a 3 m by 2 m patch with metre squares and with half-metre squares. Expect 6 or 24 tiles for the same 6 m². |
| M7 · Medium · Equivalence and evidence | `measuring/cut` jumps from a single successful move to the converse for any equal-area polygons. “Equivalenti” appears in further reading. V-32 already supplies a stronger comparison than the rug question uses. | Name equal area beside the reassembly and explain additivity. Label the converse as a separate result with F-77. Revisit the rugs and ask which takes more border. The smaller rug takes more. In `sliding` ask whether equal area forces equal perimeter. |
| M8 · Low · Transfer | `measuring/situation` asks whether a shelf fits a corner, then checks width alone. `measuring/return` says changing a side changes a figure in two directions. Doubling only one dimension of a rectangle provides a counterexample. | Specify the opening width with height and depth already checked. Return to a shelf board and contrast doubling only its length with enlarging every length by two. Ask which purchase needs edge length and which needs area. |

## Reproducible checks

Use the Euclidean evaluator with the default scene except where specified. The examples below test wording and representation.

| Scene | Observation |
|---|---|
| `carry` | AB ≈ 4.045, CD = FE ≈ 2.332. The marks cannot refer to AB and CD. |
| `rugs` | The rectangle has area 12 and perimeter 14. The L has area 11 and perimeter 16. Both are checked in the existing lesson tests. |
| `cut` | AB = 3, DH = 2, DA = √5. Both areas are 6. On the allowed tracks H has horizontal coordinate at most 2.5 and B at least 2.8. |
| `half`, C = (3, 1) | A = (−2, −1), B = (1, −1), M = (2, 0), D = (6, 1). The foot (3, −1) is outside AB. The height is 2. Areas are 3 and 6. |
| `sliding`, P = (2, 1), (0, 1), (−1, 1) | All areas are 3. At the first position AP = √20. At the second AP = √8 and BP = √5, reversing the lengths for C. Reflection across x = −0.5 exchanges A with B and C with P. At the last position P = C. |

**Reader check.** Chrome at 375 × 812 showed UV = 1,00 and AB = 6,00 at rest. In `half` the question gave 6 with the readings hidden. In `sliding` both areas read 3,00 before answering. The default fence showed sides 5 and 1, sum 6 and area 5.

**Lookup and sources.** “Area”, “perimetro” and “figure equivalenti” lead to `cover`, `fence` and `cut`. The area entry counts partial squares. Bring this into the lesson. Searching “altezza” does not surface this early explanation among the first three results. Check the vocabulary route in M10.5-C. The section source lists for `carry` and `units` are empty. Record the copy construction and the pencil calculation. F-75–F-77 cover Euclidean equality, area and dissection. V-32–V-34 cover the examples, maximum and doubling. F-74 cites Heath alone for the Proclus anecdote. Obtain the second historical source required by P5 or omit the anecdote. Remove the unsupported frequency claim about the “most common” error in `cut` unless evidence is supplied.

## Independent task

A sign maker has a triangular panel on a square grid in metres. Its base runs from (0, 0) to (4, 0). Draw the tip first at (2, 3), then at (6, 3). Give the learner the drawing without coordinates if needed. Ask whether the same paint and the same length of edging will suffice. Ask them to draw the height, then give the area in square metres.

**Expected reasoning.** Both heights are 3, even where the perpendicular meets the extension of the base. Both panels require 6 m² of paint coverage. One sloping edge keeps its length and the other becomes longer, so the second needs more edging. No square roots are needed. A neutral prompt is “What would you measure with the string?”
