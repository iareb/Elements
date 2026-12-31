# Hyperbolic geometry · Hyperbolic triangles

[Review index](README.md) · [Italian lesson](../../../content/lessons/hyperbolic-triangles/it.md) · [Scenes and questions](../../../content/lessons/hyperbolic-triangles/lesson.yaml) · Baseline `a927ac2` · Levels 1–4 · 9 sections, 4 proof steps, 7 questions.

**Goal.** Relate area to angular defect and explain what cutting establishes. Retain the cardboard, the exact defect question and the contrast with spherical excess.

## Meaning and questions

- `hyperbolic-triangles/situation` counts tiles at a shared **vertex**. Ask for the angle needed for seven equal sectors, 360°/7. Six Euclidean equilateral triangles fit because each contributes 60°.
- `hyperbolic-triangles/try-it` predicts the ruffle. Require adjacent edges joined without overlap. Five leave a gap, seven give 420°. Each cardboard face still has 60° corners. The seven congruent hyperbolic tiles have 51.43° corners and fit intrinsically. The folded paper models excess material at a vertex.
- `hyperbolic-triangles/grow` asks what happens when the triangle gets larger. Specify inclusion. Keep A fixed and extend both adjacent sides, then offer a free drag to test whether increasing side lengths alone suffices.
- `hyperbolic-triangles/statement` asks for the defect of 50°, 60°, 40°. Keep the subtraction and positive answer 30°. Require a nondegenerate finite triangle, fixed curvature and a distinction between the displayed degree measure and area in squared units. In the Lambert fold link spherical excess and state the normalisation K = −1 for the radian formula. Trace the historical attribution separately.
- `hyperbolic-triangles/proof` announces additivity only. Carry this promise into the last step and its fold.
- `hyperbolic-triangles/largest` asks about a bound. Finite vertices give positive angles, hence defect strictly below 180°. Approach three **distinct** ideal points. The resulting ideal triangle has limiting zero angles and area π in the chosen units. Distinguish the handles from ideal vertices in text and marks. Recheck the Gauss letter under P5.
- `hyperbolic-triangles/no-models` asks about the two new angles together. Doubling along rays gives containment, greater defect and the same apex angle. State the conclusion about the sum explicitly. The fold's unrestricted nesting argument assumes a comparison of corresponding lengths. Cite the separate angle-congruence theorem in F-40.
- `hyperbolic-triangles/circles` asks for circumference at radius 10 while showing radii 1–4. Offer a table of successive circumferences and ratios before extrapolation. Define “senh” in the optional formula. At radius 10 the circumference is about 69,198. Distinguish an approximate factor approaching e from a constant multiplier.
- `hyperbolic-triangles/paper` asks for the fourth ring with only the first visible. Count shortest edge paths and shared neighbours. Compare discrete growth with the earlier continuous example without equating their rates.

## Proof audit

| Step | Action, warrant and test |
| --- | --- |
| `cut` | Choose D strictly inside BC. Join AD by postulate I. The ray AD is interior, so the two parts at A add to α. Rays BD and CD retain the old directions at B and C respectively. |
| `foot` | DB and DC are opposite tangent rays at D. I.13 makes the two adjacent angles supplementary. Slide D away from the symmetric starting position to distinguish supplementary from equal. |
| `add` | Combine the previous totals. Two deficits sum to 360° − (α + β + γ + 180°), exactly 180° − (α + β + γ). Keep both parts and their total available together. |
| `area` | Label the proven result as additivity. Positivity uses the earlier angle bound, invariance uses congruence. State proportionality explicitly as the sourced result accepted in `assume.area`. The unit conversion is a consequence. |

## Findings

| ID | Evidence | Repair and acceptance check |
| --- | --- | --- |
| HT1 · High | All three sides can grow while the sum rises. | Restrict the graded prediction to nested triangles. Test both configurations below and accept the opposite trend during free exploration. |
| HT2 · High | The last proof step sounds like a derivation of proportionality. | Mark the extra result before using it, including on direct entry. Ask what has actually been proved. |
| HT3 · High | The ideal scene allows two different handles on one radial ray. | Guard coincident ideal directions and explain the missing triangle. Restore the limiting area after separation. Distinguish the strict finite bound from the attained ideal value. |
| HT4 · High | The fold generalises containment from a specified enlargement to arbitrary equal-angle triangles. | Keep the nested example and give the general theorem its own source. Ask which sum decreases and whether equal area alone gives equal angles. |
| HT5 · High | The annulus percentages use final area while “si aggiunge” suggests initial area. | Ask what fraction of the **final disk** lies outside radius 9. Expect 19% and about 63.2%. Growth relative to radius 9 would instead be about 23.46% and 171.9%. |
| HT6 · Medium | The listed ring counts permit many continuations. The fourth ring needs a counting rule. | Model the two neighbour types from V-61 and expose the count below before asking for 147. |
| HT7 · Medium | Physical cardboard, metric tiles and the circumference estimate ask for different kinds of evidence. | Name what is counted in each. Let learners compare a 60° paper corner with a 360°/7 corner and read two successive circumference ratios before the estimate. |

## Reproduce and retrieve

In disk coordinates set A = (0, 0.4), B = (−0.25, 0), C = (0.25, 0). AB, BC, CA measure about 1.01849, 1.02165, 1.01849 and the angle sum is 157.158°. Change to (0, 0.01), (−0.65, 0), (0.65, 0). Sides become 1.55082, 3.10119, 1.55082 and the sum rises to 178.510°. The evaluator's area falls from 0.398675 to 0.026000.

At default the cut gives 0.947857 + 0.947857 ≈ 1.895714. In `largest`, B = (0, 0.3) shares A's direction and evaluation fails at IJ. In `doubled` the base sums are about 68.95° and 22.80°. Each tile side measures 1.09055.

For the third ring of 56 vertices, 21 have two parents because each edge on the preceding ring has a shared child. The remaining 35 have one parent. After reserving two neighbours in the current ring, these groups send 3 and 4 edges outward respectively. Subtract the 56 duplicates shared across current edges. Thus 21 × 3 + 35 × 4 − 56 = 147. Show why the sharing rule applies with a marked patch and source the general pattern before publication.

Trace F-40, F-102–104 and V-56–61. Both defect and angle-sum lookup entries should stay at `statement`.

## Independent task

«Un taglio divide un triangolo iperbolico in due triangoli. Le loro somme angolari sono 169° e 158°. Quanto misurano il difetto e la somma angolare del triangolo intero? Quale parte occupa il pezzo più piccolo?»

Expect defects 11° and 22°, total 33°, sum 147°. The smaller area is one third by proportionality. Prompt «Per quale risposta hai usato un risultato in più?»
