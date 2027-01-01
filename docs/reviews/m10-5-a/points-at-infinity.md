# Projective geometry · Points at infinity

[Review index](README.md) · [Italian lesson](../../../content/lessons/points-at-infinity/it.md) · [Scenes and questions](../../../content/lessons/points-at-infinity/lesson.yaml) · Baseline `4a61c39` · Levels 2–3 · 10 sections, 5 proof steps, 3 questions.

**Goal.** Explain why opposite senses of one affine direction give one projective point, locate the line at infinity and distinguish those constructions from the ideal boundary of the hyperbolic plane.

## Meaning and questions

- `points-at-infinity/situation` recalls V. Start with two **distinct** affine lines. The two extended rail images meet at a finite point of the glass, which is not the image of a finite rail point. The move to an enlarged ground plane needs its own incidence rule. The zero analogy motivates adding objects but supplies no warrant for the new rules.
- `points-at-infinity/turning` asks where X reappears. The default motion approaches a horizontal through P. Opposite C positions give the same line. A distant finite X may leave the frame before parallelism. Show signed positions, a selectable exact parallel and its opposite handle. Reserve “one added point” for the line model in the next steps.
- `points-at-infinity/direction` needs **unoriented** direction. Follow P both ways on a line. The two limiting rays from O are opposite and together form a single full line. Warn that the available handle travels on a finite segment. Put this distinction in the first definition as well as the explanation.
- `points-at-infinity/statement` tests the ordinary meeting X and a parallel pair. Introduce the new line together with the new points before asserting the two-point rule. Two ordinary points determine the original line. One ordinary point and one ideal point determine its parallel in that direction. Two distinct ideal points determine the ideal line itself. The first incidence rule has the additional ordinary-line/ideal-line case below.
- `points-at-infinity/proof` uses the line and plane dictionary below. Keep the labels of the ground, the eye and the representative through the eye visible at direct entry.
- `points-at-infinity/line` returns to the horizon. For the ground and vertical glass the completed horizon includes the glass's own ideal point in the transverse direction. That member cannot be marked in pencil on finite glass. Changing the chosen affine sheet changes which line is distinguished as ideal. The extended map requires O outside both planes. Link the perspective exception and the Desargues application.
- `points-at-infinity/ball` asks how many projective points two opposite marks represent. Use two distinct great circles. Show E and its opposite on the same diameter. One representative per antipodal pair lies in the lower open hemisphere for ordinary points. On the equator identify opposite marks in pairs. Explain why the two image lines are parallels only when their planes are distinct and neither is the equatorial plane.
- `points-at-infinity/two-infinities` already contains the Klein scene. Extend it with [D12](directions-at-infinity.md). A completed ordinary affine line has one ideal point relative to the chosen chart. The ideal line itself contains all of them. A hyperbolic chord approaches two excluded boundary points, even when they are diametrically opposite. Distinguish sharing a limit from a finite intersection.
- `points-at-infinity/history` distinguishes the artists' device from a rule of incidence in the enlarged plane. Keep the period and names appropriately qualified under P5. F-167 supports development of the idea. Check any biographical aside separately.
- `points-at-infinity/in-practice` asks for the image of the road's actual halfway point. The crossing of the diagonals gives the image of the rectangle centre. Draw the **transverse** through that image to find the side midpoints. In this view the near and far crossbars are parallel to the glass, so this line is parallel to them. For a tilted road use the crossbars' vanishing point. Repeat in the far half for three quarters. Preserve the cross-ratio link.

## Proof audit

| Step | Action, warrant and test |
| --- | --- |
| `point` | With O outside the sheet, OP is uniquely determined by two distinct points. A line through O cannot contain two distinct points of the sheet or it would lie in it. Conversely every nonparallel line through O meets the sheet once. The parallel ones represent new points. Euclid I alone states the joining request. Cite the uniqueness and spatial incidence assumptions separately. |
| `line` | A line AB on the sheet and O determine one plane by noncollinearity. P on AB implies OP is contained in the plane. Conversely, if OP is contained, its sheet intersection P is on the trace AB. State both directions of the dictionary. |
| `crossing` | Distinct traces give distinct planes, both through O. The common line contains O and X because X belongs to both traces. Hence it is OX by uniqueness. The display checks concurrence in one example. |
| `parallel` | Repeat with distinct parallel traces. In each plane the line through O parallel to its trace has the same direction. Euclidean uniqueness makes them the same line. It misses the sheet, otherwise its meeting would belong to both parallel traces. Highlight both halves of IJ together. |
| `level` | The lines through O parallel to the sheet lie in a single plane through O parallel to the sheet. Include that plane as the representative of the ideal line. Every other plane through O meets it in one line, giving each ordinary trace its ideal point. Two distinct representative lines through O span exactly one plane, including when both are horizontal. This closes the missing join case. |

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| PI1 · High | The rotating handle has two parallel positions and X leaves the viewport while finite. | Distinguish a line from its two handles and a finite off-screen meeting from the exact parallel. Test both sides and both exact positions using the fixtures below. |
| PI2 · High | The statement omits the join of two ideal points. The lookup text forgets distinct lines and can exclude incidence with the ideal line. | Add the ideal line before the universal claims. Check both incidence rules with ordinary, mixed and ideal objects. Ask which line has more than one ideal point. |
| PI3 · High | The proof needs the reverse incidence argument, uniqueness and the missing horizon direction. | Complete the five warrants above and link the transverse tile family. Verify that a finite picture cannot show the entire projective horizon. |
| PI4 · High | Coincident great circles and an equator used as one of the two lines invalidate the example. Only E is named. | Distinguish the opposite representative from a second projective point. Guard invalid and coincident circles and explain the equator exception. Test recovery. |
| PI5 · High | A projective identification can be incorrectly carried into the Klein disk, especially for a diameter. | Compare the diameter and an off-centre chord with one forward and reverse projective direction. Require a reason based on what represents a point in each model. |
| PI6 · Medium | An arbitrary line through M need not cut the road sides at their midpoints. | Specify the transverse direction, construct KH from M and that direction before using the independently known midpoints to check it. Repeat for the far half. |
| PI7 · Medium | Common straight-apostrophe searches return no entries. The plural finds only the disk with the typographic apostrophe. | Normalise both forms for index and query, include singular and plural and label the two contexts in the results. Test accented searches and numbered propositions for regressions. |
| PI8 · Medium | React reports a duplicate `edge` key on arrival at `ball`. | Check the authored equator against the globe backdrop key in `src/render/draw.ts`. Preserve both shapes with distinct identities. Repeat direct entry, rotation, back and scene switches with console checks. |

## Reproduce and retrieve

With P = (0, 0.6) and AB at y = −1, give C = (1, 0.6 + v) before the circle constraint. The line direction is preserved. For v = −0.1, −0.01, −0.001 the abscissas of X are 16, 160, 1600. At v = 0 there is no finite X. With corresponding positive values the abscissas are −16, −160, −1600. C = (−1, 0.6) gives the same parallel. A vertical PC gives X = (0, −1). In Chrome at 375 px width after six ArrowUp presses from default the X label had screen x ≈ 1855 px. It was still in the SVG. Test the classification independently of clipping.

In `sheets` the default crossing is approximately (−1.6, −1.02353, 0). In `ball` use (latitude, longitude) in degrees. A = (0, 0) or (0, 180) fails to determine EA. At A = (0, 60), EA is the equator. A = (−30, 0), B = (−60, 0) gives the same great circle twice despite different handles. The evaluator accepts the last two configurations. The scene comment mentions E1 but the definition uses E2 = (0, 70) to determine the equator. E2 is not the antipode. In `klein` A = (−0.5, 0), B = (0.5, 0) gives two limiting ends at ±1. The existing collinear P guard retains the last valid scene.

In `road`, M = (0, 4.7, 0), K and H share its depth. The endpoint image heights are about 0.182 and 1.385, their average 0.783 and the true midpoint image 1.080. The three-quarter depth is 6.85. Compare the projected crossing with a ruler mark.

In both Chrome layouts `punto all'infinito` and `retta all'infinito` yielded no match. The typographic forms yielded two and one respectively. The engine search for “punti all’infinito” returned only `hyperbolic-plane/name`. Preserve the two entries at `direction` and `line` and the distinct hyperbolic entry. Trace F-163, F-165–167 and V-120–123. Check V-122's “each line” against the ideal-line exception. See [Petrunin, chapter 15](https://arxiv.org/pdf/1302.1630v25#page=121) and [UC Riverside, section III.1](https://math.ucr.edu/~res/progeom/pg-all.pdf#page=57).

## Independent task

«Su una scacchiera prolungo tutte le righe e tutte le colonne. Aggiungo i loro punti all’infinito. Quanti punti nuovi ho usato? Quale retta li unisce? Se giro la scacchiera di mezzo giro, devo aggiungerne altri?»

Expect two directions, two ideal points and their joining ideal line. A half-turn reverses each sense while retaining the two directions. Prompt «Che cosa cambia se segui la stessa riga al contrario?»
